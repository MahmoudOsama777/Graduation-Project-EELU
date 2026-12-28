
from weight_calculator import calculate_weights
from scoring import (
    calculate_budget_score,
    calculate_distance_score,
    calculate_internet_score,
    calculate_transportation_score,
    calculate_room_type_score
)
from recommendation import calculate_final_score, generate_explanation
from housing_data import housing_list


student = {
    "budget": 5000,
    "max_distance": 10,
    "required_internet": 50,
    "room_type": "single"
}

student_priorities = {
    "budget": "normal",
    "distance": "normal",
    "internet": "normal",
    "transportation": "normal",
    "room_type": "normal"
}


# Calculate Student Weights
weights = calculate_weights(student_priorities)

print("\nStudent Weights")
print("----------------")

for criterion, weight in weights.items():
    print(criterion, ":", weight, "%")

print("Total Weight:", sum(weights.values()), "%")


# Calculate Housing Recommendations
recommendations = []

for housing in housing_list:

    # Skip unavailable housing
    if not housing["available"]:
        continue

    # Skip fully booked housing
    if housing["available_rooms"] <= 0:
        continue

    # Skip housing beyond student's maximum distance
    if housing["distance"] > student["max_distance"]:
        continue

   
    
    # Calculate Housing Scores
    scores = {}

    if "price" in housing and housing["price"] is not None:
        scores["budget"] = calculate_budget_score(
            housing["price"], student["budget"]
        )

    if "distance" in housing and housing["distance"] is not None:
        scores["distance"] = calculate_distance_score(
            housing["distance"], student["max_distance"]
        )

    if "internet_speed" in housing and housing["internet_speed"] is not None:
        scores["internet"] = calculate_internet_score(
            housing["internet_speed"], student["required_internet"]
        )

    if "transportation" in housing and housing["transportation"] is not None:
        scores["transportation"] = calculate_transportation_score(
            housing["transportation"]
        )

    if "room_type" in housing and housing["room_type"] is not None:
        scores["room_type"] = calculate_room_type_score(
            student["room_type"], housing["room_type"]
        )

    # Calculate Final Score
    final_score = calculate_final_score(scores, weights)

    # Generate Explanation
    explanation = generate_explanation(scores)

    recommendations.append({
        "name": housing["name"],
        "score": final_score,
        "explanation": explanation
    })

# Sort Housing by Final Score
recommendations.sort(
    key=lambda housing: housing["score"],
    reverse=True
)


# Display Results
print("\nStudent Housing Recommendations")
print("--------------------------------")

if not recommendations:
    print("No suitable housing available.")

for housing in recommendations:
    print("\nHousing:", housing["name"])
    print("Score:", housing["score"], "%")

    print("Strengths:")

    for strength in housing["explanation"]["strengths"]:
        print("-", strength)

    print("Weaknesses:")

    for weakness in housing["explanation"]["weaknesses"]:
        print("-", weakness)