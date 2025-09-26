const router=require('express').Router()
const Categorymodel=require('../models/Category')

function buildtree(allcategories,parent=null){
    return allcategories
           .filter((eachcategory)=>String(eachcategory.parent) === String(parent))
           .map((eachcategory)=>({
            _id: eachcategory._id,
            name: eachcategory.name,
            children: buildtree(allcategories,eachcategory._id)
           }))

}


router.get('/',async(req,res)=>{
    try{
        const allcategories=await Categorymodel.find()
        res.status(200).send({
            message:'All categories fetched Successfully',
            success:true,
            data:allcategories,
        })
    }
    catch(error){
        res.status(400).send({
            message:error.message,
            success:false,
        })
    }
})
router.get('/tree',async(req,res)=>{
    try{
        const allcategories=await Categorymodel.find()
        const Categoriestree=buildtree(allcategories,null)
        res.status(200).send({
            message:"fetched categoriestree successfully",
            sucess:true,
            data:Categoriestree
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
        const {name,parent}=req.body

        if(!name){
            return res.status(400).send({
                message:"Name is requred",
                success:false
            })
        }

        const newCategory=new Categorymodel({
            name:name,
            parent:parent || null
        })

        await newCategory.save()

        res.status(200).send({
            message:"Category created Successfully",
            success:true,
            data:newCategory
        })
    }
    catch(error){
        res.status(400).send({
            message:error.message,
            success:false
        });
    }

})


module.exports=router
