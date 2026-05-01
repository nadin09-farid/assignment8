import * as bookService from './book.service.js';
import express from 'express';


export const bookRouter = express.Router();

// Collectionss
bookRouter.post('/collection/books' ,async (req, res) => {
    try {
        const result = await bookService.createBooksCollection();
        res.status(201).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.post('/collection/authors' , async (req, res) => {
    try {
        const result = await bookService.createAuthorsCollection(req.body);
        res.status(201).json({msg : 'author added'} ,result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.post('/collection/logs/capped' , async (req, res) => {
    try {
        const result = await bookService.createLogsCollection();
        res.status(201).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.post('/collection/books/index' , async (req, res) => {
    try {
        const result = await bookService.createBooksIndex();
        res.status(201).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});


// Books

bookRouter.post('/books', async (req, res) => {
    try {
        const result = await bookService.insertOneBook(req.body);
        res.status(201).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.post('/books/batch' , async (req, res) => {
    try {
        const result = await bookService.insertManyBooks(req.body);
        res.status(201).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.post('/logs' , async (req, res) => {
    try {
        const result = await bookService.insertLog(req.body);
        res.status(201).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});


bookRouter.patch('/books/:title' , async (req, res) => {
    try {
        const result = await bookService.updateBookYear(req.params.title, req.body.year ?? 2022);
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.get('/books/title' , async (req, res) => {
    try {
        const result = await bookService.findBookByTitle(req.query.title);
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.get('/books/year' ,  async (req, res) => {
    try {
        const result = await bookService.findBooksByYearRange(req.query.from, req.query.to);
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.get('/books/genre', async (req, res) => {
    try {
        const result = await bookService.findBooksByGenre(req.query.genre);
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.get('/books/skip-limit' ,async (req, res) => {
    try {
        const result = await bookService.findBooksSkipLimit();
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
} );

bookRouter.get('/books/year-integer' ,async (req, res) => {
    try {
        const result = await bookService.findBooksYearInteger();
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
} );

bookRouter.get('/books/exclude-genres' , async (req, res) => {
    try {
        const result = await bookService.findBooksExcludeGenres();
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.delete('/books/before-year' ,async (req, res) => {
    try {
        const result = await bookService.deleteBooksBefore(req.query.year);
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
} );


bookRouter.get('/books/aggregate1', async (req, res) => {
    try {
        const result = await bookService.aggregateBooks1();
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.get('/books/aggregate2', async (req, res) => {
    try {
        const result = await bookService.aggregateBooks2();
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.get('/books/aggregate3' , async (req, res) => {
    try {
        const result = await bookService.aggregateBooks3();
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

bookRouter.get('/books/aggregate4', async (req, res) => {
    try {
        const result = await bookService.aggregateBooks4();
        res.status(200).json(result);
    } catch (error) {
    console.error(error); 
    res.status(500).json({
        message: error.message,
        stack: error.stack 
    });
}
});

