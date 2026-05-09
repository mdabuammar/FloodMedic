from flask import Flask, jsonify
from flask_cors import CORS
from database import init_db
from routes.reports import reports_bp
from routes.facilities import facilities_bp
from routes.triage import triage_bp
from routes.sync import sync_bp

app = Flask(__name__)
CORS(app)

# Initialize Database
init_db()

# Register Blueprints
app.register_blueprint(reports_bp, url_prefix='/api')
app.register_blueprint(facilities_bp, url_prefix='/api')
app.register_blueprint(triage_bp, url_prefix='/api')
app.register_blueprint(sync_bp, url_prefix='/api')

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "online",
        "service": "FloodMedic Backend API",
        "version": "1.0.0"
    })

if __name__ == '__main__':
    app.run(host="127.0.0.1", port=5001, debug=True)
