import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    try { 
        const authHeader = req.headers.authorization;

        if(!authHeader) {
            return res.status(404).json({
                success: false,
                message: "Access token required!"
            })
        }

        const token = authHeader.split(" ")[1];

        if(!token){
            return res.status(401).json({
                success: false, 
                message: "Invald token format!"
            })
        }

        const decode = jwt.verify(token, process.env.JWT_ACCESS_SECRET as string);
        (req as any).user = decode;
        next();

    } catch(err: any){ 
        return res.status(401).json({
            success: false, 
            message: 'Invalid or Expired Token!'
        })
    }
}