
def calculate_final_score(scores, weights):

   
    available_weight = sum(weights[criterion] for criterion in scores)

    if available_weight == 0:
        return 0

    final_score = 0

    for criterion in scores:


        normalized_weight = (
            weights[criterion] / available_weight
        ) * 100

        final_score += (
            scores[criterion] * normalized_weight
        ) / 100

    return round(final_score, 2)


# /////////////////////////////////////////////

def generate_explanation(scores):

    strengths = []
    weaknesses = []

 
    if "budget" in scores:
        if scores["budget"] >= 80:
            strengths.append("Excellent budget fit")
        elif scores["budget"] >= 60:
            strengths.append("Good budget fit")
        elif scores["budget"] >= 40:
            weaknesses.append("Uses most of your budget")
        else:
            weaknesses.append("Significantly over budget")


    if "distance" in scores:
        if scores["distance"] >= 80:
            strengths.append("Very close to your university")
        elif scores["distance"] >= 60:
            strengths.append("Reasonable distance from university")
        else:
            weaknesses.append("Far from your university")

    if "internet" in scores:
        if scores["internet"] >= 80:
            strengths.append("Excellent internet speed")
        elif scores["internet"] >= 50:
            strengths.append("Acceptable internet speed")
        else:
            weaknesses.append("Internet speed is insufficient")


    if "room_type" in scores:
        if scores["room_type"] == 100:
            strengths.append("Matches your preferred room type")
        elif scores["room_type"] == 50:
            weaknesses.append("Room type does not fully match")
        else:
            weaknesses.append("Room type does not match")

    return {
        "strengths": strengths,
        "weaknesses": weaknesses
    }
