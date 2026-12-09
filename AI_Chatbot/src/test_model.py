import json
import joblib

from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# Load Test Dataset
with open("data/test_data.json", "r", encoding="utf-8") as file:
    test_data = json.load(file)

# Prepare Test Data
X_test = []
y_test = []

for intent in test_data["test_data"]:
    for pattern in intent["patterns"]:
        X_test.append(pattern)
        y_test.append(intent["tag"])

# Load Trained Model
model = joblib.load("chatbot_model.joblib")

# Predict
predictions = model.predict(X_test)
# Show Incorrect Predictions
print("\nIncorrect Predictions:")

for question, actual, predicted in zip(X_test, y_test, predictions):
    if actual != predicted:
        print("Question:", question)
        print("Actual Intent:", actual)
        print("Predicted Intent:", predicted)
        print("-" * 40)

# Evaluate
accuracy = accuracy_score(y_test, predictions)

print("Accuracy:", round(accuracy * 100, 2), "%")

print("\nClassification Report:")
print(classification_report(y_test, predictions, zero_division=0))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, predictions))