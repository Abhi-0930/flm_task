import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import companyRoutes from './routes/companyRoutes.js';
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/companies', companyRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;


