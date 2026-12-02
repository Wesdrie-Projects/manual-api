import express, { type Request, type Response } from 'express';
import Transaction from '../database/schema.ts';
import { softDeleteAsync } from '../database/helpers.ts';

const router = express.Router();

// MARK: GET ALL TRANSACTIONS
router.get('/', async (req: Request, res: Response) => {
  try {
    const showDeleted = req.query.showDeleted === 'true';

    const documents = await Transaction.find({ isDeleted: showDeleted }).sort({ date: 'desc' }).lean();
    return res.status(200).json(documents);
  } catch (error: unknown) {
    console.error(error);
    return res.status(500).json({ message: 'Unknown error occurred.' });
  }
});

// MARK: GET TRANSACTION
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== 'string') return res.status(400).json({ message: 'Transaction not found.' });

    const document = await Transaction.findById({ _id: id });
    return res.status(200).json(document);
  } catch (error: unknown) {
    console.error(error);
    return res.status(500).json({ message: 'Unknown error occurred.' });
  }
});

// MARK: CREATE TRANSACTION
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, description, date, source, type, amount } = req.body;
    if (!name || !date || !source || !type || !amount) return res.status(400).json({ message: 'Required field(s) are missing.' });

    const document = await Transaction.create({
      name: name,
      description: description,
      date: date,
      source: source,
      type: type,
      amount: amount,
    });
    if (!document || !document._id) res.status(400).json({ message: 'Failed to create transaction.' });

    return res.status(200).json({ message: 'Transaction created successfully.' });
  } catch (error: unknown) {
    console.error(error);
    return res.status(500).json({ message: 'Unknown error occurred.' });
  }
});

// MARK: UPDATE TRANSACTION
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== 'string') return res.status(400).json({ message: 'Transaction not found.' });

    const { name, description, date, source, type, amount } = req.body;
    if (!name || !date || !source || !type || !amount) return res.status(400).json({ message: 'Required field(s) are missing.' });

    const document = await Transaction.findByIdAndUpdate(
      { _id: id },
      {
        name: name,
        description: description,
        date: date,
        source: source,
        type: type,
        amount: amount,
      },
      {
        returnDocument: 'after',
        runValidators: true,
      },
    );
    if (!document || !document._id) return res.status(400).json({ message: 'Failed to update transaction.' });

    return res.status(200).json({ message: 'Transaction updated successfully.' });
  } catch (error: unknown) {
    console.error(error);
    return res.status(500).json({ message: 'Unknown error occurred.' });
  }
});

// MARK: DELETE TRANSACTION
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== 'string') return res.status(400).json({ message: 'Transaction not found.' });

    const document = await softDeleteAsync(Transaction, id);

    return res.status(200).json({ message: 'Transaction deleted successfully.' });
  } catch (error: unknown) {
    console.error(error);
    return res.status(500).json({ message: 'Unknown error occurred.' });
  }
});

export default router;
