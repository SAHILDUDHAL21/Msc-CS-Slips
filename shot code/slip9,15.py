# Slip 9,15: K-Nearest Neighbors — Iris
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, classification_report
import numpy as np

iris = load_iris()
X_tr, X_te, y_tr, y_te = train_test_split(iris.data, iris.target, test_size=0.3, random_state=42)
sc = StandardScaler()
X_tr, X_te = sc.fit_transform(X_tr), sc.transform(X_te)

# Find best K (1–20)
accs = {k: accuracy_score(y_te, KNeighborsClassifier(n_neighbors=k).fit(X_tr, y_tr).predict(X_te)) for k in range(1, 21)}
for k, a in accs.items(): print(f"  K={k:2d}: {a:.4f}")

best_k = max(accs, key=accs.get)
print(f"\nBest K={best_k} (Accuracy: {accs[best_k]:.4f})")

knn = KNeighborsClassifier(n_neighbors=best_k).fit(X_tr, y_tr)
print(classification_report(y_te, knn.predict(X_te), target_names=iris.target_names))

# Predict new flowers
for f in [[5.1,3.5,1.4,0.2], [6.7,3.0,5.2,2.3]]:
    print(f"  {f} → {iris.target_names[knn.predict(sc.transform([f]))[0]]}")
