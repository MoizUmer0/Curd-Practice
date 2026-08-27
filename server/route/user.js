const express = require("express")
const {handleCreateUser,handleUpdateUser,handelGetAllUsers, handleDeleteUser} = require('../controller/user')
const router = express.Router()

router.get('/',handelGetAllUsers)
router.post('/createUser',handleCreateUser)
router.put('/updateUser/:id',handleUpdateUser)
router.delete('/deleteUser/:id',handleDeleteUser)

module.exports =router