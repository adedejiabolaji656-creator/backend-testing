const User = require('../model/userModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
try {
    const {name, email, password,role} = req.body
    const existingUser = await User.findOne({email})
    if (existingUser) {
        return res.status(400).json({message: 'user already exists'})
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({name, email, password: hashedPassword, role: role || 'user'})
    res.status(201).json({
        message: 'user registered successfully',
        user
    })
}catch (err) {
    console.log(err);
    res.status(500).json({message: 'server error'})
}
};

const loginUser = async (req, res) => {
try {
    const {email, password} = req.body
    const user = await User.findOne({email})
    if (!user) {
        return res.status(400).json({message: 'invalid credentials'})
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
        return res.status(400).json({message: 'invalid credentials'})
    }
    const token = jwt.sign({id: user._id,role:user.role}, process.env.JWT_SECRET, {expiresIn: '1h'})

    res.status(200).json({
        message: 'login successful',
        user,token
    })
}catch (err) {
    console.log(err);
    res.status(500).json({message: 'server error'})
}
};
const profile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password')
        if (!user) {
            return res.status(404).json({message: 'user not found'})
        }
        res.status(200).json({
            message: 'user profile retrieved successfully',
            user
        })
    }catch (err) {
        console.log(err);
        res.status(500).json({message: 'server error'})
    }
};
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)    
        if (!user) {
            return res.status(404).json({message: 'user not found'})
        }
        res.status(200).json({
            message: 'user deleted successfully'
        })
    }catch (err) {
        console.log(err);
        res.status(500).json({message: 'server error'})
    }
};  

module.exports = {
    registerUser,
    loginUser,
    profile,
    deleteUser
}

