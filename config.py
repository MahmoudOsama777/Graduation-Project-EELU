DEFAULT_WEIGHTS = {   #  30 + 25 + 15 + 15 + 15 = 100%
    "budget": 35,
    "distance": 30,
    "internet": 20,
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
    "room_type"
]
