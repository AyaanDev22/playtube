const express = require('express')
const { verifyUser } = require('../middlewares/Auth')
const { Subscriptions, GetSubscriptions, usersubscriptions, UserSubscribed } = require('../controller/Subscriptions')
const Subscriptions_routes= express.Router()

Subscriptions_routes.post('/Subscription/:channel_id', verifyUser, Subscriptions)
Subscriptions_routes.get('/Subscription',verifyUser,GetSubscriptions)
Subscriptions_routes.get('/UserSubscription/:channelId',verifyUser,UserSubscribed)
module.exports=Subscriptions_routes