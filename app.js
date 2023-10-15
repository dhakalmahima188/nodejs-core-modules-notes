const express = require('express');
const app = express();
const port = 5008;
const path = require('path');

dir_name="/home/mahima/Documents/Node/templates"

app.get('/', (req, res) => {
    res.sendFile(path.join(dir_name, 'index.html'));
});

app.get('/about', (req, res) => {
    res.send("about word");
});

app.listen(port, () => {
    console.log(`Listening on port: ${port}`);
});
