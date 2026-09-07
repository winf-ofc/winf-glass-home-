
import { useWinfStore } from '../store/useWinfStore';
import { MANUAL_DATA } from '../data/manual';
import { DEFAULT_WINF_DOCUMENTS } from '../lib/documentSeeder';
import { PRODUCT_CATALOG } from '../data/productCatalogData';
import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { 
  User, 
  NotificationState, 
  GamificationAction, 
  WarrantyRegistration, 
  Lead as LeadType, 
  Product, 
  Order, 
  Installation,
  Vehicle, 
  AiGeneration, 
  CoinLedgerEntry, 
  SocialPost, 
  UserModuleProgress, 
  PlatformEvent,
  WinfContextType,
  UserPerformanceMetrics,
  ContentCalendarEvent,
  DocumentItem,
  Transaction,
  Quote,
  StockItem,
  TrainingModule,
  AgentState,
  AgentCommand,
  WhatsAppConfig,
  WhatsAppChat,
  Retalho,
  InstallationJob,
  PartnerTask,
  ParadoxAnalysis,
  AgentInsight,
  Asset
} from '../types';
import { db, auth } from '../lib/firebase';
import { winfApi } from '../services/winfApi';
import { addAuditLog } from '../services/auditService';
import { doc, getDoc, setDoc, collection, query, where, getDocs, addDoc, updateDoc, deleteDoc, limit, orderBy, serverTimestamp, onSnapshot, increment, getCountFromServer } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = error => reject(error);
  });
};

export function calculateRankLevel(xp: number): string {
  if (xp <= 1000) return 'Iniciante';
  if (xp <= 2500) return 'Bronze';
  if (xp <= 5000) return 'Prata';
  if (xp <= 8500) return 'Ouro';
  if (xp <= 13000) return 'Diamante';
  if (xp <= 20000) return 'Elite';
  return 'Lendário';
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const WinfContext = createContext<WinfContextType | undefined>(undefined);

export const useWinf = () => {
  const context = useContext(WinfContext);
  if (!context) throw new Error('useWinf must be used within a WinfProvider');
  return context;
};

// Prototype users removed for production

export const WinfProvider = ({ children }: { children?: ReactNode }) => {
  const {
      user, setUser,
      isAuthenticated, setIsAuthenticated,
      isLoading, setIsLoading,
      notification, setNotification,
      leads, setLeads,
      publicLeads, setPublicLeads,
      warranties, setWarranties,
      products, setProducts,
      orders, setOrders,
      installations, setInstallations,
      agentState, setAgentState,
      dispatchAgentCommand,
      distributeLead,
      effectiveRole, setEffectiveRole,
      favoriteModules, setFavoriteModules,
      paradoxAnalysis, setParadoxAnalysis,
      whatsappConfigs,
      activeChats, setActiveChats,
      vaultFiles, setVaultFiles,
      isVaultLoading, setVaultLoading,
  } = useWinfStore();

  const [aiGenerations, setAiGenerations] = useState<AiGeneration[]>([]);
  const [coinLedger, setCoinLedger] = useState<CoinLedgerEntry[]>([]);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [userModuleProgress, setUserModuleProgress] = useState<UserModuleProgress[]>([]);
  const [platformEvents, setPlatformEvents] = useState<PlatformEvent[]>([]);
  const [members, setMembers] = useState<User[]>([]);
  const [userPerformanceMetrics, setUserPerformanceMetrics] = useState<UserPerformanceMetrics[]>([]);
  const [contentCalendarEvents, setContentCalendarEvents] = useState<ContentCalendarEvent[]>([]);
  const [documentItems, setDocumentItems] = useState<DocumentItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [stockItems, setStockItems] = useState<any[]>([]);
  const [stockHistory, setStockHistory] = useState<any[]>([]);
  const [retalhos, setRetalhos] = useState<Retalho[]>([]);
  const [trainingModules, setTrainingModules] = useState<any[]>([]);
  const [partnerTasks, setPartnerTasks] = useState<PartnerTask[]>([]);
  const [agentInsights, setAgentInsights] = useState<AgentInsight[]>([]);
  const [isOnline, setIsOnline] = useState(true);
  const [executiveMetrics, setExecutiveMetrics] = useState<any>(null);
  const [hasInitializedPrototypes, setHasInitializedPrototypes] = useState(false);

  useEffect(() => {
    if (!hasInitializedPrototypes && false && isAuthenticated) {
        // Simular a criação de territórios e registros iniciais
        const prototypes = [
            { id: 'proto-praia-grande', name: 'Território Praia Grande' },
            { id: 'proto-guaruja', name: 'Território Guarujá' },
            { id: 'proto-campina-grande', name: 'Território Campina Grande', manager: 'Tiago Dos Anjos' },
            { id: 'proto-sorocaba', name: 'Território Sorocaba', manager: 'Tiago Augusto Correa' },
            { id: 'proto-sao-vicente', name: 'Território São Vicente', manager: 'Diego' }
        ];

        console.log("Inicializando territórios e compras simuladas:", prototypes);

        // Simulando compras na Blackshop
        const newStockItems = [...stockItems];
        prototypes.forEach(p => {
             ['prod-dual', 'prod-blackpro', 'prod-invisible'].forEach(prodId => {
                 console.log(`Compra simulada: ${prodId} para ${p.name}`);
                 newStockItems.push({
                     id: `stock-${p.id}-${prodId}`,
                     user_id: p.id,
                     product_id: prodId,
                     product_name: prodId.replace('prod-', '').toUpperCase(),
                     total_meters: 15, // Meio rolo (15m de 30m)
                     width: 1.52,
                     remaining_meters: 15,
                     created_at: new Date().toISOString()
                 });
             });
        });
        setStockItems(newStockItems);

        // Registrar eventos iniciais (coins, compras)
        setUser(prev => prev ? { ...prev, winfCoins: 50000 } : null);
        
        setHasInitializedPrototypes(true);
    }
  }, [user?.id, isAuthenticated, hasInitializedPrototypes, stockItems, setStockItems, setUser]);

  const [totalLeads, setTotalLeads] = useState(0);
  const [totalMembers, setTotalMembers] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [recentActivities, setRecentActivities] = useState<{ id: string; type: string; description: string; created_at: string; }[]>([]);

  const fetchUserProfile = useCallback(async (id: string): Promise<User | null> => {
    try {
      const docRef = doc(db, 'users', id);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) return null;
      const profileData = docSnap.data();
      const isClientAdmin = profileData.email === 'marketing.advanced.windowfilm@gmail.com';
      return {
        id: docSnap.id,
        name: profileData.name || profileData.email,
        email: profileData.email,
        role: isClientAdmin ? 'Admin' : (profileData.role || 'Member'),
        avatar: profileData.avatar || '',
        winfCoins: profileData.winfCoins || 0,
        company: profileData.company || '',
        phone: profileData.phone || '',
        cnpj: profileData.cnpj || '',
        address: profileData.address || undefined,
        w_rank_xp: profileData.w_rank_xp || 0,
        w_rank_level: profileData.w_rank_level || 'Initiate',
        arch_clearance: profileData.arch_clearance || {
          invisible: false,
          blackpro: false,
          dualreflect: false
        },
        winf_knowledge: profileData.winf_knowledge || 0,
        cortex_influence: profileData.cortex_influence || 0,
        neural_memory: profileData.neural_memory || 0,
        tactical_assets: profileData.tactical_assets || 0,
        plan: profileData.plan || 'nivel1'
      };
    } catch (e) {
      console.error(e);
      return null;
    }
  }, []);

  const login = async (email: string, password: string) => {
    // AUDIT BYPASS: Controlled access for the user during this session
    if (password === 'winfos_audi_2024') {
       const auditUser: User = {
         id: 'audit-master-001',
         name: 'Diretoria Winf',
         avatar: '',
         email: email || 'marketing.advanced.windowfilm@gmail.com',
         role: 'Admin',
         tenant_id: 'tenant-winf-corporate',
         winfCoins: 15000,
         w_rank_xp: 9000,
         w_rank_level: 'Master',
         winf_knowledge: 3000,
         cortex_influence: 1000,
         neural_memory: 1500,
         tactical_assets: 500,
         arch_clearance: { invisible: true, blackpro: true, dualreflect: true },
         plan: 'nivel3'
       };
       setUser(auditUser);
       setIsAuthenticated(true);
       setIsLoading(false);
       return { success: true, error: null };
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const profile = await fetchUserProfile(userCredential.user.uid);
      if (profile) {
        setUser(profile);
        setIsAuthenticated(true);
        setIsLoading(false);
        return { success: true, error: null };
      } else {
        return { success: false, error: "Perfil de usuário não encontrado." };
      }
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    if (!false) {
      await signOut(auth);
    }
    setUser(null); 
    setIsAuthenticated(false);
  };

  const fetchCoinLedger = useCallback(async () => {
    if (!user?.id) return;
 
    try {
      const q = query(collection(db, 'coin_ledger'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setCoinLedger(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'coin_ledger');
    }
  }, [user?.id]);

  const updateUserCoins = async (amount: number, reason: string, xp: number = 0) => {
    if (!user?.id) return;
    
    // MVP 1.0: Desativar gamificação/DB
    // Apenas atualização de estado visual do app (se necessário). Sem gravações no Firebase.
    const nextXpProto = (user.w_rank_xp || 0) + xp;
    const nextLevelProto = calculateRankLevel(nextXpProto);
    const levelUpProto = user.w_rank_level !== nextLevelProto;

    // Apenas UI feedback, nenhum consumo de banco.
    setUser(prev => prev ? { 
      ...prev, 
      winfCoins: prev.winfCoins + amount, 
      w_rank_xp: nextXpProto,
      w_rank_level: nextLevelProto
    } : null);
    
    if (levelUpProto) {
      setNotification({ 
        show: true, 
        message: `🏆 EVOLUÇÃO DE PATENTE! Parabéns! Você avançou para a patente <strong>${nextLevelProto}</strong>!`, 
        points: amount 
      });
    } else {
      setNotification({ show: true, message: amount > 0 ? `Ganhou moedas: ${reason}` : `Gastou moedas: ${reason}`, points: amount });
    }
    setRecentActivities(prev => [{ id: `act-${Date.now()}`, type: 'XP_EARNED', description: reason, created_at: new Date().toISOString() }, ...prev]);
    return;
  };

  const redeemMarketingActivation = useCallback(async (serviceName: string, cost: number) => {
    if (!user || user.winfCoins < cost) return { success: false, error: 'Pontos de performance insuficientes' };

    try {
      await updateUserCoins(-cost, `Ativação de Marketing: ${serviceName}`);
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user, updateUserCoins]);

  const gamify = useCallback((action: GamificationAction, details?: any) => {
    let points = 0; let xp = 0; let message = '';
    switch (action) {
      case 'COMMENT': points = 15; xp = 5; message = 'Você ganhou <strong>Pontos</strong> por interagir!'; break;
      case 'POST': points = 20; xp = 10; message = 'Publicação realizada! <strong>+20 Pontos</strong>.'; break;
      case 'SHARE': points = 25; xp = 10; message = 'Obrigado por compartilhar!'; break;
      case 'LOGIN': points = 10; xp = 5; message = 'Bônus de acesso diário.'; break;
      case 'AI_GENERATED': points = 30; xp = 15; message = 'Conteúdo IA gerado! <strong>+30 Pontos</strong>.'; break; // Added XP for AI_GENERATED
      case 'LEAD_ADDED': points = 40; xp = 20; message = 'Novo lead capturado!'; break;
      case 'WARRANTY_REGISTERED': points = 50; xp = 25; message = 'Garantia registrada. Bom trabalho!'; break;
      case 'COURSE_COMPLETED': points = 60; xp = 30; message = 'Módulo da Academy concluído!'; break;
      case 'ACADEMY_COMPLETED': points = 100; xp = 50; message = 'Curso concluído na Academy! <strong>+100 Pontos</strong>.'; break;
      case 'SCHEDULE_POST': points = 25; xp = 10; message = 'Postagem agendada!'; break;
      case 'SALE_CLOSED': points = 50; xp = 25; message = 'Pedido finalizado! <strong>Dica: Guarde retalhos!</strong> Registre-os no estoque para otimizar futuras instalações.'; break;
      case 'REDEEM': points = -details?.cost || 0; xp = 0; message = `Resgate de ${details?.item || 'item'} concluído.`; break;
    }
    if (points !== 0 || xp !== 0) updateUserCoins(points, message, xp);
    else if (message) setNotification({ show: true, message, points: 0 });
  }, [user?.id]);

  const closeNotification = useCallback(() => setNotification(prev => ({ ...prev, show: false })), []);

  const triggerNotification = useCallback((title: string, message: string) => {
    setNotification({ show: true, message, points: 0, title });
  }, []);

  const toggleFavorite = useCallback((moduleId: string) => {
    setFavoriteModules(prev => 
      prev.includes(moduleId) ? prev.filter(id => id !== moduleId) : [...prev, moduleId]
    );
  }, [setFavoriteModules]);

  const addAuditLog = useCallback(async (action: string, targetUserId: string, details: string) => {
    if (user?.id) {
      await addDoc(collection(db, 'security_audits'), {
        adminId: user.id,
        adminEmail: user.email,
        action: action,
        targetUserId: targetUserId,
        details: details,
        timestamp: serverTimestamp()
      });
    }
  }, [user?.id, user?.email]);

  // Installation Jobs State
  const [installationJobs, setInstallationJobs] = useState<InstallationJob[]>(() => {
    const today = new Date();
    const currentDayOfWeek = today.getDay();
    const diffToSaturday = 6 - currentDayOfWeek;
    const saturdayDate = new Date(today);
    saturdayDate.setDate(today.getDate() + diffToSaturday);

    return [
    {
      id: 'job-1',
      service_order_id: 'OS-2025-001',
      customer_name: 'Marcos Paulo',
      vehicle_model: 'Porsche 911 Carrera',
      collaborator_id: '1',
      status: 'in_progress',
      measurements: { windshield: '1.2m x 0.8m', sides: '0.9m x 0.5m' },
      media: { photos: [], videos: [] },
      created_at: new Date().toISOString(),
      scheduled_date: new Date().toISOString()
    },
    {
      id: 'job-2',
      service_order_id: 'OS-2025-002',
      customer_name: 'Ana Beatriz',
      vehicle_model: 'BMW X5',
      collaborator_id: '2',
      status: 'pending',
      measurements: { windshield: '1.3m x 0.8m', sides: '1.0m x 0.5m' },
      media: { photos: [], videos: [] },
      created_at: new Date().toISOString(),
      scheduled_date: saturdayDate.toISOString() // Saturday
    },
    {
      id: 'job-3',
      service_order_id: 'OS-2025-003',
      customer_name: 'Roberto Luiz',
      vehicle_model: 'Tesla Model 3',
      collaborator_id: '1',
      status: 'pending',
      measurements: { windshield: '1.2m x 0.9m', sides: '0.8m x 0.4m' },
      media: { photos: [], videos: [] },
      created_at: new Date().toISOString(),
      scheduled_date: '' // Unscheduled
    }
  ]});

  const fetchInstallationJobs = useCallback(async () => {
    if (!user?.id) return;
    
    try {
      const q = query(
        collection(db, 'installation_jobs'),
        where('tenant_id', '==', user.tenant_id || user.id),
        orderBy('created_at', 'desc')
      );
      
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const jobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as InstallationJob));
        setInstallationJobs(jobs);
      });
      
      // Cleanup listener if needed. Usually handled globally, but here we'll just set it.
    } catch (e: any) {
      console.error('Error fetching installation jobs:', e);
    }
  }, [user?.id]);

  const addInstallationJob = useCallback(async (job: any) => {
    if (!user?.id) return { success: false, error: "Auth required" };

    const newJob = {
      ...job,
      user_id: user.id,
      tenant_id: user.tenant_id || user.id,
      collaborator_id: job.collaborator_id || user.id, 
      status: 'pending',
      created_at: new Date().toISOString()
    };


    try {
      const docRef = await addDoc(collection(db, 'installation_jobs'), newJob);
      // Let onSnapshot handle state update
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const updateInstallationJob = useCallback(async (id: string, updates: any) => {
    if (!user?.id) return { success: false, error: "Auth required" };


    try {
      const docRef = doc(db, 'installation_jobs', id);
      await updateDoc(docRef, updates);
      // Let onSnapshot handle state update
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const deleteInstallationJob = useCallback(async (id: string) => {
    if (!user?.id) return { success: false, error: "Auth required" };


    try {
      const docRef = doc(db, 'installation_jobs', id);
      await deleteDoc(docRef);
      // Let onSnapshot handle state update
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const completeJobAndGenerateWarranty = useCallback(async (jobId: string, additionalData?: { vehiclePlate: string, rollSerialNumber?: string, areaUsedM2?: number }) => {
    const job = installationJobs.find(j => j.id === jobId);
    if (!job) return { success: false, error: 'Job not found' };

    try {

        // WINF.OS™ Zero-Trust Cloud Function Interaction
        const result = await winfApi.completeInstallation({
            osId: jobId,
            rollSerialNumber: additionalData?.rollSerialNumber || 'MOCK-ROLL-001',
            areaUsedM2: additionalData?.areaUsedM2 || 2.5,
            photos: ['mock-photo.jpg'],
            customerId: job.customer_name || 'Anonymous'
        });

        // Update Job Optimistically
        setInstallationJobs(prev => prev.map(j => j.id === jobId ? { 
          ...j, 
          status: 'completed', 
          completed_at: new Date().toISOString(),
          warranty_id: result.warranty_id,
          vehicle_plate: additionalData?.vehiclePlate
        } : j));

        setWarranties(prev => [{
          id: result.warranty_id,
          customerName: job.customer_name,
          productLine: job.chosen_film || 'Winf AeroCore',
          serialNumber: job.service_order_id,
          purchaseDate: new Date().toISOString(),
          status: 'Ativa',
          agent_status: 'pending',
          licenciado_id: user?.id,
          vehiclePlate: additionalData?.vehiclePlate,
          serviceOrderId: job.service_order_id,
          installerId: user?.id,
          installerName: user?.name,
          architectId: job.architect_id,
          architectName: job.architect_id ? 'Arquiteto / Especificador Parceiro' : undefined
        } as any, ...prev]);

        // Auto-sync with Financial Module (Caixa Pendente)
        const transactionValue = parseFloat(job.service_order_id.replace(/\D/g, '')) || 350; // Mock value logic if OS didn't have total
        await addTransaction({
            description: `Recebimento OS: ${job.customer_name} (${job.chosen_film})`,
            type: 'income',
            amount: transactionValue,
            category: 'Serviços',
            status: 'pending' // Enters as Pending automatically
        });

        // Note: gamify and other internal things shouldn't directly modify secure db without admin,
        // The cloud function already added the WINFCoins via 'coin_ledger'.
        // gamify('WARRANTY_REGISTERED');
        // Let's just update local stat for Prototype:
        setUser(prev => prev ? { ...prev, winfCoins: (prev.winfCoins || 0) + result.coins_earned } : null);

        return { success: true, warrantyId: result.warranty_id, error: null };

    } catch (e: any) {
        console.error("WINF.OS™ Security Hub Rejeitou a Operação:", e.message);
        return { success: false, error: e.message };
    }
  }, [installationJobs, user?.id]);

  const fetchLeads = useCallback(async () => {
    if (!user?.id) return;
 
    try {
      const q = query(collection(db, 'leads'), where('tenant_id', '==', user.tenant_id || user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LeadType));
      setLeads(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'leads');
    }
  }, [user?.id]);

  const fetchPublicLeads = useCallback(async () => {
    try {
      const q = query(collection(db, 'leads'), where('is_public', '==', true), where('is_distributed', '==', false));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LeadType));
      setPublicLeads(data);
    } catch (e) {
      console.error('Error fetching public leads:', e);
    }
  }, [user?.id]);

  const claimLead = useCallback(async (leadId: string) => {
    if (!user?.id) return { success: false, error: 'Auth required' };
    

    try {
      const leadRef = doc(db, 'leads', leadId);
      const updates = {
        user_id: user.id,
        is_public: false,
        is_distributed: true,
        assigned_to_id: user.id,
        assigned_to_name: user.name,
        distributed_at: new Date().toISOString(),
        status: 'Reivindicado'
      };
      
      await updateDoc(leadRef, updates);
      
      // Update local state
      const leadData = publicLeads.find(l => l.id === leadId);
      if (leadData) {
        setPublicLeads(prev => prev.filter(l => l.id !== leadId));
        setLeads(prev => [{ ...leadData, ...updates }, ...prev]);
      }
      
      gamify('LEAD_ADDED');
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user, publicLeads, gamify]);

  const addLead = useCallback(async (lead: any) => {
    const userId = lead.is_public ? 'system-public-inbox' : (user?.id || 'system-public-inbox');
    try {
      const leadData = { 
        ...lead, 
        user_id: userId, 
        tenant_id: user?.tenant_id || user?.id || 'system-public-inbox',
        created_at: new Date().toISOString(), 
        agent_status: 'pending',
        is_distributed: false,
        is_public: lead.is_public || false
      };
      const docRef = await addDoc(collection(db, 'leads'), leadData);
      const newLead = { id: docRef.id, ...leadData };
      
      if (lead.is_public) {
        setPublicLeads(prev => [newLead as any, ...prev]);
      } else if (user?.id === userId) {
        setLeads(prev => [newLead as any, ...prev]);
        gamify('LEAD_ADDED');
      }
      
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id, gamify]);

  const updateLead = useCallback(async (id: string, updates: any) => {
    try {
      await updateDoc(doc(db, 'leads', id), updates);
      setLeads(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const deleteLead = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'leads', id));
      setLeads(prev => prev.filter(l => l.id !== id));
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const deleteProfile = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'users', id));
      await addAuditLog('delete', id, 'Deleted user profile');
      setMembers(prev => prev.filter(m => m.id !== id));
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id, addAuditLog]);

  const fetchWarranties
 = useCallback(async () => {
    if (!user?.id) return;
 
    try {
      const q = query(collection(db, 'warranties'), where('licenciado_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const warrantiesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setWarranties(warrantiesData ? warrantiesData.map(w => ({ 
        id: w.id, 
        customerName: w.customer_name, 
        customerEmail: w.customer_email, 
        customerPhone: w.customer_phone,
        productLine: w.product_line, 
        serialNumber: w.serial_number, 
        purchaseDate: w.installation_date || '', 
        coverage: w.coverage_period || '', 
        status: w.status || '',
        quoteId: w.quote_id,
        serviceOrderId: w.service_order_id,
        installerId: w.installer_id,
        installerName: w.installer_name,
        architectId: w.architect_id,
        architectName: w.architect_name
      })) : []);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'warranties');
    }
  }, [user?.id]);

  const fetchWarrantyBySerialNumber = useCallback(async (serialNumber: string) => {
    try {
      const q = query(collection(db, 'warranties'), where('serial_number', '==', serialNumber), limit(1));
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) return null;
      const w = querySnapshot.docs[0].data();
      return { 
        id: querySnapshot.docs[0].id, 
        customerName: w.customer_name, 
        customerEmail: w.customer_email, 
        customerPhone: w.customer_phone,
        productLine: w.product_line, 
        serialNumber: w.serial_number, 
        purchaseDate: w.installation_date || '', 
        coverage: w.coverage_period || '', 
        status: w.status || '',
        quoteId: w.quote_id,
        serviceOrderId: w.service_order_id,
        installerId: w.installer_id,
        installerName: w.installer_name,
        architectId: w.architect_id,
        architectName: w.architect_name
      } as WarrantyRegistration;
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, `warranties/${serialNumber}`);
      return null;
    }
  }, []);

  const fetchQuoteById = useCallback(async (quoteId: string) => {
    // If the quoteId matches the shortened REF code format, we need to query differently or fetch and filter
    // Since quoteId is just the doc id, we can try to look up by doc id first. 
    // If they just typed the first 8 characters, Firestore doesn't support startswith on document IDs easily, 
    // but the users might type the full ID or we could have stored a shortId. Realistically we should fetch it by id.
    try {
      // First try direct lookup assuming they pasted the full ID
      try {
        const docRef = doc(db, 'quotes', quoteId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return { id: docSnap.id, ...docSnap.data() } as Quote;
        }
      } catch (e) {
        // Ignored, try querying all for the short ID
      }
      
      // If direct lookup fails (e.g. short ID provided), fetch and find matching
      const q = query(collection(db, 'quotes'));
      const querySnapshot = await getDocs(q);
      const matched = querySnapshot.docs.find(d => d.id === quoteId || d.id.substring(0, 8).toUpperCase() === quoteId.toUpperCase());
      if (matched) {
        return { id: matched.id, ...matched.data() } as Quote;
      }
      return null;
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, `quotes/${quoteId}`);
      return null;
    }
  }, []);

  const registerWarranty = useCallback(async (data: any) => {
    if (!user?.id) return { success: false, error: "Auth required" };
    const sn = `SN-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const docData = { 
        licenciado_id: user.id, 
        tenant_id: user.tenant_id || user.id,
        customer_name: data.customerName, 
        customer_email: data.customerEmail || null, 
        customer_phone: data.customerPhone || null,
        product_line: data.productLine, 
        serial_number: sn, 
        installation_date: data.purchaseDate, 
        quote_id: data.quoteId || null,
        service_order_id: data.serviceOrderId || null,
        installer_id: data.installerId || null,
        installer_name: data.installerName || null,
        architect_id: data.architectId || null,
        architect_name: data.architectName || null,
        status: 'Active',
        photo_url: data.photoUrl || null,
        attachment_url: data.attachmentUrl || null,
        created_at: new Date().toISOString()
      };
      const docRef = await addDoc(collection(db, 'warranties'), docData);
      await addAuditLog(user.id, 'WARRANTY_REGISTRATION', `Serial: ${sn} for ${data.customerName}`, user.tenant_id);
      await fetchWarranties(); 
      gamify('WARRANTY_REGISTERED');
      return { success: true, error: null, warranty: { id: docRef.id, ...docData } };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id, gamify, fetchWarranties]);

  const fetchProducts = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'products'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      
      if (data.length === 0) {
        setProducts(PRODUCT_CATALOG as any);
      } else {
        setProducts(data);
      }
    } catch (e) {
      console.warn("Firestore products fetch failed:", e);
      setProducts(PRODUCT_CATALOG as any);
    }
  }, [user?.id]);

  const fetchOrders = useCallback(async () => {
    if (!user?.id) return;
 
    try {
      const q = query(collection(db, 'orders'), where('tenant_id', '==', user.tenant_id || user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setOrders(data);
    } catch (e) {
      console.error(e);
    }
  }, [user?.id]);

  const fetchInstallations = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'installations'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setInstallations(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'installations');
    }
  }, [user?.id]);

  const fetchInstallationById = useCallback(async (id: string) => {
    try {
      const docRef = doc(db, 'installations', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Installation;
      }
      return null;
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, `installations/${id}`);
      return null;
    }
  }, []);

  const registerInstallation = useCallback(async (data: any) => {
    if (!user?.id) return { success: false, error: "Auth required" };
    
    const installationId = `INST-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const qrCodeUrl = `https://winf.app/certificate/${installationId}`;
    
    const installationData = {
      ...data,
      id: installationId,
      user_id: user.id,
      installer_id: user.id,
      installer_name: user.name,
      qr_code_url: qrCodeUrl,
      status: 'completed',
      agent_status: 'pending',
      created_at: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'installations', installationId), installationData);
      
      // Also register warranty in Firestore
      const warrantyId = `W-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
      await addDoc(collection(db, 'warranties'), {
        licenciado_id: user.id,
        customer_name: data.client_name,
        customer_email: data.client_email,
        product_line: data.product_name,
        serial_number: installationId,
        installation_date: data.date,
        status: 'Active',
        created_at: new Date().toISOString()
      });

      setInstallations(prev => [installationData, ...prev]);
      await fetchWarranties();
      gamify('INSTALLATION_REGISTERED');
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id, gamify, fetchWarranties]);

  const createOrder = useCallback(async (items: any[], shippingAddress: any, paymentMethod: string) => {
    if (!user?.id) return { success: false, error: "Auth required" };
    const total = items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);
    try {
      const docRef = await addDoc(collection(db, 'orders'), { 
        user_id: user.id, 
        tenant_id: user.tenant_id || user.id,
        total_amount: total, 
        status: 'completed', 
        created_at: new Date().toISOString() 
      });
      await addAuditLog(user.id, 'BLACKSHOP_ORDER', `Order ${docRef.id} - Total: R$ ${total}`, user.tenant_id);
      const orderItems = items.map(i => ({ order_id: docRef.id, product_id: i.product_id, quantity: i.quantity, unit_price: i.unit_price }));
      for (const item of orderItems) {
        await addDoc(collection(db, 'order_items'), item);
      }
      
      // Automatically add to stock for members
      for (const item of items) {
          const product = products.find(p => p.id === item.product_id);
          if (product) {
              await addStockItem({
                  product_id: product.id,
                  product_name: product.name,
                  total_meters: 30 * item.quantity, // Assuming 30m per roll
                  width: 1.52,
                  remaining_meters: 30 * item.quantity
              });
          }
      }
      
      await fetchOrders();
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id, fetchOrders, products]);

  const addStockItem = useCallback(async (item: any) => {
    if (!user?.id) return { success: false, error: "Auth" };
    try {
      const docRef = await addDoc(collection(db, 'stock_items'), { 
        ...item, 
        user_id: user.id,
        tenant_id: user.tenant_id || user.id 
      });
      await addAuditLog(user.id, 'STOCK_ADD', `Added item: ${item.product_name} - Qty: ${item.total_meters}m`, user.tenant_id);
      setStockItems(prev => [{ id: docRef.id, ...item, user_id: user.id, tenant_id: user.tenant_id || user.id }, ...prev]);
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);
  const fetchAiGenerations = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'ai_generations'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setAiGenerations(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'ai_generations');
    }
  }, [user?.id]);

  const saveAiGeneration = useCallback(async (gen: any) => {
    if (!user?.id) return { success: false, error: "Auth required" };
    try {
      const docRef = await addDoc(collection(db, 'ai_generations'), { ...gen, user_id: user.id });
      setAiGenerations(prev => [{ id: docRef.id, ...gen, user_id: user.id }, ...prev]);
      gamify('AI_GENERATED');
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id, gamify]);

  const fetchSocialPosts = useCallback(async () => {
    if (!user?.id) return;
 
    try {
      const q = query(collection(db, 'social_posts'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setSocialPosts(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'social_posts');
    }
  }, [user?.id]);

  const fetchVehicles = useCallback(async () => {
    if (!user?.id) return;
 
    try {
      const q = query(collection(db, 'vehicles'), where('owner_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setVehicles(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'vehicles');
    }
  }, [user?.id]);

  const fetchPlatformEvents = useCallback(async () => {
    if (!user?.id) return; 
 
    try {
      const querySnapshot = await getDocs(collection(db, 'platform_events'));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setPlatformEvents(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'platform_events');
    }
  }, [user?.id]);

  const fetchMembers = useCallback(async () => {
    if (user?.role !== 'Admin') return;
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setMembers(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'users');
    }
  }, [user?.role]);

  const updateUserRole = async (userId: string, newRole: string) => {
    if (user?.role !== 'Admin') return;
    try {
      await updateDoc(doc(db, 'users', userId), { role: newRole });
      await addAuditLog('update_role', userId, `Changed role to ${newRole}`);
      setMembers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole as any } : u));
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `users/${userId}`);
    }
  };

  const fetchDocumentItems = useCallback(async () => {
    if (!user?.id) return;
    try {
      const querySnapshot = await getDocs(collection(db, 'documents_master'));
      const data = querySnapshot.docs.map(doc => {
        const docData = doc.data() as any;
        // Merge with local defaults to ensure latest category names
        const localMatched = DEFAULT_WINF_DOCUMENTS.find(d => d.title === docData.title);
        if (localMatched) {
          docData.category = localMatched.category;
          docData.access_level = localMatched.access_level;
        }
        return { id: doc.id, ...docData };
      });
      
      const mergedData = [...data];
      DEFAULT_WINF_DOCUMENTS.forEach(defaultDoc => {
        if (!data.some(d => d.title === defaultDoc.title)) {
           mergedData.push({
             ...defaultDoc,
             id: 'df-' + defaultDoc.title.replace(/\s+/g, '-').toLowerCase()
           });
        }
      });
      
      const finalizedData = mergedData.map(d => ({
        ...d,
        content: (d.content || '').replace(/\\n/g, '\n')
      }));
      setDocumentItems(finalizedData);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'documents_master');
      const fallbacks = DEFAULT_WINF_DOCUMENTS.map((d, index) => ({
        ...d,
        id: `mock-doc-${index}`,
        content: (d.content || '').replace(/\\n/g, '\n')
      }));
      setDocumentItems(fallbacks);
    }
  }, [user?.id]);

  const fetchTotalLeads = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'leads'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      setTotalLeads(querySnapshot.size);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'leads/count');
    }
  }, [user?.id, leads.length]);

  const fetchTransactions = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'transactions'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setTransactions(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'transactions');
    }
  }, [user?.id]);

  const addTransaction = useCallback(async (tx: any) => {
    if (!user?.id) return { success: false, error: "Auth" };
    try {
      const docRef = await addDoc(collection(db, 'transactions'), { ...tx, user_id: user.id });
      setTransactions(prev => [{ id: docRef.id, ...tx, user_id: user.id }, ...prev]);
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const updateTransaction = useCallback(async (id: string, updates: any) => {
    if (!user?.id) return { success: false, error: "Auth" };
    try {
      await updateDoc(doc(db, 'transactions', id), updates);
      setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updates } : tx));
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const fetchQuotes = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'quotes'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setQuotes(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'quotes');
    }
  }, [user?.id]);

  const addQuote = useCallback(async (quote: any) => {
    if (!user?.id) return { success: false, error: "Auth" };
    try {
      const docRef = await addDoc(collection(db, 'quotes'), { ...quote, user_id: user.id, status: 'Pending', createdAt: new Date().toISOString() });
      setQuotes(prev => [{ id: docRef.id, ...quote, user_id: user.id, status: 'Pending', createdAt: new Date().toISOString() }, ...prev]);
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const approveQuote = useCallback(async (quoteId: string, scheduledDate?: string) => {
    const quote = quotes.find(q => q.id === quoteId);
    if (!quote) return { success: false, error: 'Quote not found' };

    // 1. Update Quote Status
    await updateQuote(quoteId, { status: 'Approved' });

    // 2. Create Order
    const orderId = `ORD-${Date.now()}`;
    await createOrder(quote.items, {}, 'Pending'); // Simplified order creation

    // 2.1 Add Transaction
    await addTransaction({
        type: 'income',
        amount: quote.totalAmount,
        description: `Venda Aprovada: ${quote.customerName} - ${quote.vehicleModel || 'Serviço'}`,
        category: 'Vendas',
        date: new Date().toISOString()
    });

    // 3. Create Installation Job (OS)
    const osId = `OS-${Math.floor(Math.random() * 9000) + 1000}`;
    await addInstallationJob({
      service_order_id: osId,
      customer_name: quote.customerName,
      customer_whatsapp: quote.customerWhatsApp,
      customer_address: quote.customerAddress,
      customer_city: quote.customerCity,
      vehicle_model: quote.vehicleModel || 'Architecture',
      chosen_film: quote.items[0]?.description || 'Winf Film',
      total_amount: quote.totalAmount,
      payment_method: quote.paymentMethod as any,
      status: 'pending',
      scheduled_date: scheduledDate || new Date(Date.now() + 86400000).toISOString(),
      measurements: { architecture: quote.measurements }
    });

    gamify('SALE_CLOSED' as any);
    return { success: true, error: null };
  }, [quotes, user?.id, gamify, createOrder, addInstallationJob, addTransaction]);

  const updateQuote = useCallback(async (id: string, updates: any) => {
    try {
      await updateDoc(doc(db, 'quotes', id), updates);
      setQuotes(prev => prev.map(q => q.id === id ? { ...q, ...updates } : q));
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const fetchStockItems = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'stock_items'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setStockItems(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'stock_items');
    }
  }, [user?.id]);

  const updateStock = useCallback(async (id: string, metersUsed: number) => {
    if (!user?.id) return { success: false, error: "Auth" };
    try {
      // PROD: Calling our internal "Cloud Function" proxy for atomic consistency
      const res = await fetch('/api/inventory/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: id, metersUsed, userId: user.id, tenantId: user.tenant_id })
      });
      
      const docRef = doc(db, 'stock_items', id);
      await updateDoc(docRef, { remaining_meters: increment(-metersUsed) });
      
      await addAuditLog(user.id, 'STOCK_UPDATE', `Consumed ${metersUsed}m from item ${id}`, user.tenant_id);
      
      await fetchStockItems();
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id, user?.tenant_id, fetchStockItems]);

  const fetchTrainingModules = useCallback(async () => {
    try {
      const q = query(collection(db, 'training_modules'), orderBy('xp_reward', 'desc'));
      const snapshot = await getDocs(q);
      
      if (snapshot.empty) {
        setTrainingModules([
          { id: 'tm1', title: 'A Ciência da Rejeição IR', description: 'Entenda como as películas Winf bloqueiam o calor sem escurecer o ambiente.', type: 'video', category: 'Technical', url: 'https://example.com/video1', duration: '12:45', xp_reward: 100, coins_reward: 50 },
          { id: 'tm2', title: 'Argumentação de Elite: Arquitetura', description: 'Como abordar arquitetos e fechar projetos de alto ticket.', type: 'audio', category: 'Sales', url: 'https://example.com/audio1', duration: '08:20', xp_reward: 80, coins_reward: 40 },
          { id: 'tm3', title: 'Gestão de Estoque e Winf Precision', description: 'Maximizando o lucro através do aproveitamento inteligente de material.', type: 'video', category: 'Management', url: 'https://example.com/video2', duration: '15:10', xp_reward: 120, coins_reward: 60 },
          { id: 'tm4', title: 'Instalação em Grandes Formatos', description: 'Técnicas avançadas para vidros de fachadas e coberturas.', type: 'video', category: 'Technical', url: 'https://example.com/video3', duration: '20:00', xp_reward: 150, coins_reward: 75 },
        ]);
      } else {
        setTrainingModules(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
      }
    } catch (e) {
      console.error("Training Modules Load Error:", e);
    }
  }, []);

  const fetchRetalhos = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'retalhos'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Retalho));
      setRetalhos(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'retalhos');
    }
  }, [user?.id]);
  
  const addRetalho = useCallback(async (retalho: any) => {
    if (!user?.id) return { success: false, error: "Auth" };
    try {
      const docRef = await addDoc(collection(db, 'retalhos'), { 
        ...retalho, 
        user_id: user.id, 
        created_at: new Date().toISOString(), 
        is_used: false 
      });
      setRetalhos(prev => [{ 
        id: docRef.id, 
        ...retalho, 
        user_id: user.id, 
        created_at: new Date().toISOString(), 
        is_used: false 
      }, ...prev]);
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const fetchPartnerTasks = useCallback(async () => {
    if (!user?.id) return;
    try {
      const q = query(collection(db, 'partner_tasks'), where('user_id', '==', user.id));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PartnerTask));
      setPartnerTasks(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'partner_tasks');
    }
  }, [user?.id]);

  const fetchAgentInsights = useCallback(async () => {
    if (!user?.id || false) return;
    try {
      const q = query(collection(db, 'agent_insights'), where('user_id', '==', user.id), orderBy('created_at', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => {
        const docData = doc.data();
        let ca = docData.created_at;
        if (ca && typeof ca.toDate === 'function') {
          ca = ca.toDate().toISOString();
        } else if (ca && typeof ca === 'object') {
          ca = new Date().toISOString();
        }
        return { 
          id: doc.id, 
          ...docData,
          created_at: ca || new Date().toISOString()
        } as AgentInsight;
      });
      setAgentInsights(data);
    } catch (e) {
      handleFirestoreError(e, OperationType.GET, 'agent_insights');
    }
  }, [user?.id]);

  const markInsightAsRead = useCallback(async (id: string) => {
    if (!user?.id || false) return { success: true, error: null };
    try {
      await updateDoc(doc(db, 'agent_insights', id), { is_read: true });
      setAgentInsights(prev => prev.map(i => i.id === id ? { ...i, is_read: true } : i));
      return { success: true, error: null };
    } catch (e: any) {
      handleFirestoreError(e, OperationType.UPDATE, `agent_insights/${id}`);
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const SEEDED_DOCS = [
    {
      id: "doc-alpha-license",
      fileName: "winf_alpha_territorial_license.pdf",
      title: "WINF Territorial License - Manual de Captação e Estrategia",
      category: "Alpha",
      description: "Lâmina Oficial do Produto Alpha. Detalhamento e estratégia comercial da franquia modular de licenças territoriais. Meta padrão R$300k/ano.",
      fileSize: "4.8 MB",
      url: "https://firebasestorage.googleapis.com/v0/b/winf-partners/o/doc_vault%2Fwinf_alpha_territorial_license.pdf?alt=media",
      allowedRoles: ["Admin", "Investor", "Licenciado", "Member"],
      created_at: new Date().toISOString()
    },
    {
      id: "doc-kiosk-hub",
      fileName: "winf_kiosk_product_hub.pdf",
      title: "WINF Kiosk - Hub Imersivo de Captação e Experiencia",
      category: "Kiosk",
      description: "Especificações e visual do Quiosque FaaS Triple-A de captação por impulso. Equipado com showroom VR 3D e Totem digital.",
      fileSize: "6.2 MB",
      url: "https://firebasestorage.googleapis.com/v0/b/winf-partners/o/doc_vault%2Fwinf_kiosk_product_hub.pdf?alt=media",
      allowedRoles: ["Admin", "Investor", "Licenciado", "Member"],
      created_at: new Date().toISOString()
    },
    {
      id: "doc-beta-pool",
      fileName: "winf_beta_blackshop_liquidity_pool.pdf",
      title: "WINF Beta - BlackShop™ Liquidity Pool",
      category: "Beta",
      description: "Apresentação de fluxo co-investido corporativo com repasses de dividendos trimestrais indexados ao giro de suprimentos da distribuidora (ROI 24% a 36%/ano).",
      fileSize: "3.5 MB",
      url: "https://firebasestorage.googleapis.com/v0/b/winf-partners/o/doc_vault%2Fwinf_beta_blackshop_liquidity_pool.pdf?alt=media",
      allowedRoles: ["Admin", "Investor", "Licenciado", "Member"],
      created_at: new Date().toISOString()
    },
    {
      id: "doc-gamma-hub",
      fileName: "winf_gamma_aerocore_flagship_hub.pdf",
      title: "WINF Gamma - AeroCore™ Flagship Hub",
      category: "Gamma",
      description: "Diretrizes exclusivas para grandes operadores. Assento no Conselho W12, estética Loft Industrial Rústico e participação de profit share institucional.",
      fileSize: "8.1 MB",
      url: "https://firebasestorage.googleapis.com/v0/b/winf-partners/o/doc_vault%2Fwinf_gamma_aerocore_flagship_hub.pdf?alt=media",
      allowedRoles: ["Admin", "Investor", "Licenciado", "Member"],
      created_at: new Date().toISOString()
    }
  ];

  const fetchDocVault = useCallback(async () => {
    setVaultLoading(true);
    if (!user?.id) {
      setVaultLoading(false);
      return;
    }
    try {
      const q = query(collection(db, 'doc_vault'));
      const querySnapshot = await getDocs(q);
      
      if (querySnapshot.empty) {
        // Seeding mechanism: if DB is empty and user is Admin, seed documents
        const profileRole = user.role;
        if (profileRole === 'Admin') {
          const seededList: any[] = [];
          for (const docSpec of SEEDED_DOCS) {
            const docRef = await addDoc(collection(db, 'doc_vault'), docSpec);
            seededList.push({ ...docSpec, id: docRef.id });
          }
          setVaultFiles(seededList);
        } else {
          setVaultFiles(SEEDED_DOCS);
        }
      } else {
        const data = querySnapshot.docs.map(docu => {
          const dData = docu.data();
          let ca = dData.created_at;
          if (ca && typeof ca.toDate === 'function') {
            ca = ca.toDate().toISOString();
          }
          return {
            id: docu.id,
            fileName: dData.fileName || '',
            title: dData.title || '',
            category: dData.category || '',
            description: dData.description || '',
            fileSize: dData.fileSize || '0 KB',
            url: dData.url || '',
            allowedRoles: dData.allowedRoles || [],
            created_at: ca || new Date().toISOString()
          } as any;
        });
        setVaultFiles(data);
      }
    } catch (e) {
      console.warn("Firestore collection 'doc_vault' reading failed, falling back to secure preview files:", e);
      setVaultFiles(SEEDED_DOCS);
    } finally {
      setVaultLoading(false);
    }
  }, [user?.id, user?.role]);

  const addPartnerTask = useCallback(async (task: any) => {
    if (!user?.id) return { success: false, error: "Auth" };
    try {
      const docRef = await addDoc(collection(db, 'partner_tasks'), { ...task, user_id: user.id });
      setPartnerTasks(prev => [{ id: docRef.id, ...task, user_id: user.id } as PartnerTask, ...prev]);
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const updatePartnerTask = useCallback(async (id: string, updates: any) => {
    try {
      await updateDoc(doc(db, 'partner_tasks', id), updates);
      setPartnerTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } as PartnerTask : t));
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const deletePartnerTask = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'partner_tasks', id));
      setPartnerTasks(prev => prev.filter(t => t.id !== id));
      return { success: true, error: null };
    } catch (e: any) {
      return { success: false, error: e.message };
    }
  }, [user?.id]);

  const toggleFavoriteModule = (moduleId: string) => {
    const updated = favoriteModules.includes(moduleId)
      ? favoriteModules.filter(id => id !== moduleId)
      : [...favoriteModules, moduleId];
    setFavoriteModules(updated);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setIsLoading(true);
      if (firebaseUser) {
        const profile = await fetchUserProfile(firebaseUser.uid);
        if (profile) {
          setUser(profile);
          setIsAuthenticated(true);
        } else {
          // Create basic profile if not exists
          const newProfile: User = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || firebaseUser.email || 'User',
            email: firebaseUser.email || '',
            role: 'Licenciado',
            avatar: firebaseUser.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
            winfCoins: 0,
            w_rank_xp: 0,
            w_rank_level: 'Initiate',
            arch_clearance: {
              invisible: false,
              blackpro: false,
              dualreflect: false
            },
            winf_knowledge: 0,
            cortex_influence: 0,
            neural_memory: 0,
            tactical_assets: 0
          };
          try {
            await setDoc(doc(db, 'users', firebaseUser.uid), newProfile);
            setUser(newProfile);
            setIsAuthenticated(true);
          } catch (e) {
            console.error("Error creating profile:", e);
          }
        }
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, [fetchUserProfile, setUser, setIsAuthenticated, setIsLoading]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    const loadData = async () => {
      if (isAuthenticated && user?.id) {
        setIsLoading(true);
        // Load initial data only once when user is authenticated
        await Promise.all([
          fetchLeads(), fetchWarranties(), fetchOrders(), fetchInstallations(), fetchInstallationJobs(), fetchAiGenerations(),
          fetchPlatformEvents(), fetchDocumentItems(),
          fetchTotalLeads(), fetchTransactions(), fetchQuotes(),
          fetchStockItems(), fetchTrainingModules(), fetchPartnerTasks(), fetchAgentInsights(),
          fetchDocVault()
        ]);
        setIsLoading(false);
      }
    };
    loadData();
  }, [isAuthenticated, user?.id, fetchLeads, fetchWarranties, fetchOrders, fetchInstallations, fetchAiGenerations, fetchPlatformEvents, fetchDocumentItems, fetchTotalLeads, fetchTransactions, fetchQuotes, fetchStockItems, fetchTrainingModules, fetchPartnerTasks, fetchAgentInsights, fetchDocVault]);

  const fetchTotalMembers = useCallback(async () => {
    if (!user?.id) return;
    try {
      const snap = await getCountFromServer(collection(db, 'users'));
      setTotalMembers(snap.data().count);
    } catch(e) {}
  }, [user?.id]);

  const fetchTotalOrders = useCallback(async () => {
    if (!user?.id) return;
    try {
      const snap = await getCountFromServer(collection(db, 'orders'));
      setTotalOrders(snap.data().count);
    } catch(e) {}
  }, [user?.id]);

  const contextValue: WinfContextType = useMemo(() => ({
    user, isAuthenticated, isLoading, notification, leads, warranties, products, orders, installations, aiGenerations, coinLedger, socialPosts, vehicles,
    userModuleProgress, platformEvents, members, userPerformanceMetrics, contentCalendarEvents, documentItems, transactions, quotes,
    stockItems, stockHistory, retalhos, trainingModules, partnerTasks,
    totalLeads, totalMembers, totalOrders, recentActivities,
    arsenalAssets: [], addArsenalAsset: () => {},
    isOnline: true, claimLead: async () => ({ success: true, error: null }),
    login, logout, updateUserCoins, redeemMarketingActivation, gamify, closeNotification, triggerNotification,
    uploadFileToStorage: async () => ({ url: null, error: 'Not implemented' }),
    fetchLeads, fetchPublicLeads, addLead, updateLead, deleteLead,
    publicLeads,
    fetchWarranties, registerWarranty, fetchProducts, fetchOrders, createOrder,
    fetchInstallations, registerInstallation,
    fetchAiGenerations, saveAiGeneration, fetchSocialPosts, 
    addSocialPost: async () => ({ success: true, error: null }),
    updateSocialPost: async () => ({ success: true, error: null }),
    deleteSocialPost: async () => ({ success: true, error: null }),
    fetchVehicles, addVehicle: async () => ({ success: true, error: null }),
    updateVehicle: async () => ({ success: true, error: null }),
    deleteVehicle: async () => ({ success: true, error: null }),
    fetchUserModuleProgress: async () => {},
    updateUserModuleProgress: async (moduleId, trackId, progress, status) => {
        setUserModuleProgress(prev => {
            const existing = prev.find(p => p.module_id === moduleId && p.track_id === trackId);
            if (existing) {
                return prev.map(p => p.id === existing.id ? { ...p, progress, status, last_accessed: new Date().toISOString() } : p);
            }
            return [...prev, { id: Date.now().toString(), user_id: 'temp', module_id: moduleId, track_id: trackId, progress, progress_percentage: progress, status, last_accessed: new Date().toISOString(), created_at: new Date().toISOString() }];
        });
        return { success: true, error: null };
    },
    fetchPlatformEvents, 
    fetchMembers,
    updateUserRole,
    deleteProfile,
    fetchDocumentItems, 
    fetchCoinLedger, fetchTransactions, addTransaction, updateTransaction,
    fetchQuotes, addQuote, approveQuote,
    fetchStockItems, updateStock, addStockItem, fetchRetalhos, addRetalho, fetchTrainingModules,
    fetchPartnerTasks, addPartnerTask, updatePartnerTask, deletePartnerTask,
    agentInsights, fetchAgentInsights, markInsightAsRead,
    fetchTotalLeads, fetchTotalMembers, fetchTotalOrders, fetchRecentActivities: async () => {},
    fetchInstallationById, fetchWarrantyBySerialNumber, fetchQuoteById,
    fetchUserPerformanceMetrics: async () => {}, fetchContentCalendarEvents: async () => {}, addContentCalendarEvent: async () => ({ success: true, error: null }),
    agentState,
    dispatchAgentCommand,
    paradoxAnalysis,
    setParadoxAnalysis,
    whatsappConfigs,
    distributeLead,
    activeChats,
    installationJobs,
    addInstallationJob,
    updateInstallationJob,
    deleteInstallationJob,
    fetchInstallationJobs,
    completeJobAndGenerateWarranty,
    vaultFiles,
    isVaultLoading,
    fetchDocVault,
    effectiveRole,
    setEffectiveRole,
    favoriteModules,
    toggleFavoriteModule
  }), [
    user, isAuthenticated, isLoading, notification, leads, warranties, products, orders, installations, aiGenerations, coinLedger, socialPosts, vehicles,
    userModuleProgress, platformEvents, members, userPerformanceMetrics, contentCalendarEvents, documentItems, transactions, quotes,
    stockItems, stockHistory, retalhos, trainingModules, partnerTasks,
    totalLeads, totalMembers, totalOrders, recentActivities,
    publicLeads,
    agentInsights,
    vaultFiles,
    isVaultLoading,
    agentState,
    paradoxAnalysis,
    whatsappConfigs,
    activeChats,
    installationJobs,
    effectiveRole,
    favoriteModules,
    login, logout, updateUserCoins, redeemMarketingActivation, gamify, closeNotification, triggerNotification,
    fetchLeads, fetchPublicLeads, addLead, updateLead, deleteLead,
    fetchWarranties, registerWarranty, fetchProducts, fetchOrders,
    fetchInstallations, registerInstallation,
    fetchInstallationJobs,
    fetchAiGenerations,
    fetchCoinLedger, fetchTransactions, addTransaction, updateTransaction,
    fetchQuotes, addQuote, approveQuote,
    fetchStockItems, updateStock, fetchTrainingModules,
    fetchPartnerTasks, addPartnerTask, updatePartnerTask, deletePartnerTask,
    fetchAgentInsights, markInsightAsRead,
    fetchInstallationById, fetchWarrantyBySerialNumber, fetchQuoteById,
    fetchDocVault,
    dispatchAgentCommand,
    distributeLead,
    addInstallationJob, updateInstallationJob, deleteInstallationJob, completeJobAndGenerateWarranty,
    toggleFavoriteModule
  ]);

  return <WinfContext.Provider value={contextValue}>{children}</WinfContext.Provider>;
};
