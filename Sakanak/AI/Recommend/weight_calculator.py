from config import DEFAULT_WEIGHTS, IMPORTANCE_MULTIPLIERS, CRITERIA

def calculate_weights(student_priorities):

    raw_weights = {}

    for criterion in CRITERIA:

        default_weight = DEFAULT_WEIGHTS[criterion]

        importance = student_priorities[criterion]

        multiplier = IMPORTANCE_MULTIPLIERS[importance]

        raw_weight = default_weight * multiplier

        raw_weights[criterion] = raw_weight

    total = sum(raw_weights.values())

    final_weights = {}

    for criterion in CRITERIA:

        final_weight = (raw_weights[criterion] / total) * 100

        final_weights[criterion] = round(final_weight, 2)

    return final_weights
