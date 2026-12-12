require("dotenv").config();
const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const cors = require("cors");
const app = express();
const mongoose = require("mongoose");
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

const customer = require("./models/customer");
const owner = require("./models/owner");
const userRoutes = require("./routes/UserRoutes");

let port = process.env.PORT || 5000;
let secret_key = "secret-key";
// parse application/json
app.use(bodyParser.json())
app.use(cors());

//Validation Function
function isValid(name, email, password) {
    let valid = true;
    if (name.length < 2 || name.length > 40) {
        valid = false;
    } else if (email.search(/^[a-zA-Z0-9.! #$%&'*+/=? ^_`{|}~-]+@[a-zA-Z0-9]+\.[a-zA-Z0-9-]+$/) == -1) {
        valid = false;
    }
    else if (password.length < 8) {
        valid = false;
    }
    return valid;
}


app.get('/', (req, res) => {
    res.send('Welcome this is the home endpoint');
})


// Defining API's
app.use("/", userRoutes);

app.listen(port, () => {
    console.log(`Codies Mess Backend Listening on Port ${port}...`)
})