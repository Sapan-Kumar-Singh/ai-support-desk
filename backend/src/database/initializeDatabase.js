import { connectMongoDB } from "./mongo/connection.js";
import { sequelize, connectPostgresDB } from "./prisma/connection.js";


const initializeDatabase = async () => {
    await connectPostgresDB();
    await connectMongoDB();
    if (process.env.NODE_ENV === "development") {
        await sequelize.sync();
        console.log("Database tables synchronized");
    }
};

export default initializeDatabase;