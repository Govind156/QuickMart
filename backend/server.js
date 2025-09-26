const express=require('express')
const app=express()
const dotenv=require('dotenv')
const connectDB=require('./config/dbconfig')
const Categoryrouter=require('./controllers/Category')
const Productrouter=require('./controllers/Product')
dotenv.config({path:'./config.env',quiet:true})

const PORT= process.env.PORT || 3000

connectDB()
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/categories',Categoryrouter)
app.use('/api/Products',Productrouter)


app.get('/',(req,res)=>{
    console.log('hello from mystore')
    res.send({message:"hello from store",status:"success"})
})


app.listen(PORT,()=>{
    console.log(`mystore server is listening on port ${PORT}`)
})