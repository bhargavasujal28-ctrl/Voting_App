const express = require('express')
const app = express();
// const db = require('./db');
require('dotenv').config();
const {connecttomongodb}=require("./db");

connecttomongodb("mongodb://127.0.0.1:27017/voting_app").then(() =>
  console.log("mongodb connected"),
);


const bodyParser = require('body-parser'); 
app.use(bodyParser.json()); // req.body
const PORT = process.env.PORT || 3000;


// Import the router files
const userRoutes = require('./routes/userRoutes');
console.log(userRoutes);


const candidateRoutes = require('./routes/candidateRoutes');
console.log(candidateRoutes);

// Use the routers
app.use('/user', userRoutes);
app.use('/candidate', candidateRoutes);

// console.log("userRoutes =", userRoutes);
// console.log("candidateRoutes =", candidateRoutes);

// console.log("typeof userRoutes =", typeof userRoutes);
// console.log("typeof candidateRoutes =", typeof candidateRoutes);



app.listen(PORT, ()=>{
    console.log('listening on port 3000');
})