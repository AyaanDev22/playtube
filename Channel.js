const express=require('express')
const { Channel_create, channel_edit, channel_view, channel_user, channel_delete } = require('../controller/Channel')
const uploads = require('../middlewares/multer')
const { verifyUser } = require('../middlewares/Auth')
const Channel_Routes=express.Router()
Channel_Routes.post('/channel_create',verifyUser,uploads.fields([{
    name:"profileimage",maxCount:1,},
  {  name:"bannerimage",maxCount:1}
]),Channel_create)
Channel_Routes.post('/channel_edit/:id',verifyUser,uploads.fields([{
    name:"profileimage",maxCount:1,},
  {  name:"bannerimage",maxCount:1}
]),channel_edit)
Channel_Routes.get('/channelview/:id',verifyUser,channel_view)
Channel_Routes.get('/channeluser/:UserId',verifyUser,channel_user)
Channel_Routes.delete('/channel/:id',verifyUser,channel_delete)
module.exports=Channel_Routes