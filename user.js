const mongoose = require('mongoose')
const user_schema = mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true
    },
    PhotoUrl:{
        type:String,
        default:""
    },
  
    channel:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Channel'
    },
 
})

const User=mongoose.models.User||mongoose.model('User',user_schema)
module.exports=User