import express, { type Request, type Response } from 'express';
import Transaction from '../database/schema.ts';

const router = express.Router();

// MARK: GET ALL TRANSACTIONS
router.get('/', async (req: Request, res: Response) => {
  try {
    const docs = await Transaction.find().sort({ date: 'desc' }).lean();
    return res.status(200).json(docs);
  } catch (error: unknown) {
    console.error(error);
    return res.status(500).json({ message: 'Unknown error occurred.' });
  }
});

// MARK: GET TRANSACTION
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') res.status(400).send('Transaction not found.');

    const doc = await Transaction.findById(id);
    return res.status(200).json(doc);
  } catch (error: unknown) {
    console.error(error);
    return res.status(500).json({ message: 'Unknown error occurred.' });
  }
});

// MARK: CREATE TRANSACTION

// MARK: UPDATE TRANSACTION

// MARK: DELETE TRANSACTION

export default router;
