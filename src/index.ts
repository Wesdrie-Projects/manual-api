import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors';

// MARK: Custom Imports
import transactions from './features/transactions.ts';
import routeLogger from './middleware/logger.ts';
import { connectDbAsync } from './database/helpers.ts';

const app: Express = express();

app.use(cors());
app.use(express.json({ limit: '10kb' }));

// MARK: Middleware
app.use(routeLogger);

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

// MARK: Endpoints
app.use('/transactions', transactions);

async function startServerAsync() {
  try {
    await connectDbAsync();

    console.info(`[${new Date().toUTCString()}][SERVER] Starting Server.`);

    const PORT = Number(process.env.PORT);
    if (typeof PORT !== 'number' || Number.isNaN(PORT) || PORT <= 0) throw new Error('Could not determine port.');

    app.listen(PORT, '0.0.0.0', () => {
      console.info(`[${new Date().toUTCString()}][SERVER] Server is Running: ${PORT}`);
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : typeof error === 'string' ? error : 'Unknown Error';
    console.error(`[${new Date().toUTCString()}][SERVER] ${message}`);
    process.exit(1);
  }
}

startServerAsync();
