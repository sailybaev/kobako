import { MongoClient } from 'mongodb';
import type { Lot, Notice, Order, PhotoSlot } from './data';

// в dev модуль перезагружается при каждой правке, а подключение должно остаться одно
const g = globalThis as { mongo?: MongoClient };
const client = () => (g.mongo ??= new MongoClient(process.env.MONGODB_URL || 'mongodb://localhost:27017/kobako?replicaSet=kobako&directConnection=true', { serverSelectionTimeoutMS: 5000 }));
const db = () => client().db();
export const mongoSession = () => client().startSession();

type Events = { notices?: Notice[] };
type StoredPhoto = { type: string; data: string };
export const orders = () => db().collection<Order & Events & { _id: string; requestKey?: string }>('orders');
export const lots = () => db().collection<Lot & Events & { _id: string; owner?: string; revision?: string; reservedBy?: string; images?: Partial<Record<PhotoSlot, StoredPhoto>> }>('lots');
export const users = () => db().collection<{ _id: string; pass: string; at: number }>('users');
export const sessions = () => db().collection<{ _id: string; email: string; exp: Date }>('sessions');
export const attempts = () => db().collection<{ _id: string; n: number; exp: Date }>('attempts');
export const hidden = () => db().collection<{ _id: string }>('hidden');
