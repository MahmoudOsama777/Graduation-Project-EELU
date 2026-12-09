import json
import joblib

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline


# Load Dataset
with open("data/intents.json", "r", encoding="utf-8") as file:
    data = json.load(file)


# Prepare Training Data
training_sentences = []
training_labels = []

for intent in data["intents"]:

    tag = intent["tag"]

    for pattern in intent["patterns"]:

        training_sentences.append(pattern)
        training_labels.append(tag)


# Create Machine Learning Pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer()),
    ("classifier", LogisticRegression(max_iter=1000))
])


# Train Model
model.fit(training_sentences, training_labels)


# Save Model
joblib.dump(model, "chatbot_model.joblib")


print("Model trained successfully!")

print("Training samples:", len(training_sentences))

print("Classes:", model.classes_)