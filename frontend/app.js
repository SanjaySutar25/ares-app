// express app that serves the frontend

var express = require('express');
var app = express();

app.set('view engine', 'ejs');

const URL = process.env.URL || 'http://localhost:8000/api';

const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

app.get('/', async function(req, res) {
    const option = {
        method: 'GET',
    };

    fetch(URL, option)
        .then(res => res.json())
        .then(json => console.log(json))
        .catch(err => console.error('error: ' + err));

    try {
        let response = await fetch(URL, option);
        response = await response.json();
        res.render('index', { data: response });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error fetching data from backend');
    }
});   

app.listen(3000, function() {
  console.log('Frontend app listening on port 3000!');
});