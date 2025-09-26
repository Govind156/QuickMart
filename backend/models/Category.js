const {Schema,model,mongoose}=require('mongoose')
const CategorySchema=Schema(
    {
        name:{
            type:String,
            required:true
        },
        parent:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Categories',
            default:null
        },
    },
    {timestamps:true}
)

const Categorymodel=model('Categories',CategorySchema)
module.exports=Categorymodel
