const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes')
const foodRoutes = require('./routes/food.routes')


const app = express();
app.use(cors());
app.use(cookieParser());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Working");
})

app.use('/api/auth',authRoutes);
app.use('/api/food',foodRoutes);

module.exports = app;