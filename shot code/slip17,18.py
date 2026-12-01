# Slip 17,18: Decision Tree Classifier — Banknote Authentication
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report

df = pd.read_csv("banknote.csv")
X, y = df[['Variance','Skewness','Kurtosis','Entropy']].values, df['Class'].values

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=42)
dt = DecisionTreeClassifier(max_depth=4, random_state=42).fit(X_tr, y_tr)

print(f"Accuracy: {accuracy_score(y_te, dt.predict(X_te)):.4f}")
print(classification_report(y_te, dt.predict(X_te), target_names=['Genuine', 'Forged']))

print("Feature Importance:")
for n, i in zip(['Variance','Skewness','Kurtosis','Entropy'], dt.feature_importances_):
    print(f"  {n}: {i:.4f}")

# Predict new banknotes
for f, lbl in [([3.5,8.0,-2.5,-1.0], 'likely genuine'), ([-2.5,0.5,3.0,2.5], 'likely forged')]:
    print(f"  {f} → {['Genuine','Forged'][dt.predict([f])[0]]} ({lbl})")
