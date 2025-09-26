const mongoose=require('mongoose')

const ProductSchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique: true,
        trim: true
    },
    mrp:{
        type:Number,
        required:true
    },
    discount:{
        type:Number,
        default:0
    },
    numberofsoldout:{
        type:Number,
        default:0
    },
    isfeatured:{
        type: Boolean,
        default:false

    },
    istopdeal:{
        type:Boolean,
        default:false,
    },
    stock:{
        type:Number,
        default:0,
    },
    categories:[{
       type:mongoose.Schema.Types.ObjectId,
       ref:'Categories',
       required:true
    }],
    description:{
        type:String
    },
    image:{
        type:String,
        default:null
    },
    brand:{
        type:String,
    }
},
{timestamps:true}
)
const productmodel=mongoose.model('Products',ProductSchema)
module.exports=productmodel