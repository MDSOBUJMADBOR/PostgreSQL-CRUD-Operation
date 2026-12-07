import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);

    res.status(201).json({
      success: true,
      Message: "user created !!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      Message: error.Message,
      error: error,
    });
  }
};

const getAllUsers = async (req: Request, res: Response) => {
  console.log("Form controller",req.user);
  try {
    const result = await userService.getAllUserFromDB();
    // console.log(result);

    res.status(200).json({
      success: true,
      Message: "users retrived successfully !!",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      Message: error.Message,
      error: error,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserFromDB(id as string);
    // console.log(result);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        Message: "users Not Found  !!",
      });
    }

    res.status(200).json({
      success: true,
      Message: "users retrived successfully !!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      Message: error.Message,
      error: error,
    });
  }
};


const updateUser = () => async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.updateUserFromDB(id as string, req.body)
   
    // console.log(result);
    if(result.rowCount === 0) {
    res.status(404).json({
      success: false,
      Message: "users Not Found  !!",
      
    });
}

     res.status(200).json({
      success: true,
      Message: "users updated successfully !!",
      data: result.rows[0],
    });

  } catch (error: any) {
    res.status(500).json({
      success: false,
      Message: error.Message,
      error: error,
    });
  }
}

const  deleteUser = async (req: Request, res: Response) => {
    
   try {
    const { id } = req.params
   const result = await userService.deleteUserFromDB(id as string)
// console.log(result);
if(result.rowCount === 0) {
    res.status(404).json({
      success: false,
      Message: "users Not Found  !!",
      
    });
}
      res.status(200).json({
      success: true,
      Message: "users delete successfully !!",
    //   data: result.rows[0],
    });
    
   } catch (error: any) {
    res.status(500).json({
      success: false,
      Message: error.Message,
      error: error,
    });
  }

} 



export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};
