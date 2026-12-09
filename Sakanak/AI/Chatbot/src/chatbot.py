import json
import joblib
import random

# Load trained model
model = joblib.load("chatbot_model.joblib")
# Load intents dataset
with open("data/intents.json", "r", encoding="utf-8") as file:
    data = json.load(file)

# Chat function
def chatbot_response(user_input):

    probabilities = model.predict_proba([user_input])

    confidence = max(probabilities[0])
    for intent, probability in zip(model.classes_, probabilities[0]):
        print(f"{intent}: {probability * 100:.2f}%")
    print("Confidence:", round(confidence * 100, 2), "%")

    prediction = model.classes_[probabilities[0].argmax()]

    # Handle out-of-scope questions
    if prediction == "out_of_scope":
        for intent in data["intents"]:
            if intent["tag"] == prediction:
                return random.choice(intent["responses"])

    # Handle low confidence
    if confidence < 0.30:
        return "Sorry, I didn't understand your question. Could you rephrase it?"

    # Return response
    for intent in data["intents"]:
        if intent["tag"] == prediction:
            return random.choice(intent["responses"])


# Start conversation
print("Chatbot: Hello! How can I help you?")
print("Type 'exit' to stop.")

while True:

    user_input = input("You: ")

    if user_input.lower() == "exit":
        print("Chatbot: Goodbye!")
        break

    response = chatbot_response(user_input)

    print("Chatbot:", response)