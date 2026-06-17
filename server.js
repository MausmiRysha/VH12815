const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("notification system Running");
});

app.post("/logs", (req, res) => {

  console.log(req.body);

  res.json({
    success: true,
    message: "Log received",
    data: req.body
  });

});

app.listen(3000, () => {
  console.log("Server Started");
});