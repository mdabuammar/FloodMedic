from flask import Blueprint, request, jsonify
from database import get_db_connection
import uuid
import datetime

sync_bp = Blueprint('sync', __name__)

def calculate_priority(water_level, road_status):
    wl = (water_level or '').lower()
    rs = (road_status or '').lower()
    if wl == 'high' or rs == 'blocked':
        return 'High'
    elif wl == 'medium' or rs == 'risky':
        return 'Medium'
    return 'Low'

@sync_bp.route('/sync/offline-reports', methods=['POST'])
def sync_offline_reports():
    data = request.json
    if not data:
        return jsonify({"success": False, "message": "No data provided"}), 400

    device_id = data.get('device_id', 'unknown')
    reports = data.get('reports', [])

    if not isinstance(reports, list):
        return jsonify({"success": False, "message": "reports must be a list"}), 400

    synced_count = 0
    skipped_count = 0
    sync_batch_id = str(uuid.uuid4())
    created_at = datetime.datetime.utcnow().isoformat() + "Z"

    conn = get_db_connection()
    cursor = conn.cursor()

    for report in reports:
        report_id = report.get('report_id')
        if not report_id:
            report_id = str(uuid.uuid4())

        # Check if exists
        cursor.execute('SELECT 1 FROM reports WHERE report_id = ?', (report_id,))
        if cursor.fetchone():
            skipped_count += 1
            continue

        road_area_name = report.get('road_area_name', '')
        division = report.get('division', '')
        district = report.get('district', '')
        upazila = report.get('upazila', '')
        thana = report.get('thana', '')
        water_level = report.get('water_level', '')
        road_status = report.get('road_status', '')
        latitude = report.get('latitude')
        longitude = report.get('longitude')
        note = report.get('note', '')
        created_by_role = report.get('created_by_role', 'responder')
        
        priority = calculate_priority(water_level, road_status)
        report_created_at = report.get('created_at', created_at)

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
                priority, report_created_at, created_by_role, "synced"
            ))
            synced_count += 1
        except Exception:
            skipped_count += 1

    # Log sync batch
    cursor.execute('''
        INSERT INTO sync_logs (sync_batch_id, total_reports, synced_reports, failed_reports, created_at)
        VALUES (?, ?, ?, ?, ?)
    ''', (sync_batch_id, len(reports), synced_count, skipped_count, created_at))

    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "synced": synced_count,
        "duplicates_skipped": skipped_count,
        "message": "Offline reports synced successfully"
    })
