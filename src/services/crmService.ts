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

const CLIENTES_COLLECTION = 'clientes';
const LEADS_COLLECTION = 'leads';
const OS_COLLECTION = 'ordens_servico';

export const crmService = {
  // --- CLIENTES ---

  async addCliente(data: any) {
    const colRef = collection(db, CLIENTES_COLLECTION);
    const docRef = await addDoc(colRef, {
      ...data,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  },

  listenToClientes(callback: (data: any[]) => void) {
    const q = query(collection(db, CLIENTES_COLLECTION));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  async updateCliente(clienteId: string, data: any) {
    const docRef = doc(db, CLIENTES_COLLECTION, clienteId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  },

  async deleteCliente(clienteId: string) {
    const docRef = doc(db, CLIENTES_COLLECTION, clienteId);
    await deleteDoc(docRef);
  },

  // --- LEADS ---

  async addLead(data: any) {
    const colRef = collection(db, LEADS_COLLECTION);
    const docRef = await addDoc(colRef, {
      ...data,
      status: 'novo',
      createdAt: serverTimestamp()
    });
    return docRef.id;
  },

  listenToLeads(callback: (data: any[]) => void) {
    const q = query(collection(db, LEADS_COLLECTION));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  async updateLeadStatus(leadId: string, status: string) {
    const docRef = doc(db, LEADS_COLLECTION, leadId);
    await updateDoc(docRef, {
      status,
      updatedAt: serverTimestamp()
    });
  },
  
  async deleteLead(leadId: string) {
    const docRef = doc(db, LEADS_COLLECTION, leadId);
    await deleteDoc(docRef);
  },

  // --- ORDENS DE SERVIÇO (OS) ---

  async createOS(data: any) {
    const colRef = collection(db, OS_COLLECTION);
    const docRef = await addDoc(colRef, {
      ...data,
      status: 'aberta',
      createdAt: serverTimestamp()
    });
    return docRef.id;
  },

  listenToOS(callback: (data: any[]) => void) {
    const q = query(collection(db, OS_COLLECTION));
    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(items);
    });
  },

  async updateOSStatus(osId: string, status: string) {
    const docRef = doc(db, OS_COLLECTION, osId);
    await updateDoc(docRef, {
      status,
      updatedAt: serverTimestamp()
    });
  }
};
