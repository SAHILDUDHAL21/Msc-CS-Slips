w# Slip 1,2: PCA (4D→2D) + Logistic Regression — Iris
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import numpy as np

iris = load_iris()
X, y = iris.data, iris.target
X_sc = StandardScaler().fit_transform(X)

pca = PCA(n_components=2)
X2d = pca.fit_transform(X_sc)
print(f"Shape: {X.shape} → {X2d.shape}")
print(f"Variance retained: {pca.explained_variance_ratio_.sum():.2%}")

X_tr, X_te, y_tr, y_te = train_test_split(X2d, y, test_size=0.3, random_state=42)
model = LogisticRegression(max_iter=200).fit(X_tr, y_tr)
print(f"Accuracy: {accuracy_score(y_te, model.predict(X_te)):.4f}")
print(classification_report(y_te, model.predict(X_te), target_names=iris.target_names))

# Predict new flower
new = StandardScaler().fit(X).transform([[5.1, 3.5, 1.4, 0.2]])
print(f"New [5.1,3.5,1.4,0.2] → {iris.target_names[model.predict(pca.transform(new))[0]]}")
