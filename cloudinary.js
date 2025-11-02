const cloudinary=require('cloudinary').v2
const fs=require('fs')
const dotenv=require('dotenv')
dotenv.config()
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY ,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
const cloudinary_uploads=async (filepath) => {
    try {
        const result=await cloudinary.uploader.upload(filepath,{resource_type:'auto'})
        fs.unlinkSync(filepath)
       return result.secure_url 
    } catch (error) {
        console.log(error);
        return null
    }
    
}
module.exports=cloudinary_uploads