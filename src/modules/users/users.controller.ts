import { Request, Response } from "express"
import { userServices } from "./users.service"

const getUser = async (req: Request, res: Response) => {
    try {
        const result = await userServices.getUsers()
        res.status(200).json({
            success: true,
            message: "user info successfully fetched",
            data: result.rows
        })
    } catch (error: any) {
         res.status(500).json({
            success: false,
            message: error.message,
            details: error
        })
    }
}

const updateUser = async (req: Request, res: Response)=> {
    const {id} = req.params;
    try {
        const result = await userServices.updatedUser(id, req.body);

        if(result.rows.length === 0){
           return res.status(404).json({
            success: false,
            message: "user not found",
            data: result.rows[0]
        })
        }
        return res.status(200).json({
            success: true,
            message: "user updated successfully",
            data: result.rows[0]
        })
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


const deleteUser = async (req: Request, res: Response) => {
    try {
        const {id} = req.params;
        
        if(!id){
           return  res.status(400).json({
                success: false,
                message: "User ID is required"
            })
        }

        const result = await userServices.deleteUser(id);

        if(!result || result.rowCount === 0){
            return res.status(404).json({
                success: false,
                message: "User is not found"
            })
        }
         return res.status(200).json({
                success: true,
                message: "User deleted successfully"
            })
    } catch (error: any) {
         return res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            })
    }
}

export const userControllers = {
getUser,
updateUser,
deleteUser
}