## 🚀 Marketplace API — Backend Ultra Pleno (NestJS + Prisma)

API moderna, modular e escalável desenvolvida com NestJS, TypeScript e Prisma ORM, representando um ecossistema completo de marketplace com vendedores, compradores, produtos, carrinhas e sistema de pagamentos.

## 🧠 Visão Geral

Este projeto representa o backend de um sistema de marketplace completo, capaz de gerir:

# Vendedores e seus produtos
# Compradores e seus pedidos
# Carrinhas responsáveis pelas entregas
# Pagamentos e transações
# Autenticação segura com controle de acesso baseado em papéis

## 🚀 Tecnologias

- NestJS
- Prisma ORM
- SQLite Banco local rápido para desenvolvimento
- JWT (autenticação)
- Scallar (documentação)

## 📦 Funcionalidades

- Cadastro e login de usuários
- CRUD de produtos
- Autorização por usuário
- Simulação de checkout com atualização de status


## ⚙️ Funcionalidades Principais
Autenticação e Autorização
Registro e login de vendedores, compradores e admins
JWT Access + Refresh Token
Controle de acesso por papéis (roles)
Guards personalizados (AuthGuard, RolesGuard)
# 📦 Produtos e Catálogo
CRUD completo de produtos
Sistema de categorias
Filtros por preço , nome , descrição e categoria
# 🧍‍♂️ Vendedores
Lista  de produtos
Lista de vendas
Lista de compras

# 🧑‍💼 Compradores
Wishlist (favoritos)
Histórico de compras
Preferência de pagamento
Sistema de pontos e fidelidade
Localização para entregas e cálculos de frete
# 🚚 Carrinhas (Logística)
Rastreamento em tempo real (via WebSocket)
Estados: AVAILABLE, ON_DELIVERY, MAINTENANCE
Localização atual e capacidade
Atribuição automática de pedidos próximos
Histórico de entregas
# 💳 Pagamentos e Compras
Pagamentos com múltiplos métodos (CARD, WALLET, CASH, BANK_TRANSFER)
Status: PENDING, APPROVED, FAILED, CANCELLED
Geração de comprovativos (receiptUrl)
Registro de transações com transactionId único
# 📊 Analytics
Dashboard de métricas globais
Relatórios de vendas por vendedor, produto e período
Análises de comportamento dos compradores
Ranking de vendedores e produtos mais vendidos
# 🧠 Extras Modernos
Soft Delete (deletedAt em todas as entidades)
DTOs validados com Zod / class-validator
Swagger automático com autenticação
Event Emitter para notificações internas
Logging detalhado com interceptors
Performance monitor com interceptors personalizados
Sistema de auditoria de ações (quem fez o quê e quando)




## ⚙️ Como rodar
```bash
git clone https://github.com/seu-usuario/marketplace-api.git

# Instalar dependências
npm install

# Criar o arquivo .env
cp  .env

# colocar esse texto na .env
DATABASE_URL="postgresql://user:password@localhost:5432/marketplace"
JWT_SECRET="super_secret_key"
REDIS_URL="redis://localhost:6379"
PORT=3333

# Rodar migrações do Prisma
npx prisma migrate dev

# Iniciar o servidor
npm run dev
````