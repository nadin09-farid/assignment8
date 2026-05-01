import { MongoClient } from 'mongodb';
import { DB_LOCAL } from '../../config/config.service.js';

let db;

export async function testDBConnection() {
    try {
        const client = new MongoClient(DB_LOCAL);
        await client.connect();
        db = client.db('assign8');
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error.message);
        process.exit(1);
    }
};

export const getDB = () => db;
