# Slip 4,19: Logistic Regression — Crash Survivability
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

df = pd.read_csv("crash.csv")
X, y = df[['Age', 'Speed']].values, df['Survived'].values

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0)
sc = StandardScaler()
X_tr, X_te = sc.fit_transform(X_tr), sc.transform(X_te)

model = LogisticRegression().fit(X_tr, y_tr)
print(f"Accuracy: {accuracy_score(y_te, model.predict(X_te)):.4f}")
print(classification_report(y_te, model.predict(X_te), target_names=['Not Survived', 'Survived']))

# Predict new passengers
for age, speed in [(30, 40), (55, 80)]:
    pred = model.predict(sc.transform([[age, speed]]))[0]
    print(f"Age={age}, Speed={speed} → {'Survived' if pred else 'Not Survived'}")
