import mongoose from 'mongoose';
const { Schema, model } = mongoose;

const transaction = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false,
      default: null,
    },
    date: {
      type: Date,
      required: true,
    },
    source: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['INCOME', 'EXPENSE'],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const Transaction = model('Transaction', transaction);
export default Transaction;
