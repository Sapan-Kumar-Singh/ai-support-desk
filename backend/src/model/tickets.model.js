import { sequelize } from "../database/prisma/connection.js";
import { DataTypes } from "sequelize";

const Ticket = sequelize.define('Tickets', {
    id: {
        type: DataTypes.UUID,
        allowNull: false,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    ticketNumber: {
        type: DataTypes.STRING(30),
        allowNull: false,
        unique: true
    },
    customerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    assignedAgentId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: "users",
            key: 'id'
        }
    },
    categoryId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: "categories",
            key: 'id'
        }
    },
    title: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    priority: {
        type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
        defaultValue: 'low',
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM(
            'open',
            'in_progress',
            'waiting_for_customer',
            'resolved',
            'closed'
        ),
        allowNull: false,
        defaultValue: 'open'
    },
    aiStatus: {
        type: DataTypes.ENUM(
            "queued",
            "processing",
            "completed",
            "failed"
        ),
        allowNull: false,
        defaultValue: "queued"
    },
    resolvedAt: {
        type: DataTypes.DATE,
        allowNull: true
    },
    closedAt: {
        type: DataTypes.DATE,
        allowNull: true,
    }
}, {
    timestamps: true,
    tableName: 'tickets',
    indexes: [
        { fields: ['customerId'] },
        { fields: ['assignedAgentId'] },
        { fields: ['categoryId'] },
        { fields: ['status'] }
    ]

});


export default Ticket;