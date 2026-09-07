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

const COLLECTION_NAME = 'transacoes_financeiras';
const GARANTIAS_COLLECTION = 'garantias';

export const financeiroService = {
  // --- TRANSAÇÕES FINANCEIRAS ---

  async addTransaction(data: any) {
    const colRef = collection(db, COLLECTION_NAME);
    const docRef = await addDoc(colRef, {
      ...data,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  },

  async getTransaction(transactionId: string) {
    const docRef = doc(db, COLLECTION_NAME, transactionId);
    const snap = await getDoc(docRef);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  listenTotransactions(userId: string, callback: (data: any[]) => void) {
    const q = query(collection(db, COLLECTION_NAME), where('userId', '==', userId));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  listenAllTransactions(callback: (data: any[]) => void) {
    const q = query(collection(db, COLLECTION_NAME));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  async updateTransaction(transactionId: string, data: any) {
    const docRef = doc(db, COLLECTION_NAME, transactionId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  },

  async deleteTransaction(transactionId: string) {
    const docRef = doc(db, COLLECTION_NAME, transactionId);
    await deleteDoc(docRef);
  }
};
