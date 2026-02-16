const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const path = require("path");
const app = express();
app.use(express.json());
app.use(cors());
let db = null;
const dbPath = path.join(__dirname, "expenses.db");

const intializeDb = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    });
    app.listen(5000, () => {
      console.log("Server Started at 5000");
    });
  } catch (e) {
    console.log(`error Msg is :  ${e}`);
    process.exit(1);
  }
};

intializeDb();

app.post("/users", async (req, res) => {
  const { username, password } = req.body;
  try {
    const query = `SELECT * from users WHERE username = (?)`;
    const responseUser = await db.get(query, [username]);
    if (responseUser) {
      res.status(400);
      res.json({ message: "User Exists" });
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const query = `INSERT INTO users (username, password) VALUES (?, ?)`;
      const result = await db.run(query, [username, hashedPassword]);
      res.json({ message: "Register Success" });
    }
  } catch (e) {
    console.log({ message: "error in Register api" });
    res.json({ message: "API REGISTER ERROR" });
  }
});

app.post("/log", async (req, res) => {
  const { username, password } = req.body;
  try {
    const query = `SELECT * FROM users WHERE username=?`;
    const result = await db.get(query, [username]);
    if (result === undefined) {
      res.status(400);
      res.json({ message: "Invalid User" });
    } else {
      const compare = await bcrypt.compare(password, result.password);
      if (compare === true) {
        const payload = {
          username: username,
        };
        const jwtToken = jwt.sign(payload, "MY_SECRET_KEY");
        res.json({ jwt_token: jwtToken });
      } else {
        res.status(400);
        res.json({ message: "Invalid Password" });
      }
    }
  } catch (e) {
    console.log("error in Login api");
    res.json({"message":"error in LoginAPI"})
  }
});
