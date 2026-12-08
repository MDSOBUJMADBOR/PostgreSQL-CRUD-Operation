import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config";
import { pool } from "../db";
import type { Role } from "../type";




const auth = (...roles : Role[]) => {
// console.log(role);

return async (req : Request, res : Response, next : NextFunction) => {
 try {
   // console.log(roles); ["admin"]
// 1 -> Check if the token exist
//2 -> token verify
//3 -> check if the user exists
//4 -> is the user status active


// console.log(req.headers.authorization);
const token = req.headers.authorization;
if(!token) {
return  res.status(401).json({
      success: false,
      Message: "Unauthorized access!!",
    //   data: result.rows[0],
    });
}

const decode = jwt.verify(token as string, config.jwt_secret as string) as JwtPayload
// console.log(decode);

const user = await pool.query(`
  SELECT * FROM users WHERE email=$1
  `,[decode.email])

  // console.log(user.rows[0]);

  if(user.rowCount === 0) {
  return  res.status(404).json({
      success: false,
      Message: "User Not Found!!",
    //   data: result.rows[0],
    });
  }
  if(!user.rows[0].is_active) {
   return  res.status(404).json({
      success: false,
      Message: "Forbidden!!",
    //   data: result.rows[0],
    });
  }

// roles = ["admin","agent","user"]
// user.role = "admin"
if(roles.length && !roles.includes(user.rows[0].role)) {
return  res.status(401).json({
      success: false,
      Message: "Unauthorized access!!",    
    });
}



  // console.log(req);
  req.user = decode;

  // console.log(req);

next();


  
 } catch (error) {
   next(error);
 }



}
}

export default auth;