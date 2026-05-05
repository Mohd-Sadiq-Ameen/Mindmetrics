# backend/services/domain_scoring.py

def compute_domain_score(answers, domain_questions, time_taken_list=None):
    """
    answers: list of dict with keys: question_id, user_choice, is_correct (optional)
    domain_questions: list of question dicts
    time_taken_list: optional list of seconds per question
    """
    total_correct = 0
    total_weight = 0
    total_time_points = 0
    n = len(domain_questions)

    for i, ans in enumerate(answers):
        # find question
        q = next(q for q in domain_questions if q['id'] == ans['question_id'])
        # if is_correct is not provided, compute it
        is_correct = ans.get('is_correct', (ans['user_choice'] == q['answer']))
        if is_correct:
            total_correct += 1
        total_weight += q['difficulty']

        # time bonus
        if time_taken_list and i < len(time_taken_list):
            time_taken = time_taken_list[i]
            # baseline time = difficulty * 5 seconds (adjust as needed)
            time_limit = q.get('time_limit', q['difficulty'] * 5)
            if time_taken <= time_limit:
                total_time_points += 1

    # Accuracy percentage
    accuracy = (total_correct / n) * 100
    # Speed factor (if no time data, assume perfect speed)
    speed_factor = (total_time_points / n) * 100 if time_taken_list else 100
    # Weighted score: 70% accuracy, 30% speed
    raw_score = accuracy * 0.7 + speed_factor * 0.3
    # Normalize by difficulty? For now just clamp.
    return round(min(100, max(0, raw_score)))

def compute_overall_iq(domain_scores):
    """domain_scores: dict domain -> score (0-100)"""
    if not domain_scores:
        return 100
    avg = sum(domain_scores.values()) / len(domain_scores)
    # Map 0-100 to IQ 70-145 (linear)
    iq = 70 + (avg / 100) * 75
    return round(iq)

def generate_insights(domain_scores):
    """Return strengths, weaknesses, career suggestions based on domain scores."""
    sorted_domains = sorted(domain_scores.items(), key=lambda x: x[1], reverse=True)
    
    strengths = []
    for domain, score in sorted_domains[:2]:
        if score > 70:
            strengths.append(f"{DOMAIN_NAMES.get(domain, domain)} ({score})")
        else:
            strengths.append("None identified")
    weaknesses = []
    for domain, score in sorted_domains[-2:]:
        if score < 40:
            weaknesses.append(f"{DOMAIN_NAMES.get(domain, domain)} ({score})")
        else:
            weaknesses.append("None identified")
    
    career = []
    if domain_scores.get("logical", 0) > 70:
        career.append("Engineer, programmer, data analyst")
    if domain_scores.get("numerical", 0) > 70:
        career.append("Accountant, statistician, finance")
    if domain_scores.get("verbal", 0) > 70:
        career.append("Writer, lawyer, journalist")
    if domain_scores.get("spatial", 0) > 70:
        career.append("Architect, pilot, surgeon")
    if domain_scores.get("memory", 0) > 70:
        career.append("Researcher, detective, linguist")
    if domain_scores.get("speed", 0) > 70:
        career.append("Air traffic controller, emergency dispatcher")
    if domain_scores.get("abstract", 0) > 70:
        career.append("Scientist, philosopher, strategist")
    if domain_scores.get("attention", 0) > 70:
        career.append("Quality assurance, proofreader, pilot")
    
    if not career:
        career.append("Explore diverse fields to find your passion.")
    
    # Advice based on weakest domain
    weakest = sorted_domains[0][0] if sorted_domains else "logical"
    advice_map = {
        "logical": "Practice logic puzzles (Sudoku, brain teasers).",
        "numerical": "Use mental math apps and number games.",
        "verbal": "Read more, play word games, expand vocabulary.",
        "spatial": "Try jigsaw puzzles, drawing, or 3D modeling.",
        "memory": "Play memory card games or use spaced repetition.",
        "speed": "Do timed quizzes and reaction‑based games.",
        "abstract": "Work on pattern recognition (Raven's matrices).",
        "attention": "Minimise distractions and practice mindfulness."
    }
    advice = advice_map.get(weakest, "Keep challenging your mind with puzzles and new skills.")

    return {
        "strengths": strengths[:3],
        "weaknesses": weaknesses[:3],
        "career_fits": career[:3],
        "advice": advice
    }

# Helper for display names
DOMAIN_NAMES = {
    "logical": "Logical Reasoning",
    "numerical": "Numerical Ability",
    "verbal": "Verbal Ability",
    "spatial": "Spatial Intelligence",
    "memory": "Working Memory",
    "speed": "Processing Speed",
    "abstract": "Abstract Reasoning",
    "attention": "Attention"
}