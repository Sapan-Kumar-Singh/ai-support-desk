import { asyncHandler } from "../utils/AsyncHandler.js";
import {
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
} from "../service/ticket.service.js";
import { sendSuccess } from "../utils/apiResponse.js";

const createTicketController = asyncHandler(async (req, res) => {
    const result = await createTicket(req.body, req.user.id);

    return sendSuccess(res, {
        statusCode: 201,
        message: 'Ticket created successfully',
        data: result
    })
})

const getMyTicketsController = asyncHandler(async (req, res) => {
    const result = await getMyTickets(req.user.id);
    return sendSuccess(res, {
        message: 'Tickets fetched successfully',
        data: result
    });
});


const getTicketDetailController = asyncHandler(async (req, res) => {
    const ticketId = req.params.id;
    const userId = req.user.id;
    const role = req.user.role;
    const result = await getTicketDetail(ticketId, userId, role);

    return sendSuccess(res, {
        message: 'Ticket details fetched successfully',
        data: result
    });
});


const reopenTicketController = asyncHandler(async (req, res) => {
    const ticketId = req.params.id;
    const customerId = req.user.id;

    const result = await reopenTicket(ticketId, customerId);

    return sendSuccess(res, {
        message: 'Ticket reopened successfully',
        data: result
    });
});



const getAllTicketsController = asyncHandler(async (req, res) => {
    const result = await getAllTickets(req.query);

    const { count, rows, currentPage, pageSize } = result;

    return sendSuccess(res, {
        message: 'Tickets fetched successfully',
        data: {
            totalItems: count,
            totalPages: Math.ceil(count / pageSize),
            currentPage,
            pageSize,
            tickets: rows
        }
    });
});

const assignTicketController = asyncHandler(async (req, res) => {
    const result = await assignTicket(req.params.id, req.body.assignedAgentId);

    return sendSuccess(res, {
        message: 'Ticket assigned successfully',
        data: result
    });

})

const ticketPriorityController = asyncHandler(async (req, res) => {
    const result = await changeTicketPriority(req.params.id, req.body.newPriority);
    return sendSuccess(res, {
        message: 'Ticket priority changed successfully',
        data: result
    });
});

const ticketStatusController = asyncHandler(async (req, res) => {
    const result = await changeTicketStatus(req.params.id, req.body.newStatus);
    return sendSuccess(res, {
        message: 'Ticket status changed successfully',
        data: result
    })
})

const getAssignedTicketsController = asyncHandler(async (req, res) => {
    const { count,
        rows,
        currentPage,
        pageSize } = await getAssignedTickets(req.user.id, req.query);
    return sendSuccess(res, {
        message: 'Assigned tickets fetched successfully',
        data: {
            totalItems: count,
            totalPages: Math.ceil(count / pageSize),
            currentPage,
            pageSize,
            tickets: rows
        }
    });
});

const resolvedTicketController = asyncHandler(async (req, res) => {
    const result = await resolveTicket(req.params.id, req.user.id);
    return sendSuccess(res, {
        message: 'Ticket resolved successfully',
        data: result
    })
});

export {
    createTicketController,
    getMyTicketsController,
    getTicketDetailController,
    reopenTicketController,
    getAllTicketsController,
    assignTicketController,
    ticketPriorityController,
    ticketStatusController,
    getAssignedTicketsController,
    resolvedTicketController
}