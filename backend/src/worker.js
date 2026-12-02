
import "dotenv/config";
import { startTicketAiWorker } from "./worker/ticket-ai.worker.js";
import initializeDatabase from "./database/initializeDatabase.js";
import dns from 'dns'
dns.setServers(["1.1.1.1", "8.8.8.8"]);
const REQUIRED_ENV = ["JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET", "PGUSER", "PGPASSWORD", "PGHOST", "PGPORT", "PGDATABASE", 'REDIS_URL', 'GEMINI_API_KEY', 'MONGO_URI'];

const missing = REQUIRED_ENV.filter((key) => !process.env[key]);
if (missing.length) {
    console.error(`Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
}

const startWorker = async () => {
    try {
        // Establish database connections
        await initializeDatabase();

        // Start BullMQ worker
        const worker = startTicketAiWorker();

        console.log("Ticket AI worker started successfully");

        // Graceful shutdown
        const shutdown = async (signal) => {
            console.log(`${signal} received. Shutting down worker...`);

            await worker.close();

            process.exit(0);
        };

        process.on("SIGTERM", () => shutdown("SIGTERM"));
        process.on("SIGINT", () => shutdown("SIGINT"));

    } catch (error) {
        console.error("Worker startup failed:", error);
        process.exit(1);
    }
};

startWorker();
