# backend/data/domain_questions.py

DOMAINS = {
    "logical": {
        "name": "Logical Reasoning",
        "questions": [
            {"id": 101, "text": "If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are Lazzies.", "options": ["True","False"], "answer": "True", "difficulty": 3},
            {"id": 102, "text": "Complete the series: 2, 6, 12, 20, ?", "options": ["28","30","32","36"], "answer": "30", "difficulty": 4},
            {"id": 103, "text": "If 2 cats catch 2 mice in 2 minutes, how many cats catch 100 mice in 100 minutes?", "options": ["2","50","100","200"], "answer": "2", "difficulty": 5},
            {"id": 104, "text": "All squares are rectangles. Some rectangles are circles. Therefore some squares are circles.", "options": ["True","False"], "answer": "False", "difficulty": 4},
            {"id": 105, "text": "If A > B and B > C, then which is true?", "options": ["A > C","C > A","A = C","None"], "answer": "A > C", "difficulty": 2},
        ]
    },
    "numerical": {
        "name": "Numerical Ability",
        "questions": [
            {"id": 201, "text": "What is 15% of 200?", "options": ["15","20","25","30"], "answer": "30", "difficulty": 2},
            {"id": 202, "text": "If a train travels 60 miles in 2 hours, what is its average speed?", "options": ["20 mph","30 mph","40 mph","60 mph"], "answer": "30 mph", "difficulty": 2},
            {"id": 203, "text": "Solve: (12 + 8) / 4 = ?", "options": ["5","6","7","8"], "answer": "5", "difficulty": 2},
            {"id": 204, "text": "A shirt costs $25 after a 20% discount. What was the original price?", "options": ["$30","$31.25","$32","$35"], "answer": "$31.25", "difficulty": 4},
            {"id": 205, "text": "What is the next number: 3, 8, 15, 24, ?", "options": ["35","36","37","38"], "answer": "35", "difficulty": 3},
        ]
    },
    "verbal": {
        "name": "Verbal Ability",
        "questions": [
            {"id": 301, "text": "Choose the synonym of 'Ephemeral'", "options": ["Eternal","Brief","Solid","Slow"], "answer": "Brief", "difficulty": 3},
            {"id": 302, "text": "Unscramble 'CIFAIPC' to get a fruit.", "options": ["Apple","Banana","Pineapple","Papaya"], "answer": "Papaya", "difficulty": 4},
            {"id": 303, "text": "Which word is different? Apple, Banana, Carrot, Orange", "options": ["Apple","Banana","Carrot","Orange"], "answer": "Carrot", "difficulty": 2},
            {"id": 304, "text": "'Piscine' refers to which animal?", "options": ["Fish","Bird","Snake","Cat"], "answer": "Fish", "difficulty": 4},
            {"id": 305, "text": "Analogous: Hand is to Glove as Foot is to ?", "options": ["Shoe","Sock","Toe","Ankle"], "answer": "Shoe", "difficulty": 3},
        ]
    },
    "spatial": {
        "name": "Spatial Intelligence",
        "questions": [
            {"id": 401, "text": "Which shape completes the pattern? (Assume A,B,C,D)", "options": ["A","B","C","D"], "answer": "C", "difficulty": 4},
            {"id": 402, "text": "If you fold a cube, which face is opposite the red face?", "options": ["Green","Blue","Yellow","White"], "answer": "Blue", "difficulty": 5},
            {"id": 403, "text": "How many squares in a 4x4 grid?", "options": ["16","20","30","32"], "answer": "30", "difficulty": 4},
            {"id": 404, "text": "Rotate the shape 90° clockwise. Which option shows the result?", "options": ["A","B","C","D"], "answer": "B", "difficulty": 5},
            {"id": 405, "text": "A net of a cube is shown. Which face is opposite the shaded one?", "options": ["A","B","C","D"], "answer": "D", "difficulty": 5},
        ]
    },
    "memory": {
        "name": "Working Memory",
        "questions": [
            {"id": 501, "text": "Remember: 3, 7, 2, 9. Which number was second?", "options": ["3","7","2","9"], "answer": "7", "difficulty": 2},
            {"id": 502, "text": "After seeing 5, 8, 2, 1, 4, which two numbers sum to 9?", "options": ["5+4","8+1","2+7","1+8"], "answer": "8+1", "difficulty": 4},
            {"id": 503, "text": "What number comes next in the sequence you just saw? 2, 4, 8, 16, ?", "options": ["24","32","64","128"], "answer": "32", "difficulty": 3},
            {"id": 504, "text": "Recall the 3rd letter of 'COGNITIVE'", "options": ["G","N","I","T"], "answer": "G", "difficulty": 2},
            {"id": 505, "text": "Digit span: 9, 1, 7, 4, 3. Write backwards.", "options": ["3,4,7,1,9","9,1,7,4,3","3,4,7,1,9","4,7,1,9,3"], "answer": "3,4,7,1,9", "difficulty": 5},
        ]
    },
    "speed": {
        "name": "Processing Speed",
        "questions": [
            {"id": 601, "text": "Which letter is different? A, B, C, D", "options": ["A","B","C","D"], "answer": "None", "difficulty": 1},
            {"id": 602, "text": "Add 15 + 27 quickly.", "options": ["42","43","41","44"], "answer": "42", "difficulty": 2},
            {"id": 603, "text": "Identify the odd one out: Circle, Square, Triangle, Rectangle", "options": ["Circle","Square","Triangle","Rectangle"], "answer": "Circle", "difficulty": 2},
            {"id": 604, "text": "What is 3 × 7?", "options": ["20","21","22","24"], "answer": "21", "difficulty": 1},
            {"id": 605, "text": "Which word is spelled correctly? Recieve, Receive, Recive, Receeve", "options": ["Recieve","Receive","Recive","Receeve"], "answer": "Receive", "difficulty": 3},
        ]
    },
    "abstract": {
        "name": "Abstract Reasoning",
        "questions": [
            {"id": 701, "text": "Which shape completes the pattern? (Images described)", "options": ["A","B","C","D"], "answer": "C", "difficulty": 5},
            {"id": 702, "text": "Find the missing item: 2,5,10,17,?", "options": ["24","26","28","30"], "answer": "26", "difficulty": 4},
            {"id": 703, "text": "Which figure is the odd one out?", "options": ["A","B","C","D"], "answer": "D", "difficulty": 5},
            {"id": 704, "text": "If all stars are moons and some moons are planets, then...", "options": ["True","False","Uncertain"], "answer": "Uncertain", "difficulty": 5},
            {"id": 705, "text": "Pattern: Δ → ○ → □ → ?", "options": ["Δ","○","□","♢"], "answer": "♢", "difficulty": 4},
        ]
    },
    "attention": {
        "name": "Attention",
        "questions": [
            {"id": 801, "text": "Select all 'R's in this string: R R S T R S", "options": ["3","4","2","1"], "answer": "3", "difficulty": 2},
            {"id": 802, "text": "Which number is missing? 12, 34, 56, ___", "options": ["78","79","80","81"], "answer": "78", "difficulty": 2},
            {"id": 803, "text": "How many 'F's in 'FINE FEATHER'?", "options": ["2","3","4","5"], "answer": "3", "difficulty": 3},
            {"id": 804, "text": "Find the odd word: Dog, Cat, Bird, Fish", "options": ["Dog","Cat","Bird","Fish"], "answer": "Bird", "difficulty": 2},
            {"id": 805, "text": "If Monday = 1, Tuesday = 2, what is Friday?", "options": ["3","4","5","6"], "answer": "5", "difficulty": 2},
        ]
    }
}

DOMAIN_ORDER = ["logical", "numerical", "verbal", "spatial", "memory", "speed", "abstract", "attention"]