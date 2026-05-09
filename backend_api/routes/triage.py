from flask import Blueprint, request, jsonify

triage_bp = Blueprint('triage', __name__)

@triage_bp.route('/triage', methods=['POST'])
def perform_triage():
    data = request.json
    if not data:
        return jsonify({"success": False, "message": "No data provided"}), 400

    health_problem = (data.get('health_problem') or '').lower()
    patient_type = (data.get('patient_type') or '').lower()
    
    risk_level = "Low"
    recommendation = "Seek care at the nearest available facility when safe."
    facility_type = "Clinic"
    priority = "Low"

    critical_conditions = ['snakebite', 'pregnancy emergency', 'breathing problem', 'heavy bleeding', 'severe injury']
    
    # Rule-based triage
    if any(cond in health_problem for cond in critical_conditions):
        risk_level = "Critical"
        recommendation = "Go to the nearest emergency hospital immediately."
        facility_type = "Emergency hospital"
        priority = "High"
    elif 'diarrhoea' in health_problem and (patient_type == 'child' or patient_type == 'elderly person'):
        risk_level = "High"
        recommendation = "Seek medical attention promptly to prevent dehydration."
        facility_type = "Hospital or Clinic"
        priority = "High"
    elif 'fever' in health_problem or 'medicine needed' in health_problem or 'minor injury' in health_problem:
        risk_level = "Medium"
        recommendation = "Visit a local clinic or pharmacy."
        facility_type = "Clinic or Pharmacy"
        priority = "Medium"

    return jsonify({
        "risk_level": risk_level,
        "recommendation": recommendation,
        "facility_type": facility_type,
        "priority": priority
    })
