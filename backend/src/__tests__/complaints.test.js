import request from 'supertest';
import app from '../../src/app.js';

const run = process.env.RUN_DB_TESTS === 'true';

(run ? describe : describe.skip)('Complaints', () => {
  let token;
  beforeAll(async () => {
    const email = `c${Date.now()}@t.com`;
    const reg = await request(app).post('/api/auth/register').send({
      name: 'C User',
      email,
      password: 'secret12',
      role: 'student',
    });
    token = reg.body.token;
  });

  it('POST /api/complaints should create complaint', async () => {
    const res = await request(app)
      .post('/api/complaints')
      .set('Authorization', `Bearer ${token}`)
      .send({ category: 'mess', title: 'Bad food', description: 'Too salty' });
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
  });
});
