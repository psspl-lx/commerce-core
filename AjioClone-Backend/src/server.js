require('dotenv').config();
const app = require('./app');
const db = require('./config/db');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await db.query('SELECT 1');
    logger.info('PostgreSQL database connected successfully');

    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
    });
  } catch (error) {
    logger.error('Failed to start the server', { message: error.message, stack: error.stack });
    process.exit(1);
  }
};

startServer();
