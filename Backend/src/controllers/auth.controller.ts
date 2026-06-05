import { Request, Response } from "express";
import {User} from "../models/user"
import { comparePassword, generateAccessToken, generateRefreshToken, hashPassword } from "../services";
import jwt from "jsonwebtoken";


//Register User
export const registerUser = async (req: Request, res: Response) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({
            where: {
                email,
            },
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User Already Exists!",
            });
        }

        const hashedPassword = await hashPassword(password);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        return res.status(201).json({
            success: true,
            message: "User Registered Successfully!",
            data: user,
        });

    } catch (err: any) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error: " + err,
        });
    }
};

//Login User
export const loginUser = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        const existingUser = await User.findOne({
            where: {
                email,
            },
        });

        if (!existingUser) {
            return res.status(404).json({
                success: false,
                message: "User Not Found!",
            });
        }

        const isPasswordValid = await comparePassword(
            password,
            existingUser.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid Credentials!",
            });
        }

        const accessToken = generateAccessToken(existingUser.id);

        const refreshToken = generateRefreshToken(existingUser.id);

        existingUser.refreshToken = refreshToken;
        await existingUser.save();

        return res.status(200).json({
            success: true,
            message: "User Logged In Successfully!",
            accessToken,
            refreshToken,
        });

    } catch (err: any) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error: " + err,
        });
    }
};

//Refresh Token
export const refreshAccessToken = async (req: Request, res: Response) => {
    try{
        const { refreshToken }  = req.body;

        if(!refreshToken) {
            return res.status(401).json({
                success: false, 
                message: "Refresh Token is required!"
            })
        }

        const decode = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET  as string);
        const { id } = decode  as {id: string}
        const user = await User.findByPk(id);

        if(!user) {
            return res.status(404).json({
                success: false, 
                message: "User not found!"  
            })
        }

        if(user.refreshToken !== refreshToken) {
            return res.status(403).json({
                success: false, 
                message: "Invalid Refresh Token!"
            })
        }   

        // Access token 
        const accessToken = generateAccessToken(user.id);
        return res.status(200).json({
            success: true, 
            message: "Access Token Refreshed Successfully!",
            accessToken
        })  



    } catch(err){
        res.status(500).json({
            success: false, 
            message: "Internal Server Error!", 
        })
    }
}

//logout user

export const logoutUser = async (req: Request, res: Response) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Refresh token is required",
            });
        }

        const user = await User.findOne({
            where: {
                refreshToken,
            },
        });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        user.refreshToken = null;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Logged out successfully",
        });

    } catch (err: any) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error: " + err,
        });
    }
};