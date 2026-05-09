from flask import Blueprint, jsonify, request
from database import get_db_connection
import math

facilities_bp = Blueprint('facilities', __name__)

def haversine(lat1, lon1, lat2, lon2):
    R = 6371  # Earth radius in kilometers
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = math.sin(dlat / 2) * math.sin(dlat / 2) + \
        math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * \
        math.sin(dlon / 2) * math.sin(dlon / 2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    distance = R * c
    return distance

@facilities_bp.route('/facilities', methods=['GET'])
def get_facilities():
    conn = get_db_connection()
    facilities = conn.execute('SELECT * FROM facilities').fetchall()
    conn.close()
    return jsonify([dict(f) for f in facilities])

@facilities_bp.route('/facilities/nearby', methods=['GET'])
def get_nearby_facilities():
    lat_str = request.args.get('lat')
    lng_str = request.args.get('lng')

    if not lat_str or not lng_str:
        return jsonify({"success": False, "message": "lat and lng are required"}), 400

    try:
        lat = float(lat_str)
        lng = float(lng_str)
    except ValueError:
        return jsonify({"success": False, "message": "Invalid lat or lng"}), 400

    conn = get_db_connection()
    facilities = conn.execute('SELECT * FROM facilities').fetchall()
    conn.close()

    fac_list = []
    for f in facilities:
        f_dict = dict(f)
        f_lat = f_dict.get('latitude')
        f_lng = f_dict.get('longitude')
        if f_lat is not None and f_lng is not None:
            dist = haversine(lat, lng, f_lat, f_lng)
            f_dict['distance_km'] = round(dist, 2)
            fac_list.append(f_dict)
    
    # Sort by distance
    fac_list.sort(key=lambda x: x['distance_km'])
    
    return jsonify(fac_list)
