import express from 'express';
import authenticate from '../middleware/authenticate.js';
import validate from '../middleware/validate.js';
import {
    createTicketSchema,
    getAllTicketsQuerySchema,
    ticketPrioritySchema,
    ticketStatusSchema,
    assignedSchema
} from '../validators/ticket.validator.js';
import authorize from '../middleware/authorize.js';
import {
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
} from '../controller/ticket.controller.js';
import { idParamSchema, paginationSchema } from '../validators/common.validator.js';


const router = express.Router();

router.use(authenticate)
router.post('/', validate(createTicketSchema), authorize('customer'), createTicketController);
router.get('/my', authorize('customer'), getMyTicketsController);
router.get('/:id', validate(idParamSchema, 'params'), authorize('customer', 'admin', 'agent'), getTicketDetailController);
router.patch('/:id/reopen', validate(idParamSchema, 'params'), authorize('customer'), reopenTicketController);
router.get('/', validate(getAllTicketsQuerySchema, 'query'), authorize('admin'), getAllTicketsController);
router.patch('/:id/assign', validate(idParamSchema, 'params'), validate(assignedSchema), authorize('admin'), assignTicketController);
router.patch('/:id/priority', validate(idParamSchema, 'params'), validate(ticketPrioritySchema), authorize('admin'), ticketPriorityController);
router.patch('/:id/status', validate(idParamSchema, 'params'), validate(ticketStatusSchema), authorize('admin', 'agent'), ticketStatusController);
router.get('/assigned', validate(paginationSchema, 'query'), authorize('agent'), getAssignedTicketsController);
router.patch('/:id/resolve', validate(idParamSchema, 'params'), authorize('agent'), resolvedTicketController);

export default router;