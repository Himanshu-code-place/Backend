const express = require('express')

const app = express() // server instance create krna

app.get('/', (req, res) => {
    res.send("Hello world")
})

app.get('/about', (req, res) => {
    res.send("This is about page")
})

app.get('/Home', (req, res) => {
    res.send("Home page")
})

app.listen(3000)   //server start krna

