const express=require('express')
const router=express.Router()
const aiControllers= require('../controllers/ai.controllers')

router.post("/get-review",aiControllers.getReview)


module.exports=router;

