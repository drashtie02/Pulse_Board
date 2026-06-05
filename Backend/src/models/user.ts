import { Model, CreationOptional, DataTypes } from "sequelize";
import { sequelize } from "../database";

type UserRole = "user" | "admin";

export class User extends Model {
    declare id: CreationOptional<string>;
    declare name: string;
    declare email: string;
    declare password: string;
    declare role: CreationOptional<UserRole>;
    declare refreshToken: CreationOptional<string | null>;
}

User.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },

        name :{
            type: DataTypes.STRING,
            allowNull: false,
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },

        role: {
            type: DataTypes.ENUM("user", "admin"),
            defaultValue: "user",
        },

        refreshToken: {
            type: DataTypes.STRING,
            allowNull: true,
            field: "refresh_token",
        },
    },
    {
        sequelize,
        tableName: "Users",
        timestamps: true, 
        createdAt: "created_at",
        updatedAt: "updated_at",
    }
);