const jwt = require('jsonwebtoken')

const protect = (req,res,next)=>{
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1]
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            req.user = decoded
            next()
        }catch (err) {
            console.log(err);
            res.status(401).json({message: 'not authorized'})
        }
    }else {
        res.status(401).json({message: 'not authorized, no token'})
    }
}

const admin = (req,res,next)=>{
    if (req.user && req.user.role === 'admin') {
        next()
    }else {
        res.status(403).json({message: 'forbidden, admin only'})
    }
}

module.exports = {protect, admin};
