import test from 'node:test';
import assert from 'node:assert/strict';

import { addToast, setToastHandler } from './toast.js';

test('addToast calls the registered handler with the full options object', () => {
  const received = [];
  setToastHandler((options) => received.push(options));

  const options = { type: 'success', title: 'Saved', message: 'Donor updated', duration: 4000 };
  addToast(options);

  assert.equal(received.length, 1);
  assert.equal(received[0].type, 'success');
  assert.equal(received[0].title, 'Saved');
  assert.equal(received[0].message, 'Donor updated');
  assert.equal(received[0].duration, 4000);
});

test('addToast is a safe no-op when no handler is registered', () => {
  setToastHandler(null);
  assert.doesNotThrow(() => addToast({ type: 'error', title: 'Failed', message: 'Network error', duration: 4000 }));
});

test('setToastHandler(null) cleanly unregisters the handler', () => {
  let calls = 0;
  setToastHandler(() => { calls += 1; });
  addToast({ type: 'info', title: 'Hi', message: 'First', duration: 1000 });
  assert.equal(calls, 1);

  setToastHandler(null);
  addToast({ type: 'info', title: 'Hi', message: 'Second', duration: 1000 });
  assert.equal(calls, 1, 'the unregistered handler must not fire again');
});

test('the latest handler wins when one is replaced', () => {
  const calls = [];
  setToastHandler(() => calls.push('old'));
  setToastHandler((options) => calls.push(options.title));
  addToast({ type: 'info', title: 'New', message: 'm', duration: 1000 });

  assert.deepEqual(calls, ['New']);
  setToastHandler(null);
});
