import { sequelize } from "../database/prisma/connection.js";

export const generateTicketNumber = async () => {
    const [result] = await sequelize.query(
        "SELECT nextval('ticket_number_seq') AS number"
    );

    return `TKT-${result[0].number}`;
};

export const sanitizeUser = (user) => {
    const userData = user.toJSON();

    delete userData.password;
    delete userData.refreshToken;

    return userData;
};

export const allowedTransitions = {
    open: ['in_progress'],
    in_progress: ['waiting_for_customer', 'resolved'],
    waiting_for_customer: ['in_progress', 'resolved'],
    resolved: [],
    closed: []
};