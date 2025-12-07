import { Request, Response, NextFunction } from "express";
import { authServices } from "./auth.service";

const signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authServices.signUp(req.body)
        return res.status(200).json({
            success: true,
            message: "User registered successfully",
            data: result
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const signIn = async (req: Request, res: Response) => {
    const result = await authServices.signIn(req.body)
    try {
        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            data: result.user,
            token: result.token
        })
    } catch (error: any) {
        return res.status(401).json({
            success: false,
            message: error.message
        })
    }
}

export const authController = { signUp, signIn };
