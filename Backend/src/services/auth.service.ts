import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'; 

//pasword hash authentication
// export const hashPassword = async (password: string) => {
//     const salt = await bcrypt.genSalt(10);
//     return await bcrypt.hash(password, salt);
// }

export const hashPassword = async (password:string) => {
    return await bcrypt.hash(password, 10);
}

// compare password 
export const comparePassword = async (password: string, hashedPassword: string) => {
        return await bcrypt.compare(password, hashedPassword);
};

// access token 
export const generateAccessToken = (userId: string) => {
    return jwt.sign(
        {id: userId}, 
        process.env.JWT_SECRET as string, 
        {expiresIn: "1"}
    )
}  

// Refresh token 
export const generateRefreshToken = (userId: string) => {
    return jwt.sign(
        {id: userId}, 
        process.env.JWT_REFRESH_SECRET as string, 
        {expiresIn: "7d"}
    )
}   