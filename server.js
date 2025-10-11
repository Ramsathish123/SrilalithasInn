const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const signinApi = require("./api/signin");
const addExpenseRoutes = require("./api/addexpense");
const getExpenseApi = require("./api/getexpense");
const deleteExpenseApi = require("./api/deleteexpense");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test route
app.get("/", (req, res) => res.send("Hotel App Backend Running!"));

// Sign-In API
app.use("/api/signin", signinApi);
app.use("/api/addexpense", addExpenseRoutes);
app.use("/api/getexpense", getExpenseApi);
app.use("/api/deleteexpense", deleteExpenseApi);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
