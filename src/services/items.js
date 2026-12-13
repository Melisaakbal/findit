
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from 'firebase/firestore';

import { db } from '../firebase.js';
import { uploadImage } from './cloudinary.js';

const itemsCollection = collection(db, 'items');

// getItems(type) -> array of items ('lost' or 'found')
export async function getItems(type) {
  const q = query(itemsCollection, where('type', '==', type));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((document) => ({
    ...document.data(),
    itemId: document.id,
  }));
}

// getItemById(id) -> item or null
export async function getItemById(id) {
  const documentRef = doc(db, 'items', id);
  const snapshot = await getDoc(documentRef);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    ...snapshot.data(),
    itemId: snapshot.id,
  };
}

// getCounts() -> { lost, found }
export async function getCounts() {
  const snapshot = await getDocs(itemsCollection);

  const items = snapshot.docs.map((document) => document.data());

  return {
    lost: items.filter((item) => item.type === 'lost').length,
    found: items.filter((item) => item.type === 'found').length,
  };
}

// addItem(data, file) -> new itemId
export async function addItem(data, file) {
  let imageUrl = '';

  if (file) {
    imageUrl = await uploadImage(file);
  }

  const itemRef = doc(itemsCollection);

  await setDoc(itemRef, {
    ...data,
    itemId: itemRef.id,
    imageUrl,
  });

  return itemRef.id;
}
