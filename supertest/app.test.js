const request = require('supertest');
const app = require('./app');

test('Check Hello API', async () => {
    const response = await request(app).get('/hello');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Hello, World!' });
});

test('Check Hi API', async () => {
    const response = await request(app).get('/hi');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: 'Hi, there!' });
});

