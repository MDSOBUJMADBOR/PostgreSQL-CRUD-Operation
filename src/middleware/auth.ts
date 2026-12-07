import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
import config from "../config";
import { pool } from "../db";
const auth = (...roles : any) => {
// console.log(role);

return async (req : Request, res : Response, next : NextFunction) => {
  
// 1 -> Check if the token exist
//2 -> token verify
//3 -> check if the user exists
//4 -> is the user status active


// console.log(req.headers.authorization);
const token = req.headers.authorization;
if(!token) {
 res.status(401).json({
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
     res.status(404).json({
      success: false,
      Message: "User Not Found!!",
    //   data: result.rows[0],
    });
  }
  if(!user.rows[0].is_active) {
     res.status(404).json({
      success: false,
      Message: "Forbidden!!",
    //   data: result.rows[0],
    });
  }

  // console.log(req);
  req.user = decode;

  // console.log(req);

next();
}
}

export default auth;