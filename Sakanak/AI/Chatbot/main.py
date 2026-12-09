import json

with open("data/intents.json", "r") as file:
    data = json.load(file)

for intent in data["intents"]:
    print("Intent:", intent["tag"])

    for pattern in intent["patterns"]:
        print("Question:", pattern)

    print("-------------------")