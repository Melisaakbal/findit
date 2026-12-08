// ITEMS SERVICE — owner: Asya. Draft that works with mock data.
// Everyone reads/writes items ONLY through these four functions.
// Asya will connect them to Firestore ("items" collection) later;
// the names and return values will NOT change.
import { mockItems } from '../data/mockItems.js';

let items = [...mockItems];

// getItems(type) -> array of items ('lost' or 'found')
export async function getItems(type) {
  return items.filter((item) => item.type === type);
}

// getItemById(id) -> item or null
export async function getItemById(id) {
  return items.find((item) => item.itemId === id) || null;
}

// getCounts() -> { lost, found }
export async function getCounts() {
  return {
    lost: items.filter((item) => item.type === 'lost').length,
    found: items.filter((item) => item.type === 'found').length,
  };
}

// addItem(data, file) -> new itemId
export async function addItem(data, file) {
  const itemId = 'mock-' + Date.now();
  items = [...items, { ...data, itemId, imageUrl: '' }];
  return itemId;
}
