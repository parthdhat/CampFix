import request from 'supertest';
import app from '../../src/app.js';

const run = process.env.RUN_DB_TESTS === 'true';

(run ? describe : describe.skip)('Auth', () => {
  it('POST /api/auth/register should create a user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Test User',
      email: `user${Date.now()}@test.com`,
      password: 'secret12',
      role: 'student',
    });
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  it('POST /api/auth/login should authenticate user', async () => {
    const email = `user${Date.now()}@test.com`;
    const reg = await request(app).post('/api/auth/register').send({
      name: 'Login User',
      email,
      password: 'secret12',
      role: 'student',
    });
    expect(reg.status).toBe(201);

    const res = await request(app).post('/api/auth/login').send({ email, password: 'secret12' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
