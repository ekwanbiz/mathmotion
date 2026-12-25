import test from 'node:test'; import assert from 'node:assert/strict';
import { audio, SFX_NAMES, TRACK_NAMES } from '../js/audio.js';
test('audio selamat tanpa AudioContext', () => { assert.equal(audio.unlock(), false); for (const n of [...SFX_NAMES, 'tiada', '__proto__']) audio.sfx(n); for (const t of [...TRACK_NAMES, null, 'tiada']) audio.music(t); assert.equal(audio.track, null); audio.setMuted(true); assert.equal(audio.muted, true); audio.setMuted(false); assert.equal(audio.muted, false); });
