# Slip 3,20: Multiple Linear Regression — House Price
from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score
import numpy as np

data = fetch_california_housing()
X_tr, X_te, y_tr, y_te = train_test_split(data.data, data.target, test_size=0.2, random_state=42)

model = LinearRegression().fit(X_tr, y_tr)
y_pred = model.predict(X_te)

print(f"RMSE: {np.sqrt(mean_squared_error(y_te, y_pred)):.4f}")
print(f"R²  : {r2_score(y_te, y_pred):.4f}")
print(f"\nCoefficients:")
for n, c in zip(data.feature_names, model.coef_):
    print(f"  {n:>15s}: {c:+.4f}")

# Predict new house
new = np.array([[8.3, 30, 6.0, 1.0, 500, 3.0, 37.5, -122.0]])
print(f"\nPredicted price: ${model.predict(new)[0]*100000:,.2f}")
