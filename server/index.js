import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const PORT = Number(process.env.PORT || 5000);
const app = createApp();

async function startServer() {
  await connectDB();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n=============================================================`);
    console.log(`  Medical Ecosystem Express Backend running on port ${PORT}`);
    console.log(`  API Health Check: http://localhost:${PORT}/api/health`);
    console.log(`=============================================================\n`);
  });
}

startServer();
