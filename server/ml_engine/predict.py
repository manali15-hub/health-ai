import sys
import json
import joblib
import pandas as pd
import os

# ---------------------------------------------------------
# UPDATE: Pointing to the parent directory (../) 
# because your .pkl file is inside 'server/', not 'server/ml_engine/'
# ---------------------------------------------------------
current_dir = os.path.dirname(__file__)
model_path = os.path.join(current_dir, '../health_model.pkl') 

# Verify file exists before crashing (Helps debugging)
if not os.path.exists(model_path):
    print(json.dumps({"error": f"Model not found at: {model_path}"}))
    sys.exit(1)

# Load Model
try:
    model = joblib.load(model_path)
except Exception as e:
    print(json.dumps({"error": f"Failed to load model: {str(e)}"}))
    sys.exit(1)

# Read Input
try:
    input_json = sys.argv[1]
    data = json.loads(input_json)
    
    # Convert to DataFrame
    df = pd.DataFrame([data])
    
    # Predict
    prediction = model.predict(df)[0]
    
    # Calculate Confidence
    probs = model.predict_proba(df)
    confidence = max(probs[0]) * 100
    
    # Custom Advice
    advice = ""
    if prediction == 'High':
        advice = "Immediate medical attention is recommended based on your symptom profile."
    else:
        advice = "Maintain healthy habits. No immediate red flags detected."

    # Return Result
    print(json.dumps({
        "riskLevel": prediction,
        "confidence": round(confidence, 2),
        "advice": advice
    }))

except Exception as e:
    print(json.dumps({"error": str(e)}))