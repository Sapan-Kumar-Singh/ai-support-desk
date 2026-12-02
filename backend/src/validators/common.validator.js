
import Joi from 'joi';

const objectId = Joi.string()
    .guid({ version: ['uuidv4'] })
    .messages({
        'string.guid': '{{#label}} must be a valid UUID v4'
    });
const idParamSchema = Joi.object({
    id: objectId.required()
})

const paginationSchema = Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10)
});
export { idParamSchema, paginationSchema }