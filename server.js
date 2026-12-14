const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");
const Restaurant = require("./models/Restaurant");
const Order = require("./models/Order");

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


mongoose.connect("mongodb://127.0.0.1:27017/food_delivery")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Connection Error:", err));

/* -------- USER ROUTES -------- */
app.post("/addUser", async (req, res) => {
  try {
    console.log("Data Received:", req.body);
    const user = new User({
      name: req.body.name,
      phone: req.body.phone,
      address: req.body.address
    });
    await user.save();
    res.send("User Added Successfully");
  } catch (err) {
    console.log("Error:", err);
    res.status(500).send("Error adding user");
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.log("Error:", err);
    res.status(500).send("Error fetching users");
  }
});


app.post("/addRestaurant", async (req, res) => {
  try {
    const r = new Restaurant(req.body);
    await r.save();
    res.send("Restaurant Added Successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error adding restaurant");
  }
});

app.get("/restaurants", async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error fetching restaurants");
  }
});


app.post("/addOrder", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.send("Order Placed Successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error adding order");
  }
});

app.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error fetching orders");
  }
});


app.listen(3000, () => console.log("Server running on port 3000"));
