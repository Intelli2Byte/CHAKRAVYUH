import pandas as pd
import re
import pickle
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import os

def clean_text(text):
    text = str(text).lower()
    text = re.sub(r"http\S+", " ", text)
    text = re.sub(r"[^a-zA-Z ]", " ", text)
    return text

def train_and_save():
    csv_path = "Phishing_Email.csv"
    if not os.path.exists(csv_path):
        print(f"Error: {csv_path} not found. Please place the dataset in the server directory.")
        return

    print("Loading dataset...")
    df = pd.read_csv(csv_path)
    df = df.drop(columns=["Unnamed: 0"])
    
    df["label"] = df["Email Type"].map({
        "Phishing Email": 1,
        "Safe Email": 0
    })

    print("Cleaning text...")
    df["clean_text"] = df["Email Text"].apply(clean_text)

    X = df["clean_text"]
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    print("Vectorizing...")
    vectorizer = TfidfVectorizer(stop_words="english", max_features=5000)
    X_train_vec = vectorizer.fit_transform(X_train)

    print("Training model...")
    model = LogisticRegression()
    model.fit(X_train_vec, y_train)

    print("Saving model and vectorizer...")
    with open("model.pkl", "wb") as f:
        pickle.dump(model, f)
    with open("vectorizer.pkl", "wb") as f:
        pickle.dump(vectorizer, f)
    
    print("Optimization Complete: model.pkl and vectorizer.pkl generated.")

if __name__ == "__main__":
    train_and_save()
