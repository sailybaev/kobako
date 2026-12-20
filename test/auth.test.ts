import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_AGE, checkPassword, hashPassword, newSession, validSession, verifyPassword } from '../lib/auth.ts';

test('вход администратора', () => {
  delete process.env.ADMIN_PASSWORD;
  assert.equal(checkPassword(''), false);
  assert.equal(validSession(newSession()), false);
  process.env.ADMIN_PASSWORD = 'secret';
  assert.equal(checkPassword('secret'), true);
  assert.equal(checkPassword('1234'), false);
  assert.equal(checkPassword({ $ne: null }), false);
  const token = newSession();
  assert.equal(validSession(token), true);
  assert.equal(validSession('9' + token), false);
  assert.equal(validSession(newSession(Date.now() - MAX_AGE * 1000 - 1)), false);
  assert.equal(validSession(undefined), false);
  process.env.ADMIN_PASSWORD = 'changed';
  assert.equal(validSession(token), false);
});

test('пароль покупателя', async () => {
  const stored = await hashPassword('password1');
  assert.ok(!stored.includes('password1'));
  assert.notEqual(stored, await hashPassword('password1'));
  assert.equal(await verifyPassword('password1', stored), true);
  assert.equal(await verifyPassword('password2', stored), false);
  assert.equal(await verifyPassword('password1', undefined), false);
});
