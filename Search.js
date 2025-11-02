const express=require('express')
const { Search } = require('../controller/Search')
const search_routes=express.Router()
search_routes.get('/search',Search)
module.exports=search_routes