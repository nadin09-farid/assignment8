import { getBooksCollection, getLogsCollection  , getAuthorsCollection} from '../../DB/Models/book.model.js';

import { getDB } from '../../DB/connection.js';

// 1. Create explicit collection "books" with validation
export const createBooksCollection = async () => {
  const db = getDB();

  await db.createCollection('books', {
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['title'],
        properties: {
          title: {
            bsonType: 'string',
            minLength: 1,
          },
        },
      },
    },
  });

  return { ok: 1 };
};

// 2. Create implicit collection "authors" by inserting
export const createAuthorsCollection = async (data) => {
  const result = await getAuthorsCollection().insertOne(data);
  return { acknowledged: true};
};
// , insertedId: result.insertedId 

// 3. Create capped collection "logs"
export const createLogsCollection = async () => {
  const db = getDB();

  await db.createCollection('logs', {
    capped: true,
    size: 1048576
  });

  return { ok: 1 };
};

// 4. Create index on books.title
export const createBooksIndex = async () => {
  const result = await getBooksCollection().createIndex({ title: 1 });
  return result;
};

// 5. Insert one book
export const insertOneBook = async (data) => {
  const result = await getBooksCollection().insertOne(data);
  return { acknowledged: result.acknowledged, insertedId: result.insertedId };
};

// 6. Insert multiple books
export const insertManyBooks = async (data) => {
  const result = await getBooksCollection().insertMany(data);
  return { acknowledged: result.acknowledged, insertedIds: result.insertedIds };
};

// 7. Insert a log
import { ObjectId } from 'mongodb';

export const insertLog = async (data) => {
  const log = {
    ...data,
    book_id: new ObjectId(data.book_id) // 🔥 FIX HERE
  };

  const result = await getLogsCollection().insertOne(log);

  return {
    acknowledged: result.acknowledged,
    insertedId: result.insertedId
  };
};

// 8. Update book by title
export const updateBookYear = async (title, year) => {
  const result = await getBooksCollection().updateOne(
    { title },
    { $set: { year: Number(year) } }
  );
  return {
    acknowledged: result.acknowledged,
    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount,
  };
};

// 9. Find book by title
export const findBookByTitle = async (title) => {
  return await getBooksCollection().findOne({ title });
};

// 10. Find books by year range
export const findBooksByYearRange = async (from, to) => {
  return await getBooksCollection()
    .find({ year: { $gte: Number(from), $lte: Number(to) } })
    .toArray();
};

// 11. Find books by genre
export const findBooksByGenre = async (genre) => {
  return await getBooksCollection().find({ genres: genre }).toArray();
};

// 12. Skip 2, limit 3, sort by year descending
export const findBooksSkipLimit = async () => {
  return await getBooksCollection()
    .find()
    .sort({ year: -1 })
    .skip(2)
    .limit(3)
    .toArray();
};

// 13. Find books where year is integer
export const findBooksYearInteger = async () => {
  return await getBooksCollection()
    .find({ year: { $type: 'int' } })
    .toArray();
};

// 14. Exclude Horror and Science Fiction
export const findBooksExcludeGenres = async () => {
  return await getBooksCollection()
    .find({ genres: { $nin: ['Horror', 'Science Fiction'] } })
    .toArray();
};

// 15. Delete books before a year
export const deleteBooksBefore = async (year) => {
  const result = await getBooksCollection().deleteMany({ year: { $lt: Number(year) } });
  return { acknowledged: result.acknowledged, deletedCount: result.deletedCount };
};

// 16. Aggregate: filter after 2000, sort descending
export const aggregateBooks1 = async () => {
  return await getBooksCollection()
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } },
    ])
    .toArray();
};

// 17. Aggregate: after 2000, project title/author/year
export const aggregateBooks2 = async () => {
  return await getBooksCollection()
    .aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $project: { _id: 0, title: 1, author: 1, year: 1 } },
    ])
    .toArray();
};

// 18. Aggregate: unwind genres
export const aggregateBooks3 = async () => {
  return await getBooksCollection()
    .aggregate([
      { $unwind: '$genres' },
      { $project: { _id: 0, title: 1, genres: 1 } },
    ])
    .toArray();
};

// 19. Aggregate: join logs with books
export const aggregateBooks4 = async () => {
  return await getLogsCollection()
    .aggregate([
      {
        $lookup: {
          from: 'books',
          localField: 'book_id',
          foreignField: '_id',
          as: 'book_details',
        },
      },
      {
        $project: {
          _id: 0,
          action: 1,
          'book_details.title': 1,
          'book_details.author': 1,
          'book_details.year': 1,
        },
      },
    ])
    .toArray();
};