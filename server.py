from flask import Flask, jsonify, request, render_template
import utils

app = Flask(__name__)


@app.route('/get_location_names', methods=["GET"])
def get_location_names():
    response = jsonify({
        'locations': utils.get_location_names()
    })
    response.headers.add("Access-Control-Allow-Origin", "*")
    return response


@app.route("/predict_home_price", methods=["POST"])
def predict_home_price():
    data = request.get_json()
    location = data['location']
    bhk = int(data['bhk'])
    sqft = float(data['total_sqft'])  # match JS key
    bath = int(data['bath'])

    response = jsonify({
        'estimated_price': utils.get_estimated_price(location, sqft, bhk, bath)
    })
    response.headers.add("Access-Control-Allow-Origin", "*")
    return response

@app.route("/")
def index():
    return render_template("index.html")


if __name__ == '__main__':
    utils.load_saved_artifacts()
    app.run(debug=True)
