import Joi from 'joi';

const createTicketSchema = Joi.object({
    categoryId: Joi.string()
        .guid({ version: ['uuidv4'] })
        .required(),

    title: Joi.string()
        .trim()
        .min(2)
        .max(150)
        .required(),

    description: Joi.string()
        .trim()
        .min(10)
        .max(5000)
        .required(),

    priority: Joi.string()
        .valid('low', 'medium', 'high', 'urgent')
        .default('low')
        .required()
}).required().messages({
    'any.required': 'Request body is required',
    'object.base': 'Request body must be a valid JSON object',
});


const getAllTicketsQuerySchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),

    status: Joi.string().valid(
        'open',
        'in_progress',
        'waiting_for_customer',
        'resolved',
        'closed'
    ),

    priority: Joi.string().valid(
        'low',
        'medium',
        'high',
        'urgent'
    ),

    categoryId: Joi.string().guid({ version: ['uuidv4'] }),

    assignedAgentId: Joi.string().guid({ version: ['uuidv4'] })
});

const ticketPrioritySchema = Joi.object({
    newPriority: Joi.string()
        .valid('low', 'medium', 'high', 'urgent')
        .required()
}).required().messages({
    'any.required': 'Request body is required',
    'object.base': 'Request body must be a valid JSON object',
});

const ticketStatusSchema = Joi.object({
    newStatus: Joi.string()
        .valid('open', 'in_progress', 'waiting_for_customer', 'resolved', 'closed')
        .required()
}).required().messages({
    'any.required': 'Request body is required',
    'object.base': 'Request body must be a valid JSON object',
});

const assignedSchema = Joi.object({
    assignedAgentId: Joi.string().guid({ version: ['uuidv4'] })
        .required()
})
export { createTicketSchema, getAllTicketsQuerySchema, ticketPrioritySchema, ticketStatusSchema, assignedSchema };
