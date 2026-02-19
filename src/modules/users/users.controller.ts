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

const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const loggedInUserId = req.user?.id;
    const loggedInUserRole = req.user?.role;

    if (!loggedInUserId || !loggedInUserRole) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const updatedUserData = await userServices.updatedUser(
      Number(id),
      req.body,
      loggedInUserId,
      loggedInUserRole
    );

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUserData,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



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