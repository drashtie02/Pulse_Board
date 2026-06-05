import {Sequelize} from "sequelize";
import dotenv from "dotenv";

dotenv.config({ path: "Backend/.env" });

// console.log({
//   DB_NAME: process.env.DB_NAME,
//   DB_USER: process.env.DB_USER,
//   DB_PASSWORD: process.env.DB_PASSWORD,
// });

 const sequelize = new Sequelize(
process.env.DB_NAME as string, 
process.env.DB_USER as string, 
process.env.DB_PASSWORD as string,
{
    host: process.env.DB_HOST as string, 
    dialect: "postgres", 
    port: Number(process.env.DB_PORT), 
    logging: console.log
});

async function testConnection() {
    try{
        await sequelize.authenticate(); // test database connection 
        console.log("Database connected Successfully!");

        await sequelize.query("CREATE DATABASE  pulse_board");
        console.log("Database Created Successfully!")

    } catch(err: any) {
        if(err.message.includes("already exist")){
            console.log("Database Already Exist!");
        } else {
            console.log("Error: " + err);
        }

    } finally {
        await sequelize.close();
    }
}

testConnection();


export {testConnection, sequelize} 
