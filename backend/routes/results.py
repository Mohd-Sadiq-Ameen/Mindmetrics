from flask import Blueprint, jsonify
from utils.db import get_db
import json
from services.domain_scoring import generate_insights

bp = Blueprint('results', __name__, url_prefix='/results')

@bp.route('/<int:session_id>', methods=['GET'])
def get_results(session_id):
    db = get_db()
    # IQ results
    iq_row = db.execute('SELECT iq_raw, iq_percentile FROM results WHERE session_id = ?', (session_id,)).fetchone()
    if not iq_row:
        return jsonify({'error': 'No results found'}), 404

    # Personality scores
    big5_json = db.execute('SELECT big5_json FROM results WHERE session_id = ?', (session_id,)).fetchone()
    big5_scores = json.loads(big5_json[0]) if big5_json and big5_json[0] else {}

    # Domain scores
    dom_rows = db.execute('SELECT domain, score FROM domain_scores WHERE session_id = ?', (session_id,)).fetchall()
    domain_scores = {row[0]: row[1] for row in dom_rows}

    # Build insights using domain_scoring (only if domain scores exist)
    if domain_scores:
        insights = generate_insights(domain_scores)
    else:
        insights = {}

    # IQ interpretation
    iq_score = iq_row['iq_raw']
    if iq_score > 130:
        iq_label = "Superior"
    elif iq_score > 115:
        iq_label = "Above average"
    elif iq_score > 85:
        iq_label = "Average"
    elif iq_score > 70:
        iq_label = "Below average"
    else:
        iq_label = "Low"

    return jsonify({
        'iq_score': iq_score,
        'iq_label': iq_label,
        'percentile': iq_row['iq_percentile'],
        'big5': big5_scores,
        'domain_scores': domain_scores,
        'insights': insights,
        'advice': insights.get('advice', "Keep challenging your mind with puzzles and new skills.")
    })

@bp.route('/latest_iq', methods=['GET'])
def latest_iq():
    user_id = 1
    db = get_db()
    row = db.execute('''
        SELECT iq_raw, iq_percentile
        FROM results r
        JOIN test_sessions ts ON r.session_id = ts.id
        WHERE ts.user_id = ?
        ORDER BY ts.completed_at DESC
        LIMIT 1
    ''', (user_id,)).fetchone()
    if row:
        return jsonify({'iq_score': row[0], 'percentile': row[1]})
    return jsonify({})    

# ================= NEW ENDPOINT for Analysis Page =================
@bp.route('/latest_personality', methods=['GET'])
def latest_personality():
    """
    Returns the most recent Big Five personality scores for the logged‑in user.
    Used by the frontend Analysis page to display personality radar.
    """
    # For now, user_id = 1 (same as other endpoints). 
    # Replace with JWT identity in production.
    user_id = 1
    db = get_db()
    # Get the most recent result row where big5_json is not NULL
    row = db.execute('''
        SELECT r.big5_json
        FROM results r
        JOIN test_sessions ts ON r.session_id = ts.id
        WHERE ts.user_id = ? 
          AND r.big5_json IS NOT NULL 
          AND r.big5_json != ''
        ORDER BY ts.completed_at DESC
        LIMIT 1
    ''', (user_id,)).fetchone()
    
    if row and row[0]:
        try:
            big5_scores = json.loads(row[0])
            return jsonify({'big5': big5_scores})
        except:
            return jsonify({'big5': {}})
    return jsonify({'big5': {}})