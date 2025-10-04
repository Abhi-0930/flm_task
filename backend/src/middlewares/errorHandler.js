export default function errorHandler(err, _req, res, _next) {
  const status = 500;
  const message = err instanceof Error ? err.message : 'Internal Server Error';
  res.status(status).json({ message });
}


