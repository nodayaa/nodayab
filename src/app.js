import express from 'express';
import cors from 'cors';
import { router } from './route/ropa.js';

const app = express();
app.use(cors());
app.use(express.json());

// CRUD
app.use('/', router);

// Arrancar la aplicacion
app.listen(8080, () => {
    console.log('Iniciando el backend en el puerto 8080');
});
