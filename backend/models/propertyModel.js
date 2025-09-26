
import fs from 'fs';

const DATA_FILE = './properties.json';
let propertiesCache = null;
let cacheTimestamp = 0;
const CACHE_TTL = 1000 * 60 * 60 * 24 * 3; // 3 dias

function loadProperties() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
}

export function getAllProperties() {
  const now = Date.now();
  if (
    propertiesCache &&
    now - cacheTimestamp < CACHE_TTL
  ) {
    return propertiesCache;
  }
  propertiesCache = loadProperties();
  cacheTimestamp = now;
  return propertiesCache;
}

function invalidateCache() {
  propertiesCache = null;
  cacheTimestamp = 0;
}

export function addProperty(property) {
  const properties = getAllProperties();
  const id = properties.length ? properties[properties.length - 1].id + 1 : 1;
  const newProperty = { id, ...property };
  properties.push(newProperty);
  fs.writeFileSync(DATA_FILE, JSON.stringify(properties, null, 2));
  invalidateCache();
  return newProperty;
}

export function updateProperty(id, updates) {
  const properties = getAllProperties();
  const idx = properties.findIndex(p => p.id === id);
  if (idx === -1) return null;
  properties[idx] = { ...properties[idx], ...updates };
  fs.writeFileSync(DATA_FILE, JSON.stringify(properties, null, 2));
  invalidateCache();
  return properties[idx];
}

export function deleteProperty(id) {
  const properties = getAllProperties();
  const idx = properties.findIndex(p => p.id === id);
  if (idx === -1) return null;
  const removed = properties.splice(idx, 1);
  fs.writeFileSync(DATA_FILE, JSON.stringify(properties, null, 2));
  invalidateCache();
  return removed[0];
}
