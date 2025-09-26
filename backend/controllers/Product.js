const Categorymodel = require('../models/Category')
const productmodel = require('../models/Product')

const router=require('express').Router()

router.get('/',async(req,res)=>{
    try{
        const allproduct=await productmodel.find()
        res.status(200).send({
            message:"all product fetch successfully",
            success:true,
            data:allproduct
        })
    }
    catch(error){
        res.status(400).send({
            message:error.message,
            success:false
        })
    }
})
router.post('/',async(req,res)=>{
    try{

         const {name,mrp,image,description,numberofsoldout,discount,brand,isfeatured,istopdeal,stock,categories}=req.body

        const existing=await productmodel.findOne({name:name.trim()})

        if(existing){
            return res.status(400).send({
                message:"Product with this name already exists",
                success:false
            })
        }


         if(!name || !mrp || !categories || categories.length ===0){
            return res.status(400).send({
                message:"Name, MRP, and at least one category are required",
                success:false
            })
         }
      
         const validcategories=await Categorymodel.find({_id:{$in:categories}})
         
         if(validcategories.length !== categories.length){
           return res.status(400).send({
            success:false,
            message:"some categories do not exist"
           })
         }

         const newProduct=new productmodel({
            name:name,
            mrp:mrp,
            description:description,
            numberofsoldout:numberofsoldout,
            discount:discount,
            brand:brand,
            isfeatured:isfeatured,
            istopdeal:istopdeal,
            stock:stock,
            categories:categories,
            image:image
         })

         await newProduct.save()

         res.status(200).send({
            message:"product created successfully",
            success:true,
            data:newProduct
         })
    }
    catch(error){
        res.status(400).send({
            message:error.message,
            success:false
        })

    }
})

module.exports=router