# Slip 10,14: Naïve Bayes Classifier — Iris
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.naive_bayes import GaussianNB
from sklearn.metrics import accuracy_score, classification_report
import numpy as np

iris = load_iris()
X_tr, X_te, y_tr, y_te = train_test_split(iris.data, iris.target, test_size=0.3, random_state=42)
sc = StandardScaler()
X_tr, X_te = sc.fit_transform(X_tr), sc.transform(X_te)

nb = GaussianNB().fit(X_tr, y_tr)
print(f"Accuracy: {accuracy_score(y_te, nb.predict(X_te)):.4f}")
print(classification_report(y_te, nb.predict(X_te), target_names=iris.target_names))

# Predict new flowers
for f in [[5.1,3.5,1.4,0.2], [6.2,2.9,4.3,1.3], [7.7,3.0,6.1,2.3]]:
    print(f"  {f} → {iris.target_names[nb.predict(sc.transform([f]))[0]]}")
