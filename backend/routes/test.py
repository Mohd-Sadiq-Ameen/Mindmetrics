from flask import Blueprint, request, jsonify
from utils.db import get_db
import datetime
from data.domain_questions import DOMAINS, DOMAIN_ORDER
from services.domain_scoring import compute_domain_score, compute_overall_iq, generate_insights

bp = Blueprint('test', __name__, url_prefix='/test')

# ================= FULL IQ TEST (all domains in one session) =================
@bp.route('/start', methods=['POST'])
def start_test():
    try:
        data = request.get_json(silent=True)
        test_type = data.get('test_type', 'iq') if data else 'iq'
        user_id = 1
        db = get_db()
        cursor = db.cursor()
        cursor.execute(
            'INSERT INTO test_sessions (user_id, test_type, started_at) VALUES (?, ?, ?)',
            (user_id, test_type, datetime.datetime.now())
        )
        db.commit()
        session_id = cursor.lastrowid
        try:
            cursor.execute('ALTER TABLE test_sessions ADD COLUMN domain_progress TEXT')
            db.commit()
        except:
            pass
        progress = {}
        for domain in DOMAIN_ORDER:
            qlist = DOMAINS[domain]["questions"]
            progress[domain] = {"current": 0, "total": len(qlist)}
        cursor.execute('UPDATE test_sessions SET domain_progress = ? WHERE id = ?', (str(progress), session_id))
        db.commit()
        first_domain = DOMAIN_ORDER[0]
        first_q = DOMAINS[first_domain]["questions"][0]
        return jsonify({
            'session_id': session_id,
            'domain': first_domain,
            'domain_name': DOMAINS[first_domain]["name"],
            'question': {
                'id': first_q['id'],
                'text': first_q['text'],
                'options': first_q['options'],
                'domain': first_domain
            },
            'question_number': 1,
            'total_questions_in_domain': len(DOMAINS[first_domain]["questions"]),
            'domains': DOMAIN_ORDER
        })
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@bp.route('/answer', methods=['POST'])
def submit_answer():
    data = request.get_json()
    session_id = data['session_id']
    domain = data.get('domain')
    question_id = data['question_id']
    user_choice = data.get('answer', '')
    time_taken = data.get('time_taken', 0)

    db = get_db()
    # Determine if this session is a full IQ test or single-domain
    session_row = db.execute('SELECT test_type, domain_progress FROM test_sessions WHERE id = ?', (session_id,)).fetchone()
    if not session_row:
        return jsonify({'error': 'Session not found'}), 404
    test_type = session_row[0]
    domain_progress_str = session_row[1]

    # Find the question in its domain
    if domain not in DOMAINS:
        return jsonify({'error': 'Invalid domain'}), 400
    domain_questions = DOMAINS[domain]["questions"]
    q = next((q for q in domain_questions if q['id'] == question_id), None)
    if not q:
        return jsonify({'error': 'Question not found'}), 404
    is_correct = (user_choice == q['answer']) if user_choice else False

    # Store answer
    db.execute(
        'INSERT INTO domain_answers (session_id, domain, question_id, user_choice, is_correct, time_taken) VALUES (?, ?, ?, ?, ?, ?)',
        (session_id, domain, question_id, user_choice, is_correct, time_taken)
    )
    db.commit()

    if test_type == 'iq':
        # Full test: use domain_progress
        import ast
        progress = ast.literal_eval(domain_progress_str) if domain_progress_str else {}
        if domain not in progress:
            return jsonify({'error': 'Domain not in progress'}), 400
        current_idx = progress[domain]["current"]
        total = progress[domain]["total"]
        next_idx = current_idx + 1

        if next_idx < total:
            progress[domain]["current"] = next_idx
            db.execute('UPDATE test_sessions SET domain_progress = ? WHERE id = ?', (str(progress), session_id))
            db.commit()
            next_q = domain_questions[next_idx]
            return jsonify({
                'is_last_in_domain': False,
                'is_last_test': False,
                'question': {
                    'id': next_q['id'],
                    'text': next_q['text'],
                    'options': next_q['options'],
                    'domain': domain
                },
                'question_number': next_idx + 1,
                'total_questions_in_domain': total,
                'domain': domain,
                'domain_name': DOMAINS[domain]["name"]
            })
        else:
            # Move to next domain or finish
            current_domain_index = DOMAIN_ORDER.index(domain)
            if current_domain_index + 1 < len(DOMAIN_ORDER):
                next_domain = DOMAIN_ORDER[current_domain_index + 1]
                progress[next_domain] = {"current": 0, "total": len(DOMAINS[next_domain]["questions"])}
                db.execute('UPDATE test_sessions SET domain_progress = ? WHERE id = ?', (str(progress), session_id))
                db.commit()
                next_q = DOMAINS[next_domain]["questions"][0]
                return jsonify({
                    'is_last_in_domain': True,
                    'is_last_test': False,
                    'next_domain': next_domain,
                    'next_domain_name': DOMAINS[next_domain]["name"],
                    'question': {
                        'id': next_q['id'],
                        'text': next_q['text'],
                        'options': next_q['options'],
                        'domain': next_domain
                    },
                    'question_number': 1,
                    'total_questions_in_domain': len(DOMAINS[next_domain]["questions"]),
                    'domain': next_domain,
                    'domain_name': DOMAINS[next_domain]["name"]
                })
            else:
                # All domains completed
                progress[domain]["current"] = total
                db.execute('UPDATE test_sessions SET domain_progress = ? WHERE id = ?', (str(progress), session_id))
                db.commit()
                return jsonify({
                    'is_last_in_domain': True,
                    'is_last_test': True,
                    'all_domains_completed': True
                })
    else:
        # Single-domain test: just count answers in this domain
        count = db.execute('SELECT COUNT(*) FROM domain_answers WHERE session_id = ? AND domain = ?', (session_id, domain)).fetchone()[0]
        total = len(domain_questions)
        if count >= total:
            return jsonify({'is_last': True})
        else:
            next_q = domain_questions[count]  # because count now equals number of answered questions (0-indexed)
            return jsonify({
                'is_last': False,
                'next_question': {
                    'id': next_q['id'],
                    'text': next_q['text'],
                    'options': next_q['options'],
                    'domain': domain
                }
            })

@bp.route('/finish', methods=['POST'])
def finish_test():
    data = request.get_json()
    session_id = data['session_id']
    db = get_db()

    domain_scores = {}
    for domain in DOMAIN_ORDER:
        rows = db.execute('SELECT question_id, user_choice, is_correct, time_taken FROM domain_answers WHERE session_id = ? AND domain = ?', (session_id, domain)).fetchall()
        if not rows:
            domain_scores[domain] = 0
            continue
        answers = [{'question_id': r[0], 'user_choice': r[1], 'is_correct': r[2]} for r in rows]
        time_taken_list = [r[3] for r in rows]
        domain_questions = DOMAINS[domain]["questions"]
        score = compute_domain_score(answers, domain_questions, time_taken_list)
        domain_scores[domain] = score
        db.execute('INSERT OR REPLACE INTO domain_scores (session_id, domain, score) VALUES (?, ?, ?)', (session_id, domain, score))
    db.commit()

    overall_iq = compute_overall_iq(domain_scores) - 6.5
    overall_iq = max(70, min(145, round(overall_iq)))
    percentile = max(1, min(99, round((overall_iq - 100) * 0.5 + 50, 2)))

    existing = db.execute('SELECT 1 FROM results WHERE session_id = ?', (session_id,)).fetchone()
    if existing:
        db.execute('UPDATE results SET iq_raw = ?, iq_percentile = ? WHERE session_id = ?', (overall_iq, percentile, session_id))
    else:
        db.execute('INSERT INTO results (session_id, iq_raw, iq_percentile) VALUES (?, ?, ?)', (session_id, overall_iq, percentile))
    db.execute('UPDATE test_sessions SET completed_at = ? WHERE id = ?', (datetime.datetime.now(), session_id))
    db.commit()

    try:
        db.execute('''
            INSERT OR REPLACE INTO leaderboard_cache (user_id, anonymized_name, percentile, age_group, test_date)
            SELECT u.id, substr(u.email, 1, 3) || '***', r.iq_percentile, u.age_group, ts.completed_at
            FROM results r
            JOIN test_sessions ts ON r.session_id = ts.id
            JOIN users u ON ts.user_id = u.id
            WHERE r.session_id = ?
        ''', (session_id,))
        db.commit()
    except:
        pass

    insights = generate_insights(domain_scores)
    return jsonify({
        'iq_score': overall_iq,
        'percentile': percentile,
        'domain_scores': domain_scores,
        'insights': insights
    })

# ================= SINGLE-DOMAIN TEST ENDPOINTS =================
@bp.route('/start_domain', methods=['POST'])
def start_domain():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No JSON body'}), 400
        domain = data.get('domain')
        if not domain or domain not in DOMAINS:
            return jsonify({'error': f'Invalid or missing domain. Allowed: {list(DOMAINS.keys())}'}), 400

        user_id = 1
        db = get_db()
        try:
            db.execute('ALTER TABLE test_sessions ADD COLUMN domain_name TEXT')
            db.commit()
        except:
            pass
        cursor = db.cursor()
        cursor.execute(
            'INSERT INTO test_sessions (user_id, test_type, domain_name, started_at) VALUES (?, ?, ?, ?)',
            (user_id, 'domain', domain, datetime.datetime.now())
        )
        db.commit()
        session_id = cursor.lastrowid

        domain_questions = DOMAINS[domain]["questions"]
        first_q = domain_questions[0]

        return jsonify({
            'session_id': session_id,
            'question': {
                'id': first_q['id'],
                'text': first_q['text'],
                'options': first_q['options'],
                'domain': domain
            },
            'total_questions': len(domain_questions)
        })
    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@bp.route('/finish_domain', methods=['POST'])
def finish_domain():
    data = request.get_json()
    session_id = data['session_id']
    db = get_db()

    session = db.execute('SELECT domain_name FROM test_sessions WHERE id = ?', (session_id,)).fetchone()
    if not session or not session[0]:
        return jsonify({'error': 'Session not found or no domain'}), 404
    domain = session[0]

    domain_questions = DOMAINS[domain]["questions"]
    rows = db.execute('SELECT question_id, user_choice, is_correct, time_taken FROM domain_answers WHERE session_id = ? AND domain = ?', (session_id, domain)).fetchall()
    if not rows:
        return jsonify({'error': 'No answers found'}), 400

    answers = [{'question_id': r[0], 'user_choice': r[1], 'is_correct': r[2]} for r in rows]
    time_taken = [r[3] for r in rows]
    score = compute_domain_score(answers, domain_questions, time_taken)

    db.execute('INSERT OR REPLACE INTO domain_scores (session_id, domain, score) VALUES (?, ?, ?)', (session_id, domain, score))
    db.execute('''
        INSERT OR REPLACE INTO user_domain_scores (user_id, domain, score, updated_at)
        SELECT user_id, ?, ?, ?
        FROM test_sessions WHERE id = ?
    ''', (domain, score, datetime.datetime.now(), session_id))
    db.commit()

    db.execute('UPDATE test_sessions SET completed_at = ? WHERE id = ?', (datetime.datetime.now(), session_id))
    db.commit()

    return jsonify({'message': 'Domain completed', 'score': score})

@bp.route('/domain_progress', methods=['GET'])
def domain_progress():
    user_id = 1
    db = get_db()
    try:
        rows = db.execute('SELECT domain, score FROM user_domain_scores WHERE user_id = ? ORDER BY updated_at DESC', (user_id,)).fetchall()
    except:
        rows = db.execute('''
            SELECT ds.domain, ds.score
            FROM domain_scores ds
            JOIN test_sessions ts ON ds.session_id = ts.id
            WHERE ts.user_id = ?
            GROUP BY ds.domain
            ORDER BY ts.completed_at DESC
        ''', (user_id,)).fetchall()
    scores = {row[0]: row[1] for row in rows}
    completed = list(scores.keys())
    return jsonify({'completed': completed, 'scores': scores})