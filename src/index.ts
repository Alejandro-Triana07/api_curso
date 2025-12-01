import express from 'express';
import cors from 'cors';
import coursesRouter from './routes/courses';
import { errorHandler } from './middleware/errorHandler';
const app = express();

app.use(cors());
app.use(express.json());

app.use('/courses', coursesRouter);

app.get('/', (req, res) => res.send({ status: 'ok', message: 'API Cursos funcionando' }));

app.use(errorHandler);

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT} · puerto ${PORT}`);
});
