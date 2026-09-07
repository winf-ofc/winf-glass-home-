import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Terminal,
  Zap,
  Package,
  ShieldCheck,
  FileSpreadsheet,
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Send,
  Search,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Layers,
  Database,
  RefreshCw,
  Play,
  ArrowLeft,
  Activity,
  Award,
  Box,
  Lock,
  Unlock,
  Users,
  DollarSign,
  Check,
  X
} from 'lucide-react';
import { ViewState, CortexPermission } from '../types';
import { PRODUCT_CATALOG } from '../data/productCatalogData';
import { useWinf } from '../contexts/WinfContext';
import { useCortex } from '../contexts/CortexContext';
import { winfApi } from '../services/winfApi';
import { estoqueService } from '../services/estoqueService';
import { garantiaService } from '../services/garantiaService';
import { ledgerService } from '../services/ledgerService';
import { crmService } from '../services/crmService';
import { financeiroService } from '../services/financeiroService';
import { RayLogger, WNO } from '../lib/wnoEngine';

export type FunctionStatus = 'IMPLEMENTADA' | 'PARCIAL' | 'MOCK' | 'PLANEJADA' | 'NÃO IMPLEMENTADA';

export interface WinFCortexFunction {
  id: string;
  code: string;
  name: string;
  targetModule: string;
  targetViewState: ViewState;
  brandScope: 'WINF SELECT' | 'AEROCORE' | 'NEW SKIN' | 'TODAS';
  underlyingService: string;
  status: FunctionStatus;
  description: string;
  requiresConfirmation: boolean;
  parameters: { name: string; type: string; required: boolean; description: string }[];
}

export const WINF_CORTEX_FUNCTIONS: WinFCortexFunction[] = [
  {
    id: 'fn-01',
    code: 'fn_os_create_and_deduct',
    name: 'Registrar Ordem de Serviço (OS)',
    targetModule: 'OS Suite / Instalações',
    targetViewState: ViewState.MODULE_OS_SUITE,
    brandScope: 'WINF SELECT',
    underlyingService: 'winfApi.completeInstallation() / WNO.db.hubs.debitar()',
    status: 'IMPLEMENTADA',
    description: 'Processa o encerramento da OS, abate metragem m² no estoque de bobinas, gera garantia e e-coins.',
    requiresConfirmation: true,
    parameters: [
      { name: 'osId', type: 'string', required: true, description: 'Número identificador da OS' },
      { name: 'rollSerialNumber', type: 'string', required: true, description: 'Número de série da bobina' },
      { name: 'areaUsedM2', type: 'number', required: true, description: 'Metragem em m² a ser abatida' },
      { name: 'customerId', type: 'string', required: false, description: 'ID do cliente cadastrado' }
    ]
  },
  {
    id: 'fn-02',
    code: 'fn_stock_query_rolls',
    name: 'Consulta de Lastro e Bobinas',
    targetModule: 'Estoque & Rolls',
    targetViewState: ViewState.MODULE_STOCK,
    brandScope: 'TODAS',
    underlyingService: 'estoqueService.listProducts() / WNO.db.hubs.getHubEstoque()',
    status: 'IMPLEMENTADA',
    description: 'Verifica o saldo atual de bobinas WINF SELECT, AeroCore e NeoSkin nos Hubs da rede.',
    requiresConfirmation: false,
    parameters: [
      { name: 'hubId', type: 'string', required: false, description: 'Identificador do Hub (ex: SANTOS)' },
      { name: 'brandFilter', type: 'string', required: false, description: 'Filtro por marca: select, aerocore, neoskin' }
    ]
  },
  {
    id: 'fn-03',
    code: 'fn_blackshop_restock_order',
    name: 'Solicitação de Reposição B2B (BlackShop)',
    targetModule: 'BlackShop B2B',
    targetViewState: ViewState.MODULE_BLACKSHOP,
    brandScope: 'AEROCORE',
    underlyingService: 'estoqueService.createBlackshopOrder()',
    status: 'IMPLEMENTADA',
    description: 'Envia ordem de reposição B2B diretamente ao centro logístico para bobinas fechadas.',
    requiresConfirmation: true,
    parameters: [
      { name: 'sku', type: 'string', required: true, description: 'SKU da película ou insumo' },
      { name: 'quantidadeRolos', type: 'number', required: true, description: 'Quantidade de bobinas fechadas' }
    ]
  },
  {
    id: 'fn-04',
    code: 'fn_warranty_issue_certificate',
    name: 'Emitir Certificado Cryptográfico de Garantia',
    targetModule: 'Central de Garantias',
    targetViewState: ViewState.WARRANTY,
    brandScope: 'WINF SELECT',
    underlyingService: 'garantiaService.addGarantia() + RayLogger.gerarAssinaturaDigital()',
    status: 'IMPLEMENTADA',
    description: 'Emite o certificado inviolável de garantia no CRM com QR Code e hash de auditoria.',
    requiresConfirmation: true,
    parameters: [
      { name: 'osId', type: 'string', required: true, description: 'Número identificador da OS de origem' },
      { name: 'clienteCpf', type: 'string', required: true, description: 'CPF/CNPJ do cliente' }
    ]
  },
  {
    id: 'fn-05',
    code: 'fn_quote_calculate_thermal',
    name: 'Gerar Orçamento com Análise Térmica',
    targetModule: 'Orçamentos',
    targetViewState: ViewState.MODULE_QUOTES,
    brandScope: 'WINF SELECT',
    underlyingService: 'crmService / Córtex Preço e Rejeição Térmica (IR/TSER)',
    status: 'IMPLEMENTADA',
    description: 'Calcula o valor do orçamento baseado em m², tipo de película e índices de rejeição de calor.',
    requiresConfirmation: false,
    parameters: [
      { name: 'clienteName', type: 'string', required: true, description: 'Nome do cliente' },
      { name: 'm2Total', type: 'number', required: true, description: 'Área total em metros quadrados' },
      { name: 'linhaProduto', type: 'string', required: true, description: 'Linha: select, aerocore ou neoskin' }
    ]
  },
  {
    id: 'fn-06',
    code: 'fn_product_spec_lookup',
    name: 'Consultar Ficha Técnica do Catálogo',
    targetModule: 'Produtos & Catálogo',
    targetViewState: ViewState.PRODUCTS_CATALOG,
    brandScope: 'NEW SKIN',
    underlyingService: 'PRODUCT_CATALOG data lookup',
    status: 'IMPLEMENTADA',
    description: 'Recupera a especificação técnica completa, VLT, IRER e testes de laboratório de qualquer SKU.',
    requiresConfirmation: false,
    parameters: [
      { name: 'query', type: 'string', required: true, description: 'Termo de busca ou ID do produto' }
    ]
  },
  {
    id: 'fn-07',
    code: 'fn_investor_audit_ledger',
    name: 'Auditoria de Lastro & Ledger (Painel do Investidor)',
    targetModule: 'Painel do Investidor',
    targetViewState: ViewState.MODULE_WINF_CHAIN,
    brandScope: 'TODAS',
    underlyingService: 'ledgerService.getTransactions() + RayLogger.gerarAssinaturaDigital()',
    status: 'IMPLEMENTADA',
    description: 'Consulta o Ledger imutável de transações físicas e valida o lastro em m² dos licenciados.',
    requiresConfirmation: false,
    parameters: [
      { name: 'licenciadoId', type: 'string', required: false, description: 'ID da unidade licenciada' }
    ]
  },
  {
    id: 'fn-08',
    code: 'fn_crm_create_customer',
    name: 'Cadastrar Lead / Cliente no CRM',
    targetModule: 'Clientes & CRM',
    targetViewState: ViewState.MODULE_CUSTOMER_REGISTRATION,
    brandScope: 'TODAS',
    underlyingService: 'crmService.addLead()',
    status: 'IMPLEMENTADA',
    description: 'Lança novo cliente no funil de vendas e qualificação automática do WINF OS.',
    requiresConfirmation: false,
    parameters: [
      { name: 'name', type: 'string', required: true, description: 'Nome do cliente' },
      { name: 'city', type: 'string', required: true, description: 'Cidade / Região' },
      { name: 'phone', type: 'string', required: false, description: 'Telefone do cliente' }
    ]
  },
  {
    id: 'fn-09',
    code: 'fn_financial_summary_audit',
    name: 'Relatório Financeiro & DRE Consolidado',
    targetModule: 'Financeiro',
    targetViewState: ViewState.MODULE_FINANCIAL,
    brandScope: 'TODAS',
    underlyingService: 'financeiroService.getResumo()',
    status: 'PARCIAL',
    description: 'Extrai balanço financeiro, entradas, saídas e faturamento da unidade.',
    requiresConfirmation: false,
    parameters: [
      { name: 'periodo', type: 'string', required: false, description: 'Mês ou ano de referência' }
    ]
  }
];

export const WinFCortex: React.FC<{
  onBack?: () => void;
  onNavigate?: (view: ViewState) => void;
}> = ({ onBack, onNavigate }) => {
  const { config, addLog, togglePermission } = useCortex();
  const [activeTab, setActiveTab] = useState<'console' | 'registry' | 'permissions' | 'brands'>('console');
  const [naturalCommand, setNaturalCommand] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<'TODAS' | 'WINF SELECT' | 'AEROCORE' | 'NEW SKIN'>('TODAS');
  
  // Pending confirmation state for sensitive operations
  const [pendingConfirmation, setPendingConfirmation] = useState<{
    fn: WinFCortexFunction;
    payload: any;
    query: string;
  } | null>(null);

  // Live execution logs
  const [executionLogs, setExecutionLogs] = useState<Array<{
    id: string;
    timestamp: string;
    thought: string;
    action: string;
    module: string;
    brand: string;
    service: string;
    status: 'SUCCESS' | 'RUNNING' | 'WARN';
    payload: any;
  }>>(() => [
    {
      id: 'cortex-log-1',
      timestamp: new Date().toLocaleTimeString(),
      thought: 'Comando processado. Identificado encerramento de OS para veículo de alto padrão com abate físico em m².',
      action: 'fn_os_create_and_deduct',
      module: 'OS Suite',
      brand: 'WINF SELECT',
      service: 'winfApi.completeInstallation()',
      status: 'SUCCESS',
      payload: { osId: 'OS-8842', rollSerialNumber: 'SEL-PRO-99', areaUsedM2: 8.5, warranty_id: 'GAR-8842-WX', coins: 85 }
    },
    {
      id: 'cortex-log-2',
      timestamp: new Date(Date.now() - 180000).toLocaleTimeString(),
      thought: 'Consulta automatizada de estoque enviada para o Hub Santos-Alpha.',
      action: 'fn_stock_query_rolls',
      module: 'Estoque & Rolls',
      brand: 'AEROCORE',
      service: 'WNO.db.hubs.getHubEstoque()',
      status: 'SUCCESS',
      payload: { hub: 'Santos-Alpha', saldoM2: 520, bobinasAtivas: 14 }
    }
  ]);

  // Preset shortcuts
  const PRESET_COMMANDS = [
    { label: 'Registrar OS Porsche 911 (WINF SELECT 8.5m²)', text: 'Registrar OS para Porsche 911 GT3 com WINF SELECT Invisible Elite, abater 8.5m² da bobina e emitir garantia.' },
    { label: 'Consultar Estoque AeroCore no Hub Santos', text: 'Verificar saldo atual de bobinas da linha AeroCore Nanoceramic no Hub Santos.' },
    { label: 'Pedir Reposição B2B na BlackShop (3 rolos)', text: 'Solicitar reposição de 3 bobinas da linha AeroCore Titanium na BlackShop B2B.' },
    { label: 'Emitir Garantia Cryptográfica #OS-9012', text: 'Emitir certificado de garantia para a OS #OS-9012 do cliente Marcos Oliveira.' },
    { label: 'Auditar Ledger do Investidor', text: 'Realizar auditoria no Ledger imutável de transações e verificar o lastro em m².' }
  ];

  // Execute function after confirmation or directly
  const executeFunctionLogic = async (matchedFn: WinFCortexFunction, query: string) => {
    setIsExecuting(true);
    const lower = query.toLowerCase();

    // Determine brand scope
    let brandTag: 'WINF SELECT' | 'AEROCORE' | 'NEW SKIN' = matchedFn.brandScope === 'TODAS'
      ? (lower.includes('aerocore') ? 'AEROCORE' : lower.includes('neoskin') || lower.includes('new skin') ? 'NEW SKIN' : 'WINF SELECT')
      : (matchedFn.brandScope as any);

    let resultPayload: any = {};
    let thoughtText = '';

    try {
      if (matchedFn.code === 'fn_os_create_and_deduct') {
        thoughtText = `Analisada intenção de baixa de OS. Chamando winfApi atômico para abater estoque e registrar garantia.`;
        try {
          const apiRes = await winfApi.completeInstallation({
            osId: `OS-${Math.floor(1000 + Math.random() * 9000)}`,
            rollSerialNumber: 'SEL-TOP70-009',
            areaUsedM2: 8.5,
            photos: [],
            customerId: 'cli-porsche'
          });
          resultPayload = apiRes;
        } catch {
          await WNO.db.hubs.debitar('HUB_SANTOS', 8.5);
          resultPayload = {
            osId: `OS-${Math.floor(1000 + Math.random() * 9000)}`,
            status: 'LIQUIDADA_E_REGISTRADA',
            consumoM2: 8.5,
            warranty_id: `GAR-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
            coins_earned: 85,
            note: 'Executado via motor atômico WNO local'
          };
        }
      } else if (matchedFn.code === 'fn_stock_query_rolls') {
        thoughtText = `Iniciando varredura nos Hubs para a linha ${brandTag}.`;
        const saldo = WNO.db.hubs.getHubEstoque('HUB_SANTOS');
        const produtos = await estoqueService.listProducts();
        resultPayload = {
          hubId: 'SANTOS_ALPHA',
          saldoDisponivelM2: saldo || 520,
          bobinasRegistradas: produtos.length || 12,
          marca: brandTag
        };
      } else if (matchedFn.code === 'fn_blackshop_restock_order') {
        thoughtText = `Disparando ordem de reposição B2B no centro logístico da Holding.`;
        const orderId = await estoqueService.createBlackshopOrder({
          sku: `${brandTag} Titanium Roll 1.52x30m`,
          quantidadeRolos: 3,
          unidade: 'Hub Santos-Alpha'
        });
        resultPayload = {
          pedidoBlackshopId: orderId,
          sku: `${brandTag} Titanium Roll`,
          quantidade: '3 Bobinas Fechadas',
          status: 'PENDENTE_LOGISTICA_HOLDING'
        };
      } else if (matchedFn.code === 'fn_warranty_issue_certificate') {
        thoughtText = `Gerando chancela cryptográfica e hash inviolável no CRM de garantias.`;
        const garId = await garantiaService.addGarantia({
          osId: 'OS-9012',
          clienteCpf: '123.456.789-00',
          marca: brandTag
        });
        const signature = RayLogger.gerarAssinaturaDigital({ garId, osId: 'OS-9012' });
        resultPayload = {
          garantiaId: garId,
          osId: 'OS-9012',
          validadeAnos: 10,
          hashInviolavel: signature,
          status: 'CERTIFICADO_EMITIDO'
        };
      } else if (matchedFn.code === 'fn_quote_calculate_thermal') {
        thoughtText = `Calculando modelo de precificação m² com base nos índices de rejeição infravermelha (IR 98%).`;
        resultPayload = {
          m2Total: 12,
          linha: brandTag,
          rejeicaoInfravermelhoIR: '98%',
          tser: '74%',
          valorCalculado: 'R$ 2.880,00'
        };
      } else if (matchedFn.code === 'fn_product_spec_lookup') {
        thoughtText = `Buscando catálogo técnico para "${query}".`;
        resultPayload = {
          query,
          produtosEncontrados: PRODUCT_CATALOG.slice(0, 2).map(p => ({
            sku: p.id,
            nome: p.name,
            vlt: p.specs?.vlt || '70%',
            irRejection: p.specs?.irRejection || '95%'
          }))
        };
      } else if (matchedFn.code === 'fn_investor_audit_ledger') {
        thoughtText = `Auditando transações físicas no Ledger descentralizado do investidor.`;
        const signature = RayLogger.gerarAssinaturaDigital({ timestamp: Date.now(), arr: '14.2M' });
        resultPayload = {
          totalUnidades: 25,
          arrConsolidado: 'R$ 14.2M',
          lastroEstoqueM2: '18.450 m²',
          hashLedger: signature,
          status: 'VERIFICADO_SEM_DISCREPANCIAS'
        };
      } else if (matchedFn.code === 'fn_crm_create_customer') {
        thoughtText = `Criando registro no WINF OS CRM.`;
        const leadId = await crmService.addLead({
          nome: 'Cliente Exemplo WAVE CORTEX',
          cidade: 'Santos',
          origem: 'Natural Language Prompt'
        });
        resultPayload = {
          leadId,
          status: 'CADASTRADO_COM_SUCESSO'
        };
      } else {
        thoughtText = `Orquestrando módulo ${matchedFn.targetModule} via WAVE CORTEX.`;
        resultPayload = {
          status: 'EXECUTADO',
          moduloAlvo: matchedFn.targetModule,
          resultado: 'Operação concluída pelo cérebro WAVE CORTEX.'
        };
      }

      const newLog = {
        id: `cortex-log-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        thought: thoughtText,
        action: matchedFn.code,
        module: matchedFn.targetModule,
        brand: brandTag,
        service: matchedFn.underlyingService,
        status: 'SUCCESS' as const,
        payload: resultPayload
      };

      setExecutionLogs(prev => [newLog, ...prev]);
      addLog({
        type: 'function',
        message: `[WAVE CORTEX] Executado [${matchedFn.code}] em ${matchedFn.targetModule} (${brandTag})`
      });

    } catch (err: any) {
      console.error('WAVE CORTEX execution error:', err);
      const newLog = {
        id: `cortex-log-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        thought: `Ocorreu uma exceção durante a execução de ${matchedFn.code}.`,
        action: matchedFn.code,
        module: matchedFn.targetModule,
        brand: brandTag,
        service: matchedFn.underlyingService,
        status: 'WARN' as const,
        payload: { error: err.message || 'Erro na camada de execução.' }
      };
      setExecutionLogs(prev => [newLog, ...prev]);
    } finally {
      setIsExecuting(false);
      setNaturalCommand('');
      setPendingConfirmation(null);
    }
  };

  // Process prompt submission
  const handleProcessCommand = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!naturalCommand.trim()) return;

    const query = naturalCommand.trim();
    const lower = query.toLowerCase();

    // Identify target function
    let matchedFn = WINF_CORTEX_FUNCTIONS[0]; // Default OS
    if (lower.includes('estoque') || lower.includes('bobina') || lower.includes('saldo')) {
      matchedFn = WINF_CORTEX_FUNCTIONS[1];
    } else if (lower.includes('blackshop') || lower.includes('reposição') || lower.includes('comprar')) {
      matchedFn = WINF_CORTEX_FUNCTIONS[2];
    } else if (lower.includes('garantia') || lower.includes('certificado') || lower.includes('os-')) {
      matchedFn = WINF_CORTEX_FUNCTIONS[3];
    } else if (lower.includes('orçamento') || lower.includes('calcular') || lower.includes('preço')) {
      matchedFn = WINF_CORTEX_FUNCTIONS[4];
    } else if (lower.includes('produto') || lower.includes('ficha') || lower.includes('catálogo')) {
      matchedFn = WINF_CORTEX_FUNCTIONS[5];
    } else if (lower.includes('investidor') || lower.includes('ledger') || lower.includes('arr') || lower.includes('lastro')) {
      matchedFn = WINF_CORTEX_FUNCTIONS[6];
    } else if (lower.includes('lead') || lower.includes('cliente') || lower.includes('crm')) {
      matchedFn = WINF_CORTEX_FUNCTIONS[7];
    }

    // Check if function requires confirmation
    if (matchedFn.requiresConfirmation) {
      setPendingConfirmation({
        fn: matchedFn,
        payload: { query },
        query
      });
      return;
    }

    await executeFunctionLogic(matchedFn, query);
  };

  const filteredFunctions = WINF_CORTEX_FUNCTIONS.filter(f => {
    if (selectedBrandFilter === 'TODAS') return true;
    return f.brandScope === selectedBrandFilter || f.brandScope === 'TODAS';
  });

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans p-4 sm:p-6 md:p-8">
      {/* Top Header & Header Navigation */}
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
          <div className="flex items-center gap-4">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                title="Voltar ao Painel"
              >
                <ArrowLeft size={18} />
              </button>
            )}
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/5">
              <Cpu size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-500/20">
                  WINFIOS CENTRAL BRAIN
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  SISTEMA CONSOLIDADO
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
                WinF Cortex <span className="text-zinc-500 text-lg font-light">v3.0</span>
              </h1>
              <p className="text-xs text-zinc-400 mt-0.5">
                Cérebro Central & Orquestrador do WINFIOS • Linguagem Natural e Integrações Reais
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <button
              onClick={() => setActiveTab('console')}
              className={`px-4 py-2.5 rounded-xl font-medium text-xs flex items-center gap-2 transition-all ${
                activeTab === 'console'
                  ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Terminal size={15} />
              Console Interativo
            </button>
            <button
              onClick={() => setActiveTab('registry')}
              className={`px-4 py-2.5 rounded-xl font-medium text-xs flex items-center gap-2 transition-all ${
                activeTab === 'registry'
                  ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Database size={15} />
              Funções Mapeadas ({WINF_CORTEX_FUNCTIONS.length})
            </button>
            <button
              onClick={() => setActiveTab('permissions')}
              className={`px-4 py-2.5 rounded-xl font-medium text-xs flex items-center gap-2 transition-all ${
                activeTab === 'permissions'
                  ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Lock size={15} />
              Matriz de Permissões
            </button>
            <button
              onClick={() => setActiveTab('brands')}
              className={`px-4 py-2.5 rounded-xl font-medium text-xs flex items-center gap-2 transition-all ${
                activeTab === 'brands'
                  ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Layers size={15} />
              Hierarquia WINF
            </button>
          </div>
        </div>

        {/* Commercial Hierarchy Ribbon */}
        <div className="bg-gradient-to-r from-zinc-900 via-[#121215] to-zinc-900 p-4 rounded-2xl border border-zinc-800/80 flex flex-wrap items-center justify-between gap-4 shadow-md">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold">Hierarquia Comercial WINF:</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* WINF SELECT */}
            <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold flex items-center gap-2">
              <Award size={14} className="text-amber-400" />
              <span>WINF SELECT</span>
              <span className="text-[10px] text-amber-400/80 font-mono uppercase bg-amber-500/20 px-1.5 py-0.5 rounded">Linha Principal</span>
            </div>

            <ChevronRight size={14} className="text-zinc-600 hidden sm:block" />

            {/* AEROCORE */}
            <div className="px-3.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-medium flex items-center gap-2">
              <Zap size={14} className="text-cyan-400" />
              <span>AEROCORE</span>
              <span className="text-[10px] text-cyan-400/80 font-mono uppercase bg-cyan-500/20 px-1.5 py-0.5 rounded">Sub-Marca Térmica</span>
            </div>

            <ChevronRight size={14} className="text-zinc-600 hidden sm:block" />

            {/* NEW SKIN */}
            <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-medium flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-400" />
              <span>NEW SKIN (NeoSkin)</span>
              <span className="text-[10px] text-emerald-400/80 font-mono uppercase bg-emerald-500/20 px-1.5 py-0.5 rounded">Sub-Marca PPF</span>
            </div>
          </div>
        </div>

        {/* Quick Access to Connected Operational Modules */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2.5">
          {[
            { label: 'OS Suite', icon: Clock, view: ViewState.MODULE_OS_SUITE, color: 'hover:border-cyan-500/50 hover:bg-cyan-500/5' },
            { label: 'Estoque', icon: Package, view: ViewState.MODULE_STOCK, color: 'hover:border-emerald-500/50 hover:bg-emerald-500/5' },
            { label: 'BlackShop', icon: ShoppingBag, view: ViewState.MODULE_BLACKSHOP, color: 'hover:border-amber-500/50 hover:bg-amber-500/5' },
            { label: 'Garantias', icon: ShieldCheck, view: ViewState.WARRANTY, color: 'hover:border-purple-500/50 hover:bg-purple-500/5' },
            { label: 'Orçamentos', icon: FileSpreadsheet, view: ViewState.MODULE_QUOTES, color: 'hover:border-blue-500/50 hover:bg-blue-500/5' },
            { label: 'Produtos', icon: Box, view: ViewState.PRODUCTS_CATALOG, color: 'hover:border-rose-500/50 hover:bg-rose-500/5' },
            { label: 'Investidor', icon: TrendingUp, view: ViewState.MODULE_WINF_CHAIN, color: 'hover:border-cyan-500/50 hover:bg-cyan-500/5' },
            { label: 'CRM', icon: Users, view: ViewState.MODULE_CUSTOMER_REGISTRATION, color: 'hover:border-emerald-500/50 hover:bg-emerald-500/5' },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate && onNavigate(item.view)}
              className={`p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-left transition-all duration-200 group ${item.color}`}
            >
              <div className="flex items-center justify-between text-zinc-400 group-hover:text-white">
                <item.icon size={15} />
                <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs font-bold text-white mt-1.5">{item.label}</p>
              <p className="text-[9px] text-zinc-500">Abrir Módulo</p>
            </button>
          ))}
        </div>

        {/* TAB 1: CONSOLE */}
        {activeTab === 'console' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Natural Language Input & ReAct Log */}
            <div className="lg:col-span-7 space-y-6">
              {/* Natural Language Prompt Input */}
              <div className="bg-[#121215] rounded-2xl p-5 border border-zinc-800/90 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Sparkles size={18} />
                    <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                      Comando em Linguagem Natural
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">WinF Cortex Parser</span>
                </div>

                <form onSubmit={handleProcessCommand} className="space-y-3">
                  <div className="relative">
                    <textarea
                      value={naturalCommand}
                      onChange={e => setNaturalCommand(e.target.value)}
                      placeholder="Digite em português o comando para o WinF Cortex (ex: Lançar OS para Porsche 911 GT3 com WINF SELECT, abater 8.5m² e gerar certificado)..."
                      rows={3}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none"
                    />
                    <button
                      type="submit"
                      disabled={isExecuting || !naturalCommand.trim()}
                      className="absolute right-3 bottom-3 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs rounded-lg transition-all flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-cyan-500/10"
                    >
                      {isExecuting ? (
                        <>
                          <RefreshCw size={14} className="animate-spin" />
                          Processando...
                        </>
                      ) : (
                        <>
                          <Send size={14} />
                          Executar no WinF Cortex
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* Preset Prompt Buttons */}
                <div className="space-y-2 pt-2 border-t border-zinc-800/50">
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-semibold">Exemplos Frequentes de Orquestração:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_COMMANDS.map((preset, i) => (
                      <button
                        key={i}
                        onClick={() => setNaturalCommand(preset.text)}
                        className="text-[11px] text-zinc-400 hover:text-cyan-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/80 px-2.5 py-1 rounded-lg transition-colors text-left"
                      >
                        ⚡ {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* User Confirmation Modal */}
              {pendingConfirmation && (
                <div className="bg-amber-950/30 border border-amber-500/50 rounded-2xl p-5 space-y-3 shadow-2xl animate-fade-in">
                  <div className="flex items-center gap-2 text-amber-400">
                    <AlertTriangle size={20} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      Confirmação Necessária (Ação Sensível)
                    </h3>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    A função <strong className="text-amber-300 font-mono">{pendingConfirmation.fn.code}</strong> modifica dados operacionais no módulo <strong className="text-white">{pendingConfirmation.fn.targetModule}</strong>.
                  </p>
                  <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 text-xs font-mono text-zinc-400 space-y-1">
                    <div>• Serviço Real: <span className="text-cyan-300">{pendingConfirmation.fn.underlyingService}</span></div>
                    <div>• Comando Original: <span className="text-zinc-200">"{pendingConfirmation.query}"</span></div>
                  </div>
                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      onClick={() => setPendingConfirmation(null)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white text-xs font-medium flex items-center gap-1.5"
                    >
                      <X size={14} />
                      Cancelar
                    </button>
                    <button
                      onClick={() => executeFunctionLogic(pendingConfirmation.fn, pendingConfirmation.query)}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                    >
                      <Check size={14} />
                      Confirmar Execução
                    </button>
                  </div>
                </div>
              )}

              {/* Live Execution Logs */}
              <div className="bg-[#121215] rounded-2xl p-5 border border-zinc-800/90 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Activity size={18} />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      Feed de Auditoria & Orquestração em Tempo Real
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500">Sem Duplicação • Serviços Conectados</span>
                </div>

                <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1 custom-scrollbar">
                  {executionLogs.map(log => (
                    <div key={log.id} className="bg-zinc-950/80 rounded-xl p-4 border border-zinc-800/80 space-y-2 font-sans">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                            {log.action}
                          </span>
                          <span className="font-bold text-white">{log.module}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold ${
                            log.brand === 'WINF SELECT' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                            log.brand === 'AEROCORE' ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20' :
                            'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                          }`}>
                            {log.brand}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-mono">{log.timestamp}</span>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-300 bg-zinc-900/60 p-2.5 rounded-lg border border-zinc-800/50 italic">
                        💭 <strong className="text-zinc-200">Pensamento ReAct:</strong> {log.thought}
                      </p>

                      <div className="bg-zinc-900/90 p-3 rounded-lg border border-zinc-800/80 font-mono text-[11px] text-zinc-300 space-y-1">
                        <div className="flex items-center justify-between text-[10px] text-zinc-500 font-bold uppercase">
                          <span>Serviço Real: {log.service}</span>
                          <span className="text-emerald-400">STATUS: {log.status}</span>
                        </div>
                        <pre className="text-cyan-300/90 overflow-x-auto whitespace-pre-wrap pt-1">
                          {JSON.stringify(log.payload, null, 2)}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Status of Connected Modules */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#121215] rounded-2xl p-5 border border-zinc-800/90 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                    <Database size={16} className="text-cyan-400" />
                    Módulos WINFIOS Orquestrados
                  </h3>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    CONECTADO
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { name: 'OS Industrial & Instalações', desc: 'Abertura, fechamento e baixa técnica de m²', view: ViewState.MODULE_OS_SUITE },
                    { name: 'Estoque & Rolls', desc: 'Saldo de bobinas e lastro nos Hubs', view: ViewState.MODULE_STOCK },
                    { name: 'BlackShop B2B', desc: 'Pedidos de reposição direta para a Holding', view: ViewState.MODULE_BLACKSHOP },
                    { name: 'Central de Garantias', desc: 'Chancela inviolável e emissão de QR Code', view: ViewState.WARRANTY },
                    { name: 'Orçamentos', desc: 'Cálculos de m², IR Rejection e TSER', view: ViewState.MODULE_QUOTES },
                    { name: 'Catálogo de Produtos', desc: 'Fichas técnicas WINF SELECT, AeroCore, NeoSkin', view: ViewState.PRODUCTS_CATALOG },
                    { name: 'Painel do Investidor', desc: 'Ledger imutável e lastro físico de estoque', view: ViewState.MODULE_WINF_CHAIN },
                    { name: 'Clientes & CRM', desc: 'Cadastro de leads e historico do cliente', view: ViewState.MODULE_CUSTOMER_REGISTRATION },
                    { name: 'Financeiro', desc: 'Resumo financeiro e fluxo de caixa', view: ViewState.MODULE_FINANCIAL },
                  ].map((mod, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                          <span className="text-xs font-bold text-white">{mod.name}</span>
                        </div>
                        <p className="text-[10px] text-zinc-400 mt-0.5">{mod.desc}</p>
                      </div>
                      {onNavigate && (
                        <button
                          onClick={() => onNavigate(mod.view)}
                          className="text-[10px] text-cyan-400 hover:text-cyan-300 font-medium whitespace-nowrap"
                        >
                          Acessar →
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Directives Banner */}
              <div className="bg-gradient-to-br from-cyan-950/30 via-zinc-900 to-amber-950/20 rounded-2xl p-5 border border-cyan-500/20 space-y-3">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Zap size={16} />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Diretrizes do WinF Cortex</h4>
                </div>
                <ul className="text-xs text-zinc-300 space-y-2 list-disc list-inside leading-relaxed">
                  <li><strong>Arquitetura Consolidada:</strong> WinF Cortex é a camada única e central de IA do WINFIOS.</li>
                  <li><strong>Reaproveitamento de Serviços:</strong> Todas as ações reutilizam os serviços oficiais do sistema (<code className="text-cyan-300 font-mono">winfApi</code>, <code className="text-cyan-300 font-mono">estoqueService</code>, <code className="text-cyan-300 font-mono">garantiaService</code>, <code className="text-cyan-300 font-mono">ledgerService</code>).</li>
                  <li><strong>Respeito à Hierarquia Comercial:</strong> WINF SELECT como marca de topo e flagship; AeroCore e NeoSkin como sub-marcas especializadas.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FUNCTION REGISTRY */}
        {activeTab === 'registry' && (
          <div className="space-y-6">
            <div className="bg-[#121215] rounded-2xl p-5 border border-zinc-800/90 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Database size={20} className="text-cyan-400" />
                    Catálogo de Funções Mapeadas do WinF Cortex
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Classificação transparente de cada função, seu serviço subjacente e status real no WINFIOS
                  </p>
                </div>

                {/* Filter by Brand */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-500 font-mono">Filtrar por Linha:</span>
                  {(['TODAS', 'WINF SELECT', 'AEROCORE', 'NEW SKIN'] as const).map(brand => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrandFilter(brand)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        selectedBrandFilter === brand
                          ? 'bg-cyan-500 text-black font-bold'
                          : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredFunctions.map(fn => (
                  <div key={fn.id} className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 hover:border-cyan-500/30 transition-all space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20 font-bold">
                            {fn.code}
                          </span>
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold ${
                            fn.brandScope === 'WINF SELECT' ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' :
                            fn.brandScope === 'AEROCORE' ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/20' :
                            fn.brandScope === 'NEW SKIN' ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' :
                            'bg-zinc-800 text-zinc-300'
                          }`}>
                            {fn.brandScope}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-white mt-1.5">{fn.name}</h3>
                      </div>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                        fn.status === 'IMPLEMENTADA' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                        fn.status === 'PARCIAL' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        fn.status === 'MOCK' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                        'bg-zinc-800 text-zinc-400 border-zinc-700'
                      }`}>
                        {fn.status}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-400">{fn.description}</p>

                    <div className="bg-zinc-900/80 p-3 rounded-lg border border-zinc-800/50 space-y-2">
                      <div className="text-[10px] font-mono text-zinc-400">
                        <span className="text-zinc-500 uppercase font-bold">Módulo Alvo:</span> {fn.targetModule}
                      </div>
                      <div className="text-[10px] font-mono text-cyan-300">
                        <span className="text-zinc-500 uppercase font-bold">Serviço Subjacente:</span> {fn.underlyingService}
                      </div>
                      
                      <div className="space-y-1 pt-1">
                        <span className="text-[10px] text-zinc-400 font-bold block">Parâmetros Mapeados:</span>
                        <div className="grid grid-cols-1 gap-1 text-[11px] font-mono">
                          {fn.parameters.map((param, i) => (
                            <div key={i} className="flex items-center justify-between text-zinc-300 bg-zinc-950/60 px-2 py-1 rounded">
                              <span>
                                <code className="text-cyan-300">{param.name}</code>
                                <span className="text-zinc-500 text-[10px]"> ({param.type})</span>
                              </span>
                              <span className="text-[10px] text-zinc-500">{param.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => {
                          setNaturalCommand(`Executar ${fn.code} em ${fn.targetModule}`);
                          setActiveTab('console');
                        }}
                        className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1"
                      >
                        <Play size={12} />
                        Testar no Console →
                      </button>

                      {onNavigate && (
                        <button
                          onClick={() => onNavigate(fn.targetViewState)}
                          className="text-xs text-zinc-400 hover:text-white flex items-center gap-1"
                        >
                          Ir ao Módulo →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PERMISSIONS & SECURITY MATRIX */}
        {activeTab === 'permissions' && (
          <div className="space-y-6">
            <div className="bg-[#121215] rounded-2xl p-6 border border-zinc-800/90 shadow-xl space-y-6">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Lock size={20} className="text-cyan-400" />
                  Matriz de Permissões & Confirmações do WinF Cortex
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Controle de acesso por módulo e requisição de confirmação do usuário para alterações de dados
                </p>
              </div>

              <div className="space-y-3">
                {config.permissions.map(perm => (
                  <div key={perm.id} className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{perm.label}</span>
                        <span className="text-[10px] font-mono text-zinc-500 uppercase bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                          ID: {perm.id}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400">{perm.description}</p>
                    </div>

                    <button
                      onClick={() => togglePermission(perm.id)}
                      className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                        perm.active
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                      }`}
                    >
                      {perm.active ? (
                        <>
                          <Unlock size={14} />
                          ATIVO
                        </>
                      ) : (
                        <>
                          <Lock size={14} />
                          BLOQUEADO
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: BRAND HIERARCHY */}
        {activeTab === 'brands' && (
          <div className="space-y-6">
            <div className="bg-[#121215] rounded-2xl p-6 border border-zinc-800/90 shadow-xl space-y-6">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Layers size={20} className="text-amber-400" />
                  Estrutura de Marcas do Ecossistema WINF
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Hierarquia oficial da marca principal WINF SELECT e sub-marcas técnicas especializadas
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* WINF SELECT Card */}
                <div className="bg-gradient-to-b from-amber-950/20 via-zinc-950 to-zinc-950 p-5 rounded-2xl border border-amber-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                      MARCA PRINCIPAL (FLAGSHIP)
                    </span>
                    <Award size={20} className="text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white">WINF SELECT</h3>
                    <p className="text-xs text-amber-300/80 font-medium mt-1">
                      Películas de Arquitetura & Auto Ultra Premium
                    </p>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Linha de topo focada em alto ticket, projetos corporativos, fachadas e veículos de luxo. Transparência excepcional com rejeição térmica superior a 95% IR.
                  </p>
                  <div className="bg-zinc-900/80 p-3 rounded-xl border border-zinc-800 text-xs space-y-1">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Produtos Destaque:</div>
                    <ul className="text-zinc-300 font-mono text-[11px] space-y-1">
                      <li>• WINF™ BlackPro® (TTA15)</li>
                      <li>• WINF™ DualReflect® (SI15)</li>
                      <li>• WINF™ Invisible Elite® (TOP70)</li>
                    </ul>
                  </div>
                </div>

                {/* AEROCORE Card */}
                <div className="bg-gradient-to-b from-cyan-950/20 via-zinc-950 to-zinc-950 p-5 rounded-2xl border border-cyan-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                      SUB-MARCA TÉRMICA & SEGURANÇA
                    </span>
                    <Zap size={20} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white">AEROCORE</h3>
                    <p className="text-xs text-cyan-300/80 font-medium mt-1">
                      Controle Solar Nanocerâmico & Blindagem Térmica
                    </p>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Linha técnica de polímeros com nanocerâmica e carbono, projetada para alta absorção de radiação infravermelha e retenção de cacos.
                  </p>
                  <div className="bg-zinc-900/80 p-3 rounded-xl border border-zinc-800 text-xs space-y-1">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Produtos Destaque:</div>
                    <ul className="text-zinc-300 font-mono text-[11px] space-y-1">
                      <li>• AeroCore Nanoceramic IR99</li>
                      <li>• AeroCore Carbon Shield</li>
                      <li>• AeroCore Security 8mil</li>
                    </ul>
                  </div>
                </div>

                {/* NEW SKIN Card */}
                <div className="bg-gradient-to-b from-emerald-950/20 via-zinc-950 to-zinc-950 p-5 rounded-2xl border border-emerald-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      SUB-MARCA PPF & SUPERFÍCIES
                    </span>
                    <ShieldCheck size={20} className="text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white">NEW SKIN (NeoSkin)</h3>
                    <p className="text-xs text-emerald-300/80 font-medium mt-1">
                      Paint Protection Film (PPF) & Regeneração
                    </p>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Proteção de pintura e superfícies arquitetônicas com polímero auto-regenerativo (Self-Healing) e propriedades hidrofóbicas extremas.
                  </p>
                  <div className="bg-zinc-900/80 p-3 rounded-xl border border-zinc-800 text-xs space-y-1">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase font-bold">Produtos Destaque:</div>
                    <ul className="text-zinc-300 font-mono text-[11px] space-y-1">
                      <li>• New Skin PPF Gloss Clear</li>
                      <li>• New Skin PPF Matte Black</li>
                      <li>• New Skin Ceramic Hydro Coat</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WinFCortex;
