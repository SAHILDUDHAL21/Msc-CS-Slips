# Slip 12,16: Agglomerative Clustering — Synthetic Dataset
import numpy as np
from sklearn.datasets import make_blobs
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import AgglomerativeClustering
from sklearn.metrics import silhouette_score

X, _ = make_blobs(n_samples=200, centers=4, cluster_std=1.2, random_state=42)
X_sc = StandardScaler().fit_transform(X)

# Find best K via Silhouette Score
scores = {}
for k in range(2, 8):
    labels = AgglomerativeClustering(n_clusters=k, linkage='ward').fit_predict(X_sc)
    scores[k] = silhouette_score(X_sc, labels)
    print(f"  K={k}: Silhouette={scores[k]:.4f}")

best_k = max(scores, key=scores.get)
print(f"\nBest K={best_k} (Silhouette: {scores[best_k]:.4f})")

# Final clustering
labels = AgglomerativeClustering(n_clusters=best_k, linkage='ward').fit_predict(X_sc)
for c in range(best_k):
    print(f"  Cluster {c}: {np.sum(labels == c)} samples")
