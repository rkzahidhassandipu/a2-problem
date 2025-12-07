import { NextFunction, Request, Response } from "express";
import jwt, {JwtPayload} from "jsonwebtoken";
import config from "../config";

const verifyToken = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;

      if (!token)
        return res
          .status(500)
          .json({ success: false, message: "Token missing" });

      const decoded = jwt.verify(token, config.jwt_secret as string) as JwtPayload;
      req.user = decoded;

      if(roles.length && !roles.includes(decoded.role as string)){
        return res.status(500).json({
            error: "unauthorized"
        })
      }

      return next()
    } catch (error: any) {
        res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
};


export default verifyToken;