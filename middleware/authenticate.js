import jwt from "jsonwebtoken"

export function verifyToken(token){
    try{
     return   jwt.verify(token,process.env.JWT_SECRET)
    }
    catch(err){
        return null
    }
}

export function signToken(payload){
  return   jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1d"})
}

export function authenticate(req,res,next){
    const authHeader=req.headers.authorization
    if(!authHeader || !authHeader.startsWith("Bearer ")){
      return  res.status(401).json({ "error": "No token provided." })
    }
    const token=authHeader.split(" ")[1]
    const decode=verifyToken(token)
    if(decode){
         req.user=decode
         next()
    }
else{
    return res.status(401).json({ "error": "Invalid or expired token." })
}
}