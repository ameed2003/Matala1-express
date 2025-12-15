// שם מגיש : עמיד חלבי

const express = require('express');
const app = express();
const port = 3000;
const path = require('path');
const pathToUsers = path.join(__dirname, 'index1.html');//Paths to html
const pathToOther = path.join(__dirname, 'index2.html'); // Paths to html

app.use((req, res, next) => {
  console.log("Hello1");
  next();
});

app.use((req, res, next) => {
  console.log('Hello2');
  next();
});

app.get("/users", (req, res) => {
  res.sendFile(pathToUsers);
});


app.get('/', (req, res) => {
  res.sendFile(pathToOther);
});


app.listen(port, () => {
  console.log(`app listening on port ${port}`);
});
