const request = require('supertest');
const app = require('./app');

test('GET /api/health returns ok', async () => {
  const res = await request(app).get('/api/health');
  expect(res.statusCode).toBe(201);
  expect(res.body).toEqual({ status: 'ok' });
});

test('POST /books rejects a missing author', async () => {
  const res = await request(app).post('/books').send({ title: 'Dune' });
  expect(res.statusCode).toBe(400);
});

test('GET /books rejects an invalid id', async () => {
  const res = await request(app).get('/books/bad-id');
  expect(res.statusCode).toBe(400);
});
