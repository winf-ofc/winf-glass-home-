import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, updateDoc, doc, query, where } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json' assert { type: 'json' };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const COLLECTIONS_TO_MIGRATE = ['leads', 'orders', 'stock_items', 'warranties'];

async function migrate() {
  console.log('Starting migration...');
  
  for (const collectionName of COLLECTIONS_TO_MIGRATE) {
    console.log(`Migrating collection: ${collectionName}`);
    const q = query(collection(db, collectionName));
    const snapshot = await getDocs(q);
    
    let count = 0;
    for (const document of snapshot.docs) {
      const data = document.data();
      if (!data.tenant_id && data.user_id) {
        // If tenant_id is missing but user_id exists, use user_id as fallback tenant_id
        await updateDoc(doc(db, collectionName, document.id), {
          tenant_id: data.user_id
        });
        count++;
      }
    }
    console.log(`Updated ${count} documents in ${collectionName}`);
  }
  
  console.log('Migration finished.');
  process.exit(0);
}

migrate().catch(err => {
  console.error(err);
  process.exit(1);
});
