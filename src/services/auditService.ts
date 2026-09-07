import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function addAuditLog(userId: string, action: string, details: string, tenantId?: string) {
  try {
    await addDoc(collection(db, 'audit_logs'), {
      user_id: userId,
      tenant_id: tenantId || userId,
      action,
      details,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error('Audit Log Error:', error);
  }
}
