const mapSentiment = (sentiment) => {
    const sentimentMap = {
        calm: "positive",
        neutral: "neutral",
        frustrated: "negative",
        angry: "negative",
        confused: "negative"
    };

    return sentimentMap[sentiment] ?? "neutral";
};

const mapTicketAnalysis = (analysis, ticket, version, model) => {

    return {
        ticketId: String(ticket.id),

        analysisVersion: version,

        summary: analysis.summary,

        classification: {
            suggestedCategory: analysis.classification.suggestedCategoryId,
            suggestedPriority: analysis.classification.urgency,
            urgencyReason: analysis.classification.urgencyReason,
            sentiment: mapSentiment(
                analysis.classification.sentiment
            ),
            confidence: null
        },

        issueDetails: {
            issueType: null,
            customerIntent: analysis.summary,
            keyInformation: [],
            missingInformation: analysis.missingInfo.map(
                item => item.question
            )
        },

        agentChecklist: analysis.agentChecklist.map(item => ({
            step: item.step,
            purpose: item.purpose,
            status: "pending"
        })),

        recommendations: analysis.recommendations.map(item => ({
            action: item.action,
            description: item.reason,
            reason: item.reason,
            confidence: null,
            status: "pending"
        })),

        replyDrafts: analysis.replyDrafts.map(item => ({
            purpose: item.purpose,
            tone: item.tone,
            content: item.content,
            status: "pending"
        })),

        suggestedReply: {
            content: analysis.replyDrafts[0]?.content ?? null,
            status: "pending"
        },

        processing: {
            status: "completed",
            provider: "Google",
            model: model,
            processedAt: new Date(),
            error: null
        },

        sourceUpdatedAt: ticket.updatedAt
    };
};

export default mapTicketAnalysis;