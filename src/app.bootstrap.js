import express from 'express';
import {SERVER_PORT} from '../config/config.service.js';
import { testDBConnection } from './DB/connection.js';
import { bookRouter } from './Modules/Book/book.controller.js';

async function bootstrap (){
    const app = express();
    const port = SERVER_PORT;

    app.use(express.json());
    await testDBConnection(); 
    app.use('/' , bookRouter);

    app.listen(port , () => {
        console.log(`Server is running on port ${port}`);
    })
};

export default bootstrap;


