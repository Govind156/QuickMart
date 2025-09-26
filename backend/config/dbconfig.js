const mongoose=require('mongoose')
const connectDB=async()=>{
    try{
       await mongoose.connect(process.env.CONNECTION_STRING);
       console.log("database connected succesfully");
    }
    catch(error){
      console.error("Mongoose connection error:",error.message);
    }

}

mongoose.connection.on('error',(error)=>{
    console.log('MongoDB connection lost:', error);
})
module.exports=connectDB