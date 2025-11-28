import { Sequelize } from 'sequelize';
import { config } from 'dotenv';

// Load environment variables
config();

// Use DATABASE_URL if available (Replit), otherwise use individual env vars
const databaseUrl = process.env.DATABASE_URL;

let sequelize;

if (databaseUrl) {
    console.log('Database Configuration: Using DATABASE_URL (PostgreSQL)');
    
    sequelize = new Sequelize(databaseUrl, {
        dialect: 'postgres',
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false
            }
        },
        logging: console.log,
    });

} else {
    console.log('Database Configuration:', {
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        host: process.env.DB_HOST
    });

    sequelize = new Sequelize(
        process.env.DB_NAME,
        process.env.DB_USER,
        process.env.DB_PASS,
        {
            host: process.env.DB_HOST,
            dialect: 'postgres',
            logging: console.log,
            port: process.env.DB_PORT || 5432,
            dialectOptions: {
                ssl: {
                    require: true,
                    rejectUnauthorized: false
                }
            }
        }
    );
}

sequelize.authenticate()
    .then(() => console.log('✅ Database connected successfully (SSL enabled)'))
    .catch(err => console.error('❌ Database connection error:', err));

export default sequelize;
