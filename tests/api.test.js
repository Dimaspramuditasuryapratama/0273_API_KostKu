process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_for_jest_1234567890';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret_for_jest_1234567890';

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');

describe('KostKu API - Security & Integration Tests', () => {
  test('GET / should return API healthcheck', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('KostKu API is running');
  });

  test('GET /api/unknown should return 404', async () => {
    const res = await request(app).get('/api/unknown');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  test('POST /api/auth/register should fail validation on invalid email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'A', email: 'bukan-email', password: '123' });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('Validation error');
  });

  test('GET /api/rooms should reject request without Bearer token', async () => {
    const res = await request(app).get('/api/rooms');
    expect(res.statusCode).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('GET /api/rooms should reject invalid token', async () => {
    const res = await request(app)
      .get('/api/rooms')
      .set('Authorization', 'Bearer token_palsu_123');
    expect(res.statusCode).toBe(403);
  });

  test('POST /api/rooms should reject tenant role (RBAC)', async () => {
    const tenantToken = jwt.sign(
      { id: 2, email: 'budi@kostku.com', role: 'tenant' },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    const res = await request(app)
      .post('/api/rooms')
      .set('Authorization', `Bearer ${tenantToken}`)
      .send({ room_number: 'B201', floor: 2, monthly_price: 900000 });

    expect(res.statusCode).toBe(403);
    expect(res.body.message).toMatch(/Forbidden/i);
  });

  test('GET /api/bills should reject unauthenticated access', async () => {
    const res = await request(app).get('/api/bills');
    expect(res.statusCode).toBe(401);
  });

  test('GET /api/tickets should reject unauthenticated access', async () => {
    const res = await request(app).get('/api/tickets');
    expect(res.statusCode).toBe(401);
  });
});