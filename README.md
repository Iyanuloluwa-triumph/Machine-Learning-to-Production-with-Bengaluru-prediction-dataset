🏠 Bengaluru House Price Prediction (Flask + ML)

This project is a machine learning web app that predicts house prices in Bengaluru based on user inputs (area in sqft, number of bedrooms, bathrooms, and location).

The app was built end-to-end: data cleaning → feature engineering → model training → Flask backend → HTML/CSS/JS frontend.

📌 Project Structure
.
├── server.py              # Flask backend
├── utils.py               # ML model loading and predictions
├── templates/
│   └── index.html         # Frontend page
├── static/
│   ├── app.css            # Stylesheet
│   └── app.js             # Frontend logic
├── artifacts/
│   ├── banglore_home_prices_model.pickle   # Trained ML model
│   └── columns.json       # Column data for one-hot encoding
├── requirements.txt       # Dependencies
└── README.md              # Project documentation

🛠️ Workflow
1. Data Cleaning

Removed outliers in sqft, bathrooms, and price-per-sqft.

Standardized location names (stripping spaces, case normalization).

Removed rare locations with very few datapoints.

2. Feature Engineering

Extracted features:

total_sqft (numerical)

bath (numerical)

bhk (numerical)

location (categorical, one-hot encoded)

Converted categorical location into dummies using pandas.get_dummies.

3. Model Selection

Tried Linear Regression, Lasso, Decision Tree.

Chose the best performing model based on cross-validation and R² score.

Saved the trained model (pickle) + columns metadata (json) into /artifacts.

4. Backend (Flask)

server.py exposes REST API endpoints:

GET /get_location_names → returns all locations for dropdown.

POST /predict_home_price → returns predicted house price in Lakhs.

Uses utils.py to load model + make predictions.

5. Frontend

index.html is the UI for users to enter input.

app.js handles form submissions, calls Flask APIs via fetch().

app.css styles the app for a clean look.

⚙️ Installation & Setup
1. Clone the repo
git clone https://github.com/Iyanuloluwa-triumph/Machine-Learning-to-Production-with-Bengaluru-prediction-dataset

2. Create a virtual environment
python -m venv venv
source venv/bin/activate   # On Linux/Mac
venv\Scripts\activate      # On Windows

3. Install dependencies
pip install -r requirements.txt

4. Run the app
python server.py


Server will start at: http://127.0.0.1:5000/

📦 requirements.txt
Flask
numpy
pandas
scikit-learn
matplotlib

🖼️ Demo (Screenshots)
![img.png](img.png)




🚀 Future Improvements

Deploy to Heroku / Render / Vercel.

Add user authentication.

Expand dataset for better generalization.

Add frontend styling with Bootstrap/Tailwind.