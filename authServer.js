"use strict";

require("dotenv").config(); // To import the env file

// Importing APIs:
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

// Importing helpers:
const checkCredentials = require("./helpers/checkCredentials");
const { loginValidation } = require("./helpers/validation");

const app = express();

app.use(cors());
app.use(express.json()); // Instead of bodyParser

// Generate access tokens:
const generateAccessTokens = (user) => {
  return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15s" });
};

let refreshTokens = []; // Usually these are stored in a database not on the backend server.

app.post("/token", (req, res) => {
  const refreshToken = req.body.token;
  if (!refreshToken) return res.sendStatus(401);
  if (!refreshTokens.includes(refreshToken)) return res.sendStatus(403);
  jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    const accessToken = generateAccessTokens({ email: user.email });
    res.json({ accessToken });
  });
});

app.delete("/logout", (req, res) => {
  refreshTokens = refreshTokens.filter((token) => token !== req.body.token);
  res.sendStatus(204);
});

app.post("/login", async (req, res) => {
  // Checking if required info was inputed:
  const { error } = loginValidation(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  const email = req.body.email.toLowerCase();

  try {
    // Authenticate user with login information:
    if (!(await checkCredentials(email, req.body.password))) {
      return res.sendStatus(401);
    }

    // Serialize the user with json web tokens:
    const user = { email };
    const accessToken = generateAccessTokens(user);
    const refreshToken = jwt.sign(user, process.env.REFRESH_TOKEN_SECRET);
    refreshTokens.push(refreshToken);

    res.json({ accessToken, refreshToken });
  } catch (err) {
    res.sendStatus(500);
  }
});

app.get("/ping", (req, res) => {
  res.send("Hello World 1");
});

app.listen(9000, "0.0.0.0", () => {
  // '0.0.0.0' for making this port a public interface.
  console.log("server running");
});
