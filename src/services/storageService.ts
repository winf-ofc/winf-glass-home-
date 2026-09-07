import { storage } from '../lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

/**
 * Uploads a file to Firebase Storage with a multi-tenant path structure.
 * @param tenantId The tenant ID (licenciado)
 * @param folder The target folder (installations, warranties, etc.)
 * @param file The file object from input
 * @returns The download URL of the uploaded file
 */
export const uploadFileToTenant = async (tenantId: string, folder: string, file: File): Promise<string> => {
  const timestamp = Date.now();
  const safeFileName = file.name.replace(/[^a-z0-9.]/gi, '_').toLowerCase();
  const storagePath = `tenants/${tenantId}/${folder}/${timestamp}_${safeFileName}`;
  const storageRef = ref(storage, storagePath);
  
  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
};
