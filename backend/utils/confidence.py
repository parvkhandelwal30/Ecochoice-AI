def confidence_label(score):

    if score >= 0.75:
        return "High"

    elif score >= 0.50:
        return "Medium"

    return "Low"