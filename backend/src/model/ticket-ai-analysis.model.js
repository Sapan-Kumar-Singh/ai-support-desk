import mongoose from 'mongoose';
const { Schema } = mongoose;

// 1. AI classification
const classificationSchema = new Schema({
    suggestedCategory: {
        type: String,
        default: null
    },
    suggestedPriority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: null
    },
    sentiment: {
        type: String,
        enum: ['positive', 'neutral', 'negative'],
        default: 'neutral'
    },
    confidence: {
        type: Number,
        min: 0,
        max: 1,
        default: null
    }
}, { _id: false });

// 2. Issue details
const issueDetailsSchema = new Schema({
    issueType: {
        type: String,
        default: null
    },
    customerIntent: {
        type: String,
        default: null
    },
    keyInformation: [{
        type: String
    }],
    missingInformation: [{
        type: String
    }]
}, { _id: false });

// 3. AI recommendations
const recommendationSchema = new Schema({
    action: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        default: null
    },
    confidence: {
        type: Number,
        min: 0,
        max: 1,
        default: null
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default: 'pending'
    }
}, { _id: false });

// 4. Suggested reply
const suggestedReplySchema = new Schema({
    content: {
        type: String,
        default: null
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'sent'],
        default: 'pending'
    }
}, { _id: false });

// 5. AI processing information
const processingSchema = new Schema({
    status: {
        type: String,
        enum: ['queued', 'processing', 'completed', 'failed'],
        default: 'queued'
    },
    provider: {
        type: String,
        default: null
    },
    model: {
        type: String,
        default: null
    },
    processedAt: {
        type: Date,
        default: null
    },
    error: {
        type: String,
        default: null
    }
}, { _id: false });

// 6. Main AI analysis schema
const ticketAIAnalysisSchema = new Schema({
    ticketId: {
        type: String,
        required: true,
        index: true
    },

    analysisVersion: {
        type: Number,
        required: true,
        min: 1
    },

    summary: {
        type: String,
        default: null
    },

    classification: {
        type: classificationSchema,
        default: () => ({})
    },

    issueDetails: {
        type: issueDetailsSchema,
        default: () => ({})
    },

    recommendations: {
        type: [recommendationSchema],
        default: []
    },

    suggestedReply: {
        type: suggestedReplySchema,
        default: () => ({})
    },

    processing: {
        type: processingSchema,
        default: () => ({})
    },

    sourceUpdatedAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true,
    collection: 'ticket_ai_analyses'
});

// Each analysis version must be unique for a ticket.
ticketAIAnalysisSchema.index(
    { ticketId: 1, analysisVersion: 1 },
    { unique: true }
);

const TicketAIAnalysis = mongoose.model(
    'ticket_ai_analysis',
    ticketAIAnalysisSchema
);

export default TicketAIAnalysis;



