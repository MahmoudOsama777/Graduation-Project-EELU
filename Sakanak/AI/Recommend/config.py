DEFAULT_WEIGHTS = {   #  30 + 25 + 15 + 15 + 15 = 100%
    "budget": 30,
    "distance": 25,
    "internet": 15,
    "transportation": 15,
    "room_type": 15
}

IMPORTANCE_MULTIPLIERS = {
    "less_important": 0.5,
    "normal": 1.0,
    "important": 1.5,
    "very_important": 2.0
}

CRITERIA = [
    "budget",
    "distance",
    "internet",
    "transportation",
    "room_type"
]