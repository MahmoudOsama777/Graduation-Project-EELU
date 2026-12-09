from sklearn.feature_extraction.text import TfidfVectorizer

# Training sentences
sentences = [
    "I want to book a room",
    "How can I reserve a room",
    "I want to pay for my booking",
    "How can I cancel my booking"
]

# Create TF-IDF vectorizer
vectorizer = TfidfVectorizer()

# Convert text into numerical features
X = vectorizer.fit_transform(sentences)

# Display vocabulary
print("Vocabulary:")
print(vectorizer.get_feature_names_out())

# Display numerical representation
print("\nTF-IDF Matrix:")
print(X.toarray())