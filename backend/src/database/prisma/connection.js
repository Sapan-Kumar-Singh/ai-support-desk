import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(
    process.env.PGDATABASE,
    process.env.PGUSER,
    process.env.PGPASSWORD,
    {
        host: process.env.PGHOST,
        port: process.env.PGPORT,
        dialect: "postgres",
        logging: false,
        pool: {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000,
        },
    }

)

const connectPostgresDB = async () => {
    await sequelize.authenticate();
    await sequelize.query(`
        CREATE SEQUENCE IF NOT EXISTS public.ticket_number_seq
        START WITH 1
        INCREMENT BY 1
        NO CYCLE;
    `);
    console.log(`PostgreSQL connected successfully port:${process.env.PGPORT}`);
}

export {
    sequelize,
    connectPostgresDB
}