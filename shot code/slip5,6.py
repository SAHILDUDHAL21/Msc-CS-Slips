# Slip 5,6: Polynomial Regression — Salary Prediction
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import PolynomialFeatures
from sklearn.metrics import r2_score

df = pd.read_csv("Salary_positions.csv")
X, y = df[['Level']].values, df['Salary'].values

# Linear vs Polynomial (degree 4)
lin = LinearRegression().fit(X, y)
poly = PolynomialFeatures(degree=4)
poly_reg = LinearRegression().fit(poly.fit_transform(X), y)

print(f"Linear R²    : {r2_score(y, lin.predict(X)):.4f}")
print(f"Polynomial R²: {r2_score(y, poly_reg.predict(poly.transform(X))):.4f}")

# Predict Level 11 & 12
for lvl in [11, 12]:
    print(f"\nLevel {lvl}:")
    print(f"  Linear     → ${lin.predict([[lvl]])[0]:,.2f}")
    print(f"  Polynomial → ${poly_reg.predict(poly.transform([[lvl]]))[0]:,.2f}")
