const express = require('express')
const { registerUser,loginUser,profile, deleteUser} = require('../controller/authController')
const {protect} = require('../middleware/authMiddleware')
const authRole = require('../middleware/roleMiddleware')
const router = express.Router()

router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/profile', protect, profile)
router.delete('/delete/:id', protect,authRole("admin"),deleteUser)
module.exports = router;
