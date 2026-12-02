import 'dotenv/config';
import http from 'http';
import app from './app.js';
import dns from 'dns';
import initializeDatabase from './database/initializeDatabase.js';
dns.setServers(["1.1.1.1", "8.8.8.8"]);
const REQUIRED_ENV = ["JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET", "PGUSER", "PGPASSWORD", "PGHOST", "PGPORT", "PGDATABASE", 'REDIS_URL', 'GEMINI_API_KEY', 'MONGO_URI'];
const missing = REQUIRED_ENV.filter((key) => !process.env[key]);
if (missing.length) {
    console.error(`Missing required environment variables: ${missing.join(', ')}`);
    process.exit(1);
}

const PORT = process.env.PORT || 3000;

const start = async () => {
    await initializeDatabase();

    const server = http.createServer(app);

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log("AI background worker runs separately.");
        console.log("To start the worker, open another terminal and run: npm run worker");
    });
};

start().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
});