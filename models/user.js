const mongoose=require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/my-quiz-app');

const userSchema=mongoose.Schema({
    name:String,
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:String,
    score:{
        type:Number,
        default:0
    }
});

module.exports=mongoose.model("User",userSchema);