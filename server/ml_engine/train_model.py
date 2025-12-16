import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import make_pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.feature_extraction.text import CountVectorizer
import joblib

# 1. Generate Synthetic Data
data_size = 1000
df = pd.DataFrame({
    'age': np.random.randint(18, 90, data_size),
    'weight': np.random.randint(50, 120, data_size),
    'symptoms': np.random.choice(['chest pain', 'dizziness', 'none', 'fatigue'], data_size)
})

# 2. Assign Logic (Training the "Ground Truth")
def get_risk(row):
    if row['age'] > 60 or 'pain' in row['symptoms']: return 'High'
    return 'Low'

df['risk'] = df.apply(get_risk, axis=1)

# 3. Build Pipeline
preprocessor = ColumnTransformer([
    ('num', StandardScaler(), ['age', 'weight']),
    ('txt', CountVectorizer(), 'symptoms')
])
model = make_pipeline(preprocessor, RandomForestClassifier())

# 4. Train & Save
model.fit(df.drop('risk', axis=1), df['risk'])
joblib.dump(model, 'health_model.pkl')
print("Model Trained!")