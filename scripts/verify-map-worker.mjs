// Run after vite build. A working WebGL canvas alone does not prove that the worker loads.
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const assets = new URL('../dist/assets/', import.meta.url);
const files = await readdir(assets);
const worker = files.find((name) => /^maplibre-gl-worker-[\w-]+\.mjs$/.test(name));
assert.ok(worker, 'Missing the MapLibre worker in the production build');
const original = new URL(import.meta.resolve('maplibre-gl/dist/maplibre-gl-worker.mjs'));
const emitted = await readFile(new URL(worker, assets));
assert.ok(emitted.equals(await readFile(original)), 'The worker must match the installed MapLibre version');
const scripts = files.filter((name) => name.endsWith('.js'));
const references = await Promise.all(scripts.map(async (name) =>
    (await readFile(new URL(name, assets), 'utf8')).includes(worker)));
assert.ok(references.some(Boolean), 'The client must reference the emitted worker');
console.log('Verified MapLibre worker', worker);
