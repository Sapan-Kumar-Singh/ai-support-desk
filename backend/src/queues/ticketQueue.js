import { Queue } from 'bullmq';
import IORedis from 'ioredis';

export const redisConnection = new IORedis(process.env.REDIS_URL || "redis://127.0.0.1:6379", {
    maxRetriesPerRequest: null, // required by BullMQ for Worker connections
})

export const TICKET_AI_QUEUE = "ticket-ai-analysis";

export const ticketAiQueue = new Queue(TICKET_AI_QUEUE, {
    connection: redisConnection,
    defaultJobOptions: {
        attempts: 3,
        backoff: {
            type: "exponential",
            delay: 2000, // 2s, 4s, 8s
        },
        removeOnComplete: { count: 500 },
        removeOnFail: { count: 1000 },
    },
})
