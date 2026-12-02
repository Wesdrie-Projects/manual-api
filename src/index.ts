import express, { type Express, type Request, type Response } from 'express';
import mongoose from 'mongoose';

// MARK: Route Imports
import transactions from './features/transactions.ts';

const app: Express = express();
const port = 3000;

mongoose.connect('mongodb://localhost:27017/?directConnection=true');

app.use('/transactions', transactions);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
