import { DataTypes, Sequelize } from "sequelize"
import dotenv from "dotenv"

dotenv.config()

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    logging: false
})

export const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    firstname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    lastname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "user"
    }
}, {
    tableName: "users",
    timestamps: true,
    createdAt: "createAt",
    updatedAt: "updateAt"
})

export const Blog = sequelize.define("Blog", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    blogTitle: {
        type: DataTypes.STRING,
        allowNull: false
    },
    blog: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: "blogs",
    timestamps: true,
    createdAt: "createAt",
    updatedAt: "updateAt"
})

User.hasMany(Blog, {
    foreignKey: "userId",
    onDelete: "CASCADE"
})
Blog.belongsTo(User, {
    foreignKey: "userId"
})

export async function initDB() {
    await sequelize.authenticate()
    await sequelize.sync()

    console.log("DB connected and tables are synched")
}

export async function closeDB() {
    await sequelize.close()
}
