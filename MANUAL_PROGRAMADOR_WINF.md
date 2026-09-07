# MANUAL DE CONTINUIDADE E REPASSE (HANDOFF TÉCNICO V1.0)
## UMA EXPLICAÇÃO SIMPLES E OBJETIVA PARA QUEM VAI ASSUMIR A PLATAFORMA

---

### 📝 PARA O NOVO PROGRAMADOR (LEIA ISSO PRIMEIRO)

Olá! Bem-vindo à **WINF Partners / Winf OS**.

Imagine que nossa plataforma é um mega shopping center altamente tecnológico. 
- A "planta do prédio", a "fachada de vidro escuro e luxuoso" e a "estrutura metálica" (o código visual já construído em **React, TypeScript, Vite e Tailwind CSS**) já estão 100% de pé.
- As "salas" (os módulos no dashboard, Hub do Arquiteto, Portal do Franqueado, etc.) já existem e estão decoradas visualmente com nossa identidade.
- O "sistema de câmeras de segurança" e as "portas com senha" (a conexão com o **Google Firebase / Firestore e Firebase Authentication**) também já existem na fundação do código.

**O seu trabalho não é demolir nada ou construir do zero.** 
O seu trabalho agora foca no "Back-end as a Service" e integração de dados. É "conectar os encanamentos e a fiação" dessas salas para que as coisas funcionem direitinho no banco de dados, e garantir que tudo ocorra sem quebrar nenhum layout existente. 

Toda a aparência da plataforma possui uma estética **Cyberpunk/Luxo Profundo** (Monocromático, Preto, Vermelho Neon) e um código bem desenhado. Seu trabalho deve preservar isso zelosamente.

---

### ⚙️ CRONOGRAMA DE EXECUÇÃO: AS 5 ETAPAS (PASSO A PASSO)

O trabalho está dividido em 5 Fases, estruturadas cronologicamente.

#### 📅 Sprint 1 – Estruturação e Autenticação
*Objetivo: Firmar o alicerce da aplicação com ênfase na identidade dos usuários que entrarão na plataforma.*
*   Configuração do ambiente de desenvolvimento.
*   Validação da estrutura existente.
*   Configuração das variáveis de ambiente (`.env`).
*   Integração completa com Firebase Authentication.
*   Implementação do fluxo de login e validação.
*   Persistência de sessão (garantir que o usuário não deslogue sem motivo).
*   Controle inicial de usuários autenticados e rotas protegidas no React.

#### 📅 Sprint 2 – Integração dos Dados
*Objetivo: Substituir os preenchimentos "mock" no front-end por conexões dinâmicas diretas ao banco de dados e arquivos reais.*
*   Integração do banco de dados Firestore.
*   Conexão dos formulários visuais (contato, agendamentos, captação) ao banco de dados.
*   Criação das operações CRUD de cadastro e consulta.
*   Integração do módulo Arsenal de Documentos (puxar os Manuais e PDFs diretos do banco).
*   Conexão com Firebase Storage para upload/download real de PDFs, manuais e mídia.
*   Remoção dos dados de demonstração estáticos dos módulos e componentes priorizados.

#### 📅 Sprint 3 – Hub de Licenciados e Responsividade
*Objetivo: Garantir o funcionamento e a fluidez do Portal principal, além de refinar a estética que não pode ser comprometida.*
*   Integração completa e dinâmica do Hub de Licenciados (puxando as métricas e progressos de cada usuário).
*   Ajustes de exibição dinâmica de dados (tabelas, contadores, rank e módulos).
*   Revisão minuciosa de componentes mobile via Tailwind.
*   Correções de layout responsivo (nada deve quebrar em telas menores, margens devem se adaptar).
*   Ajustes de navegação e experiência do usuário contínua (Frammer Motion, transições suaves).
*   Padronização visual dos novos componentes utilizando o sistema de design Cyberpunk / Monocromático da WINF.

#### 📅 Sprint 4 – Segurança, Homologação e Deploy
*Objetivo: Blindar o sistema contra invasões comuns e preparar a versão final para estar no ar (Produção).*
*   Implementação das regras estruturadas de acesso por perfil (`user`, `admin`, `superadmin`).
*   Proteção sólida das áreas administrativas (menus devem ocultar as funções perigosas).
*   Configuração de regras de segurança rigorosas no Firestore (Firebase Security Rules).
*   Testes finais de navegação, roteamento e permissões na visão de diferentes cargos.
*   Correções de inconsistências ou pequenos "bugs" resultantes das Sprints anteriores.
*   Build de produção imaculado sem erros (`npm run build`).
*   Deploy da aplicação no ambiente oficial escolhido (Vercel, Cloud Run ou Firebase Hosting).
*   Validação completa pós-publicação com a equipe.

---

### 🛡️ A REGRA DE OURO (LEI MAGNA DA WINF)

Caro(a) Engenheiro(a) de Software. O maior cuidado que você deve ter conosco não é com lógicas brutas ou complexidades obscuras, **é cuidar ativamente da nossa estética.** 

Nenhum "botão padrão azul" ou "tela genérica base" é permitida neste ecossistema.
A nossa identidade repousa na cor Preta (`bg-black`), variações de Cinza Charuto muito escuro (`bg-[#131111]`, `bg-[#181111]`), traços minimalistas em branco translúcido (`border-white/10`) e "highlights" em **Vermelho Neon** (`red-500` e derivados), e ícones do **Lucide-React**.

Se precisar de um elemento novo na tela (um calendário, um Pop-up/Modal, um check-box), certifique-se de usar Tailwind e herdar essa mesma classe visual de alto nível. Uma interface torta ou com janelas brancas cegas destruirá o posicionamento da marca, então trate a UI como vidro de máxima clareza.

Bom trabalho. 
*Atenciosamente, Holding WINF Partners.*
