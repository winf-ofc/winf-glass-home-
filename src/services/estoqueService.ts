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

const COLLECTION_NAME = 'estoque';
const MOVIMENTACOES_COLLECTION = 'movimentacoes_estoque';
const BLACKSHOP_COLLECTION = 'blackshop_pedidos';

export const estoqueService = {
  // --- ESTOQUE (PRODUTOS) ---
  
  // Create / Update product
  async saveProduct(productId: string, data: any) {
    const docRef = doc(db, COLLECTION_NAME, productId);
    await setDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    }, { merge: true });
    return productId;
  },

  // Get single product
  async getProduct(productId: string) {
    const docRef = doc(db, COLLECTION_NAME, productId);
    const snap = await getDoc(docRef);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  // List all products
  async listProducts() {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  // Listen to products in real-time
  listenToProducts(callback: (data: any[]) => void) {
    const q = query(collection(db, COLLECTION_NAME));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  // Delete product
  async deleteProduct(productId: string) {
    const docRef = doc(db, COLLECTION_NAME, productId);
    await deleteDoc(docRef);
  },

  // --- MOVIMENTAÇÕES DE ESTOQUE ---
  
  async addMovement(data: any) {
    const colRef = collection(db, MOVIMENTACOES_COLLECTION);
    const docRef = await addDoc(colRef, {
      ...data,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  },

  listenToMovements(hubId: string, callback: (data: any[]) => void) {
    const q = query(collection(db, MOVIMENTACOES_COLLECTION), where('hubId', '==', hubId));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  // --- BLACKSHOP (PEDIDOS) ---
  
  async createBlackshopOrder(data: any) {
    const colRef = collection(db, BLACKSHOP_COLLECTION);
    const docRef = await addDoc(colRef, {
      ...data,
      createdAt: serverTimestamp(),
      status: 'pending'
    });
    return docRef.id;
  },

  listenToBlackshopOrders(userId: string, callback: (data: any[]) => void) {
    const q = query(collection(db, BLACKSHOP_COLLECTION), where('userId', '==', userId));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },
  
  listenAllBlackshopOrders(callback: (data: any[]) => void) {
    const q = query(collection(db, BLACKSHOP_COLLECTION));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  async updateBlackshopOrderStatus(orderId: string, status: string) {
    const docRef = doc(db, BLACKSHOP_COLLECTION, orderId);
    await updateDoc(docRef, { 
      status, 
      updatedAt: serverTimestamp() 
    });
  }
};
