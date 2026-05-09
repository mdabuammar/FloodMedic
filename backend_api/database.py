import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'floodmedic_api.db')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()

    # Create reports table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            report_id TEXT UNIQUE NOT NULL,
            road_area_name TEXT NOT NULL,
            division TEXT,
            district TEXT,
            upazila TEXT,
            thana TEXT,
            water_level TEXT,
            road_status TEXT,
            latitude REAL,
            longitude REAL,
            note TEXT,
            priority TEXT,
            created_at TEXT,
            created_by_role TEXT,
            sync_status TEXT
        )
    ''')

    # Create facilities table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS facilities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            facility_id TEXT UNIQUE,
            name TEXT NOT NULL,
            type TEXT,
            division TEXT,
            district TEXT,
            upazila TEXT,
            thana TEXT,
            latitude REAL,
            longitude REAL,
            status TEXT
        )
    ''')

    # Create sync logs table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS sync_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            sync_batch_id TEXT,
            total_reports INTEGER,
            synced_reports INTEGER,
            failed_reports INTEGER,
            created_at TEXT
        )
    ''')
    
    conn.commit()
    
    # Seed simple sample facilities if empty
    cursor.execute('SELECT COUNT(*) FROM facilities')
    if cursor.fetchone()[0] == 0:
        sample_facilities = [
            ('fac-001', 'Dhaka Medical College Hospital', 'Hospital', 'Dhaka', 'Dhaka', 'Dhaka', 'Shahbagh', 23.726, 90.397, 'Open'),
            ('fac-002', 'Mugda Medical College Hospital', 'Hospital', 'Dhaka', 'Dhaka', 'Mugda', 'Mugda', 23.731, 90.426, 'Open'),
            ('fac-003', 'Kurmitola General Hospital', 'Hospital', 'Dhaka', 'Dhaka', 'Cantonment', 'Kurmitola', 23.815, 90.404, 'Open'),
            ('fac-004', 'Shaheed Suhrawardy Medical College Hospital', 'Hospital', 'Dhaka', 'Dhaka', 'Sher-e-Bangla Nagar', 'Sher-e-Bangla Nagar', 23.771, 90.369, 'Open')
        ]
        cursor.executemany('''
            INSERT INTO facilities (facility_id, name, type, division, district, upazila, thana, latitude, longitude, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', sample_facilities)
        conn.commit()
        
    conn.close()

if __name__ == '__main__':
    init_db()
    print("Database initialized.")
