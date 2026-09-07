import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  query, 
  where, 
  getDocs,
  serverTimestamp
} from 'firebase/firestore';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  User as FirebaseUser
} from 'firebase/auth';
import { db, auth } from '../lib/firebase';

const USERS_COLLECTION = 'users';
const FRANQUIAS_COLLECTION = 'franquias';

export const authService = {
  // Login
  async login(email: string, pass: string) {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    return cred.user;
  },

  // Register
  async register(email: string, pass: string, additionalData: any) {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const user = cred.user;
    
    // Create profile in Firestore
    await setDoc(doc(db, USERS_COLLECTION, user.uid), {
      email,
      ...additionalData,
      role: additionalData.role || 'user',
      createdAt: serverTimestamp()
    });
    
    return user;
  },

  // Logout
  async logout() {
    await signOut(auth);
  },

  // Password Recovery
  async forgotPassword(email: string) {
    await sendPasswordResetEmail(auth, email);
  },

  // Listen to Auth State
  listenToAuth(callback: (user: FirebaseUser | null, profile: any | null) => void) {
    return onAuthStateChanged(auth, async (user) => {
      if (user) {
        const snap = await getDoc(doc(db, USERS_COLLECTION, user.uid));
        const profile = snap.exists() ? { id: snap.id, ...snap.data() } : null;
        callback(user, profile);
      } else {
        callback(null, null);
      }
    });
  },

  // --- FRANQUIAS ---
  
  async getFranquiaInfo(franquiaId: string) {
    const docRef = doc(db, FRANQUIAS_COLLECTION, franquiaId);
    const snap = await getDoc(docRef);
    return snap.exists() ? { id: snap.id, ...snap.data() } : null;
  },

  async updateFranquiaInfo(franquiaId: string, data: any) {
    const docRef = doc(db, FRANQUIAS_COLLECTION, franquiaId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  }
};
