from flask import Flask, render_template, jsonify, request
import json
import os

app = Flask(__name__)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def load_location_json(filename):
    path = os.path.join(BASE_DIR, 'data', 'bangladesh_locations', filename)
    with open(path, encoding='utf-8') as f:
        return json.load(f)

# ── Pages ─────────────────────────────────────────────────
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/citizen')
def citizen():
    return render_template('citizen.html')

@app.route('/report')
def report():
    return render_template('report.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/offline-reports')
def offline_reports():
    return render_template('offline_reports.html')

# ── Location API ──────────────────────────────────────────
@app.route('/api/divisions')
def api_divisions():
    return jsonify(load_location_json('divisions.json'))

@app.route('/api/districts')
def api_districts():
    division_id = request.args.get('division_id', '')
    data = load_location_json('districts.json')
    if division_id:
        data = [d for d in data if d['division_id'] == division_id]
    return jsonify(data)

@app.route('/api/upazilas')
def api_upazilas():
    district_id = request.args.get('district_id', '')
    data = load_location_json('upazilas.json')
    if district_id:
        data = [u for u in data if u['district_id'] == district_id]
    return jsonify(data)

@app.route('/api/thanas')
def api_thanas():
    upazila_id = request.args.get('upazila_id', '')
    data = load_location_json('thanas.json')
    if upazila_id:
        data = [t for t in data if t['upazila_id'] == upazila_id]
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
