const express = require("express");
const app = express();
const port = 3000;
const cors = require("cors");
const mysql2 = require("mysql2-promise");
const db = mysql2();
// .>
const bodyParser = require("body-parser");

db.configure({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_pasundan",
});

db.pool.on("connection", poolConn => {
  poolConn.config.namePlaceholders = true;
});

app.use(cors());
app.use(bodyParser.urlencoded());
app.use(bodyParser.json());
app.get("/", async (req, res) => {
  const users = await db
    .execute("select * from orders")
    .spread(res => {
      return { status: "success", data: res };
    })
    .catch(err => {
      return { status: "errors", data: err };
    });
  console.log(users);
  res.send("success");
});

app.post("/users", (req, res) => {
  console.log(req.body.name);
});

app.listen(port, () => {
  console.log("listening at " + port);
});
