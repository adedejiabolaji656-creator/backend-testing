const express = require('express')
const cors = require('cors');
const connectDB = require("../config/database")
const dotenv = require('dotenv')
const productRoutes = require('./route/productRoutes')
const authRoutes = require('./route/authRoutes')


dotenv.config()
connectDB()

//express instance
const app = express()

const PORT = process.env.PORT || 5001

//middleware

app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended : true}))
//create route
// app.get('/',(req,res)=>{
//     res.send('welcome to your first backend class')
// })
// app.get('/about',(req,res)=>{
//     res.send('this is our about page')
// })
// app.get('/data',(req,res)=>{
//     res.json({
//         message: 'sucess',
//         name : 'malik',

//     })
// })
//routes

app.use('/api/products', productRoutes)
app.use('/api/auth', authRoutes)


//port listening to server
app.listen(PORT,()=>{
console.log(`server running on port ${PORT}`)
});