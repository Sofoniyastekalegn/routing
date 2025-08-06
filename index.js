/* this code setup a basic Express.js server and demonstartes how to use app.locals to store and acess global valirables*/
const express = require("express");

const app = express();

app.locals.domain = "www.sample.com";

app.locals.age = "25";

app.locals.company = "ABC Ltd";

app.get("/", (req, res) => {
  res.send(app.locals); // acessing multiple global varibles

app.listen(3000, () => {
  console.log("server running on port 3000");
});
