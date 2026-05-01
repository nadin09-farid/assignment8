
import { getDB } from '../connection.js';

export const getBooksCollection = () => getDB().collection('books');
export const getLogsCollection = () => getDB().collection('logs');
export const getAuthorsCollection = () => getDB().collection('authors');

