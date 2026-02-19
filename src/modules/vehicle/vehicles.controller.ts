import { Request, Response } from "express";
import { vehicleService } from "./vehicles.service";

const createVehicles = async (req: Request, res: Response) => {
  try {
    const result = await vehicleService.createVehicles(req.body);
    return res.status(201).json({
      success: true,
      message: "Vehicles created successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: "Failed to create vehicles",
      error: error.message,
    });
  }
};

const getVehicles = async (req: Request, res: Response) => {
  try {
    const result = await vehicleService.getVehicles();

    res.status(200).json({
      success: true,
      message: "vehicle retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      details: error,
    });
  }
};

const getSingleVehicles =  async (req: Request, res: Response) => {
    try {
        const result = await vehicleService.getSingleVehicles(req.params.vehicleId as string);

        if(result.rows.length === 0){
            res.status(400).json({
                success: false,
                message: "Vehicles is not found!"
            })
        }
        res.status(200).json({
            success: true,
            message: "Vehicles fetched successfully",
            data: result.rows
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const updateVehicles = async (req: Request, res: Response) => {
    const {vehicleId} = req.params;
    const {daily_rent_price, availability_status} = req.body;

    try {
        const result = await vehicleService.updateVehicles(vehicleId, daily_rent_price,availability_status);

        if(result.rows.length === 0){
            return res.status(404).json({
                success: false,
                message: "vehicles not found"
            })
        }
        res.status(200).json({
            success: true,
            message: "vehicles updated successfully",
            data: result.rows[0]
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const deleteVehicles = async (req: Request, res: Response) => {
    try {
        const {vehicleId} = req.params;

        if(!id){
            return res.status(400).json({
                success: false,
                message: "Vehicles ID is required"
            })
        }

        const result = await vehicleService.deleteVehicles(vehicleId);

        if(!result || result.rowCount === 0){
            return res.status(404).json({
                success: false,
                message: "Vehicles not found!"
            })
        }
        return res.status(200).json({
            success: true,
            message: "Vehicles deleted successfully"
        })
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })
    }
}


export const vehicleControllers = {
  createVehicles,
  getVehicles,
  updateVehicles,
  getSingleVehicles,
  deleteVehicles
};
