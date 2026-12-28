def calculate_budget_score(price, budget):

    if budget <= 0:
        raise ValueError("Budget must be greater than zero")

    if price < 0:
        raise ValueError("Price cannot be negative")

    if price <= budget:
        score = 100 - (price / budget) * 50

    elif price <= budget * 1.5:
        score = 50 - ((price - budget) / (budget * 0.5)) * 50

    else:
        score = 0

    return round(score, 2)

# ///////////////////////////////////////////////////
def calculate_distance_score(distance, max_distance):

    if max_distance <= 0:
        raise ValueError("Maximum distance must be greater than zero")

    if distance < 0:
        raise ValueError("Distance cannot be negative")

    if distance > max_distance:
        return 0

    score = 100 - (distance / max_distance) * 50

    return round(score, 2)
# ////////////////////////////////////////////////////
def calculate_internet_score(actual_speed, required_speed):

    if required_speed <= 0:
        raise ValueError("Required speed must be greater than zero")

    if actual_speed < 0:
        raise ValueError("Actual speed cannot be negative")

    score = min(100, (actual_speed / required_speed) * 100)

    return round(score, 2)
# ///////////////////////////////////////////////////
def calculate_transportation_score(transportation):

    scores = {
        "available": 100,
        "limited": 50,
        "unavailable": 0
    }

    if transportation not in scores:
        raise ValueError("Invalid transportation value")

    return scores[transportation]
# /////////////////////////////////////////////////////
def calculate_room_type_score(student_room_type, housing_room_type):

    if student_room_type == housing_room_type:
        return 100

    acceptable_alternatives = {
        "single": ["double", "triple"],
        "double": ["single", "triple"],
        "triple": ["double", "single"]
    }

    if student_room_type not in acceptable_alternatives:
        raise ValueError("Invalid student room type")

    if housing_room_type not in acceptable_alternatives:
        raise ValueError("Invalid housing room type")

    if housing_room_type in acceptable_alternatives[student_room_type]:
        return 50

    return 0