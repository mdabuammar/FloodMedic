from flask import Blueprint, request, jsonify
from database import get_db_connection
import uuid
import datetime

reports_bp = Blueprint('reports', __name__)

def calculate_priority(water_level, road_status):
    wl = (water_level or '').lower()
    rs = (road_status or '').lower()
    if wl == 'high' or rs == 'blocked':
        return 'High'
    elif wl == 'medium' or rs == 'risky':
        return 'Medium'
    return 'Low'

@reports_bp.route('/reports', methods=['POST'])
def create_report():
    data = request.json
    if not data:
        return jsonify({"success": False, "message": "No data provided"}), 400

    report_id = data.get('report_id') or str(uuid.uuid4())
    road_area_name = data.get('road_area_name', '')
    division = data.get('division', '')
    district = data.get('district', '')
    upazila = data.get('upazila', '')
    thana = data.get('thana', '')
    water_level = data.get('water_level', '')
    road_status = data.get('road_status', '')
    latitude = data.get('latitude')
    longitude = data.get('longitude')
    note = data.get('note', '')
    created_by_role = data.get('created_by_role', 'citizen')
    
    priority = calculate_priority(water_level, road_status)
    created_at = datetime.datetime.utcnow().isoformat() + "Z"

    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute('''
            INSERT INTO reports (
                report_id, road_area_name, division, district, upazila, thana,
                water_level, road_status, latitude, longitude, note,
                priority, created_at, created_by_role, sync_status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            report_id, road_area_name, division, district, upazila, thana,
            water_level, road_status, latitude, longitude, note,
            priority, created_at, created_by_role, "synced"
        ))
        conn.commit()
    except Exception as e:
        conn.close()
        return jsonify({"success": False, "message": str(e)}), 500

    conn.close()
    
    return jsonify({
        "success": True,
        "message": "Report saved successfully",
        "report_id": report_id,
        "priority": priority
    })

@reports_bp.route('/reports', methods=['GET'])
def get_reports():
    conn = get_db_connection()
    reports = conn.execute('SELECT * FROM reports').fetchall()
    conn.close()
    return jsonify([dict(r) for r in reports])

@reports_bp.route('/reports/<report_id>', methods=['GET'])
def get_single_report(report_id):
    conn = get_db_connection()
    report = conn.execute('SELECT * FROM reports WHERE report_id = ?', (report_id,)).fetchone()
    conn.close()
    if report:
        return jsonify(dict(report))
    return jsonify({"success": False, "message": "Report not found"}), 404

@reports_bp.route('/reports/<report_id>/status', methods=['PATCH'])
def update_report_status(report_id):
    data = request.json
    if not data or 'sync_status' not in data:
        return jsonify({"success": False, "message": "No status provided"}), 400

    sync_status = data['sync_status']
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('UPDATE reports SET sync_status = ? WHERE report_id = ?', (sync_status, report_id))
    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"success": False, "message": "Report not found"}), 404
    
    conn.commit()
    conn.close()
    return jsonify({"success": True, "message": "Report status updated successfully"})
