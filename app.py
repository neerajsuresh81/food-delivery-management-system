from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

users = []
restaurants = []
orders = []

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/addUser", methods=["POST"])
def add_user():
    data = request.json
    users.append(data)
    return jsonify("User added successfully!")


@app.route("/addRestaurant", methods=["POST"])
def add_restaurant():
    data = request.json
    restaurants.append(data)
    return jsonify("Restaurant added successfully!")


@app.route("/addOrder", methods=["POST"])
def add_order():
    data = request.json
    orders.append(data)
    return jsonify("Order added successfully!")


if __name__ == "__main__":
    app.run(debug=True)