import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  onSnapshot, 
  addDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const COLLECTION_NAME = 'garantias';

export const garantiaService = {
  async addGarantia(data: any) {
    const colRef = collection(db, COLLECTION_NAME);
    const docRef = await addDoc(colRef, {
      ...data,
      createdAt: serverTimestamp(),
      status: 'active'
    });
    return docRef.id;
  },

  async getGarantia(garantiaId: string) {
    const docRef = doc(db, COLLECTION_NAME, garantiaId);
    const snap = await getDoc(docRef);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  listenToGarantias(callback: (data: any[]) => void) {
    const q = query(collection(db, COLLECTION_NAME));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  listenToInstallerGarantias(installerId: string, callback: (data: any[]) => void) {
    const q = query(collection(db, COLLECTION_NAME), where('installerId', '==', installerId));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  listenToClientGarantias(clientId: string, callback: (data: any[]) => void) {
    const q = query(collection(db, COLLECTION_NAME), where('clientId', '==', clientId));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  async updateGarantia(garantiaId: string, data: any) {
    const docRef = doc(db, COLLECTION_NAME, garantiaId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  },

  async deleteGarantia(garantiaId: string) {
    const docRef = doc(db, COLLECTION_NAME, garantiaId);
    await deleteDoc(docRef);
  }
};
