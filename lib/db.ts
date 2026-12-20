import { MongoClient } from 'mongodb';
import type { Lot, Order } from './data';

// в dev модуль перезагружается при каждой правке, а подключение должно остаться одно
const g = globalThis as { mongo?: MongoClient };
const db = () => (g.mongo ??= new MongoClient(process.env.MONGODB_URL || 'mongodb://localhost:27017/kobako', { serverSelectionTimeoutMS: 5000 })).db();

export const orders = () => db().collection<Order & { _id: string }>('orders');
export const lots = () => db().collection<Lot & { _id: string }>('lots');
export const users = () => db().collection<{ _id: string; pass: string; at: number }>('users');
export const sessions = () => db().collection<{ _id: string; email: string; exp: Date }>('sessions');
export const attempts = () => db().collection<{ _id: string; n: number; exp: Date }>('attempts');
export const hidden = () => db().collection<{ _id: string }>('hidden');
