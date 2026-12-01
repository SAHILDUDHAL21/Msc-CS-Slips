# Slip 7,8: SVM Classification (All Kernels) — Iris
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, classification_report
import numpy as np

iris = load_iris()
X_tr, X_te, y_tr, y_te = train_test_split(iris.data, iris.target, test_size=0.3, random_state=42)
sc = StandardScaler()
X_tr, X_te = sc.fit_transform(X_tr), sc.transform(X_te)

# Compare all kernels
best_k, best_acc, best_m = '', 0, None
for k in ['linear', 'poly', 'rbf', 'sigmoid']:
    m = SVC(kernel=k).fit(X_tr, y_tr)
    acc = accuracy_score(y_te, m.predict(X_te))
    print(f"  {k:>8s}: {acc:.4f}")
    if acc > best_acc: best_k, best_acc, best_m = k, acc, m

print(f"\nBest: {best_k} ({best_acc:.4f})")
print(classification_report(y_te, best_m.predict(X_te), target_names=iris.target_names))

# Predict new flower
new = sc.transform([[5.1, 3.5, 1.4, 0.2]])
print(f"[5.1,3.5,1.4,0.2] → {iris.target_names[best_m.predict(new)[0]]}")
