"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const index_1 = require("./db/index");
const PORT = Number(process.env.PORT || 3000);
//. Функция: запуск HTTP-сервера
function startHttpServer() {
    return new Promise((resolve, reject) => {
        const server = app_1.app.listen(PORT, '0.0.0.0', (err) => {
            if (err) {
                return reject(new Error('SERVER_START_ERROR: ' + err.message));
            }
            console.log(`🚀 [SERVER] Listening on port ${PORT}`);
            resolve(server);
        });
    });
}
//. Главная функция: поэтапный запуск
async function startServer() {
    try {
        await (0, index_1.connectToDatabase)();
        await (0, index_1.syncDatabase)();
        await startHttpServer();
    }
    catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('💥 Application failed during startup:', message);
        if (message.startsWith('DB_AUTH_ERROR')) {
            console.error('ℹ️ DB authentication failed');
        }
        if (message.startsWith('DB_SYNC_ERROR')) {
            console.error('ℹ️ DB sync failed');
        }
        if (message.startsWith('SERVER_START_ERROR')) {
            console.error('ℹ️ HTTP server failed to start');
        }
        process.exit(1);
    }
}
startServer();
