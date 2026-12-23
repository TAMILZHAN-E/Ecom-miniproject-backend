const express = require('express')
const cors=require('cors')
const mongoose=require('mongoose')
const dotenv=require('dotenv')
dotenv.config()
const dns=require('dns')
dns.setServers(['8.8.8.8','1.1.1.1'])
const app=express()
app.listen(process.env.PORT,'0.0.0.0')
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(console.log("DB Connected"))
.catch((err)=>{
    console.log(err)
})

const productSchema={
    Name:String,
    category:String,
    price:String,
    discountedprice:String,
    offerpercentage:String,
    image:String,
    description:String,
    stock:String
    

}
const Product=mongoose.model("Product",productSchema)

app.post('/addproduct',async(req,res)=>{
   const prod=await Product.create(req.body)
   res.json(prod)
})

app.get('/addproducts',async(req, res)=>{
    const prods=await Product.find({})
    res.json(prods)
})
