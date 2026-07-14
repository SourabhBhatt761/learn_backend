const express = require('express');
const app = express();  //instance created
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('About Page');
});


app.listen(port)