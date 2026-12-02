import mongoose, { Model, Types, type HydratedDocument } from 'mongoose';

export interface SoftDeletable {
  isDeleted?: boolean;
}

export const softDeleteAsync = async <T extends SoftDeletable>(model: Model<T>, id: string | Types.ObjectId): Promise<HydratedDocument<T> | null> => {
  if (!Types.ObjectId.isValid(id)) return null;
  const objectId = typeof id === 'string' ? new Types.ObjectId(id) : id;

  return model.findOneAndUpdate({ _id: id, isDeleted: { $ne: true } }, { $set: { isDeleted: true } }, { returnDocument: 'after' });
};

export const connectDbAsync = async (): Promise<void> => {
  try {
    console.info(`[${new Date().toUTCString()}][DATABASE] Connecting to Database.`);
    const connectionString = process.env.DB_STRING ?? null;
    if (!connectionString) throw new Error('Could not determine connection string.');

    console.info(`[${new Date().toUTCString()}][DATABASE] Connected to Databse.`);
    await mongoose.connect(connectionString);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : typeof error === 'string' ? error : 'Unknown Error';
    console.error(`[${new Date().toUTCString()}][DATABASE] ${message}`);
    process.exit(1);
  }
};
