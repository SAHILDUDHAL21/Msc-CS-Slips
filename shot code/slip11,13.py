# Slip 11,13: K-Means Clustering — Employee Income Groups
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

df = pd.read_csv("employees.csv").dropna()
X = StandardScaler().fit_transform(df[['Age', 'Experience', 'Salary']])

# Elbow + Silhouette
print("K  | Inertia    | Silhouette")
scores = {}
for k in range(2, 11):
    km = KMeans(n_clusters=k, random_state=42, n_init=10).fit(X)
    s = silhouette_score(X, km.labels_)
    scores[k] = s
    print(f"{k}  | {km.inertia_:10.2f} | {s:.4f}")

best_k = max(scores, key=scores.get)
print(f"\nBest K = {best_k} (Silhouette: {scores[best_k]:.4f})")

# Final clustering
labels = KMeans(n_clusters=best_k, random_state=42, n_init=10).fit_predict(X)
df['Cluster'] = labels
for c in range(best_k):
    g = df[df['Cluster'] == c]
    print(f"\nCluster {c} ({len(g)} emp): Avg Salary=${g['Salary'].mean():,.0f}, Range=${g['Salary'].min():,}–${g['Salary'].max():,}")
