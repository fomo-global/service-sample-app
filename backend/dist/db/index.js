"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
exports.connectToDatabase = connectToDatabase;
exports.syncDatabase = syncDatabase;
const sequelize_1 = require("sequelize");
//Устанавливает соединение с БД
//Хранит все модели
//Даёт API для работы с БД
exports.sequelize = new sequelize_1.Sequelize({
    dialect: 'postgres', // говорим, что БД = Postgres
    host: 'db', // ВАЖНО: имя сервиса в docker-compose, не localhost
    port: 5432, // порт
    database: 'db_progect_1', // имя базы данных
    username: 'user_progect_1', // пользователь
    password: 'user_password_1', // пароль
    logging: false, // отключаем спам SQL в консоль
});
// 1. Функция: подключение к базе (authenticate)
async function connectToDatabase() {
    console.log('🔌 [DB] Trying to authenticate...');
    try {
        await exports.sequelize.authenticate();
        console.log('✅ [DB] Authentication successful');
    }
    catch (err) {
        console.error('❌ [DB] Authentication error:', err.message);
        throw new Error('DB_AUTH_ERROR: ' + err.message);
    }
}
// 2. Функция: синхронизация моделей (sync)
async function syncDatabase() {
    console.log('🗄️ [DB] Syncing models...');
    try {
        await exports.sequelize.sync();
        console.log('✅ [DB] Models synchronized');
    }
    catch (err) {
        console.error('❌ [DB] Sync error:', err.message);
        throw new Error('DB_SYNC_ERROR: ' + err.message);
    }
}
