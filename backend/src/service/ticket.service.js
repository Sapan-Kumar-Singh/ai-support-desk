
import Ticket from "../model/tickets.model.js";
import Category from "../model/category.model.js";
import { generateTicketNumber, allowedTransitions } from "../utils/common.js";
import ApiError from "../utils/ApiError.js";
import User from "../model/user.model.js";
import { ticketAiQueue } from "../queues/ticketQueue.js";

// need to add ai analysis feature in this service
const createTicket = async (payload, customerId) => {

    if (!customerId) {
        throw new ApiError(401, "unauthorized request");
    }
    // 1. Verify category exists and is active
    const validCategory = await Category.findOne({
        where: {
            id: payload.categoryId,
            isActive: true
        }
    });

    if (!validCategory) {
        throw new ApiError(400, "invalid category id or category is inactive");
    }

    // 2. Generate ticket number
    const ticketNumber = await generateTicketNumber();
    // 3. Create ticket
    const ticket = await Ticket.create({
        ...payload,
        ticketNumber,
        customerId,
        assignedAgentId: null,
        status: 'open'
    });
    // 4. AI analysis will be triggered asynchronously later
    try {

        await ticketAiQueue.add(
            "analyze-ticket",
            {
                ticketId: ticket.id,
                ticketNumber: ticket.ticketNumber,
                categoryName: validCategory.name,
            },
            {
                jobId: `ticket-${ticket.id}`,
            }
        )
    } catch (err) {
        throw new ApiError(500, `Failed to queue AI job for ticket ${ticket.id}:`)
    }
    // 5. Return created ticket

    return ticket;
};

const getMyTickets = async (customerId) => {
    if (!customerId) {
        throw new ApiError(401, "Unauthorized request");
    }

    const tickets = await Ticket.findAll({
        where: {
            customerId
        },
        order: [['createdAt', 'DESC']]
    });

    return tickets;
};

const getTicketDetail = async (ticketId, userId, role) => {
    let filter = {
        id: ticketId
    };

    if (role === 'customer') filter.customerId = userId;

    const ticketDetail = await Ticket.findOne({
        where: {
            ...filter
        }
    });

    if (!ticketDetail) {
        throw new ApiError(404, "Ticket not found");
    }

    return ticketDetail;
}


const reopenTicket = async (ticketId, customerId) => {

    const ticket = await Ticket.findOne({
        where: {
            id: ticketId,
            customerId
        }
    });

    if (!ticket) {
        throw new ApiError(404, 'Ticket not found');
    }

    if (ticket.status !== 'resolved') {
        throw new ApiError(400, 'Only resolved tickets can be reopened');
    }

    await ticket.update({
        status: 'open',
        resolvedAt: null
    });

    return ticket;
};

const getAllTickets = async ({ page = 1, limit = 10, status, priority, categoryId, assignedAgentId }) => {

    const offset = (page - 1) * limit;

    const where = {};

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (categoryId) where.categoryId = categoryId;
    if (assignedAgentId) where.assignedAgentId = assignedAgentId;

    const result = await Ticket.findAndCountAll({
        where,
        limit,
        offset,
        order: [['createdAt', 'DESC']]
    });

    return {
        ...result,
        currentPage: page,
        pageSize: limit
    };
};

const assignTicket = async (ticketId, assignedAgentId) => {

    const agent = await User.findOne({
        where: {
            id: assignedAgentId,
            isActive: true
        }
    })
    if (!agent) {
        throw new ApiError(400, 'Invalid or inactive agent');
    }

    const existingTicket = await Ticket.findOne({
        where: {
            id: ticketId
        }
    });

    if (!existingTicket) {
        throw new ApiError(404, "Ticket not found");
    }

    if (existingTicket.assignedAgentId === assignedAgentId) {
        return existingTicket;
    }
    await existingTicket.update({
        assignedAgentId
    });
    return existingTicket;
}

const changeTicketPriority = async (ticketId, newPriority) => {
    const existingTicket = await Ticket.findOne({
        where: {
            id: ticketId
        }
    });

    if (!existingTicket) {
        throw new ApiError(404, 'Ticket not found');
    }
    if (existingTicket.priority === newPriority) {
        return existingTicket;
    }
    await existingTicket.update({
        priority: newPriority
    });

    return existingTicket;

}

const changeTicketStatus = async (ticketId, newStatus) => {
    const existingTicket = await Ticket.findOne({
        where: {
            id: ticketId
        }
    });

    if (!existingTicket) {
        throw new ApiError(404, 'Ticket not found');
    }
    if (existingTicket.status === newStatus) {
        return existingTicket;
    }

    // Check whether the requested transition is allowed
    const allowedStatuses = allowedTransitions[existingTicket.status];

    if (!allowedStatuses.includes(newStatus)) {
        throw new ApiError(
            400,
            `Cannot change ticket status from ${existingTicket.status} to ${newStatus}`
        );
    }
    await existingTicket.update({
        status: newStatus
    })
}


const getAssignedTickets = async (assignedAgentId, { page, limit }) => {
    const offset = (page - 1) * limit;

    const result = await Ticket.findAndCountAll({
        where: {
            assignedAgentId
        },
        limit,
        offset,
        order: [['createdAt', 'DESC']]
    });

    return {
        ...result,
        currentPage: page,
        pageSize: limit
    };
};

const resolveTicket = async (ticketId, agentId) => {
    const ticket = await Ticket.findOne({
        where: {
            id: ticketId,
            assignedAgentId: agentId
        }
    })
    if (!ticket) {
        throw new ApiError(404, 'Ticket not found');
    }
    if (ticket.status === 'resolved') {
        return ticket;
    }
    if (!['in_progress', 'waiting_for_customer'].includes(ticket.status)) {
        throw new ApiError(400, 'Ticket cannot be resolved in its current status');
    }

    await ticket.update({
        status: 'resolved',
        resolvedAt: new Date()
    });

    return ticket;
}
export {
    createTicket,
    getMyTickets,
    getTicketDetail,
    reopenTicket,
    getAllTickets,
    assignTicket,
    changeTicketPriority,
    changeTicketStatus,
    getAssignedTickets,
    resolveTicket
};