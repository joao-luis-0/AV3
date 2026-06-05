# ✈️ AeroCode — Sistema de Gerenciamento e Controle de Produção de Aeronaves

Plataforma web completa para gerenciamento do ciclo de produção de aeronaves, desenvolvida com **Node.js**, **Express**, **TypeScript**, **Prisma ORM** e banco de dados **MySQL**.

---

## 📋 Sobre o Projeto

O AeroCode é um sistema interno voltado para equipes de empresas aeronáuticas que precisam acompanhar e controlar o processo de fabricação de aeronaves. O sistema centraliza o controle de aeronaves, peças, etapas de produção, testes e equipe em uma única plataforma web.

Este projeto é a terceira e última etapa de uma série de atividades acadêmicas:

- **AV1** — Sistema CLI em TypeScript
- **AV2** — Interface gráfica (front-end estático)
- **AV3** — Aplicação web completa com back-end, banco de dados e métricas de qualidade ← *este repositório*

---

## 🛠️ Tecnologias Utilizadas

| Camada | Tecnologia |
|--------|------------|
| Linguagem | TypeScript |
| Runtime | Node.js |
| Framework web | Express.js |
| ORM | Prisma ORM |
| Banco de dados | MySQL |
| Autenticação | JWT (jsonwebtoken) |
| Hash de senha | bcryptjs |
| Front-end | HTML, CSS, JavaScript |

---

## 🖥️ Telas do Sistema

| Tela | Descrição |
|------|-----------|
| Login | Autenticação com usuário e senha via JWT |
| Dashboard | Visão geral das aeronaves cadastradas com pesquisa em tempo real |
| Detalhes da Aeronave | Modal com informações completas e geração de relatório `.txt` |
| Cadastro de Peças | Registro de peças com fornecedor, tipo e status vinculadas a uma aeronave |
| Cadastro de Etapas | Registro de etapas de produção com prazo e ordem sequencial |
| Cadastro de Testes | Registro de testes elétrico, hidráulico e aerodinâmico com resultado |

---

## 👥 Níveis de Acesso

| Usuário | Senha | Permissões |
|---------|-------|------------|
| `admin` | `123` | Acesso total — cadastra, edita, deleta e gera relatório |
| `eng` | `123` | Cadastra e gera relatório — não pode deletar |
| `op` | `123` | Somente visualização |

---

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) v18 ou superior
- [MySQL](https://dev.mysql.com/downloads/) v8 ou superior instalado e rodando

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/joao-luis-0/AV3.git

# 2. Entre na pasta do projeto
cd AV3

# 3. Instale as dependências
npm install
```

### Configure o banco de dados

Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo, substituindo `USUARIO` e `SENHA` pelas credenciais do seu MySQL:

```env
DATABASE_URL="mysql://USUARIO:SENHA@localhost:3306/aerocode"
PORT=3000
NODE_ENV=development
JWT_SECRET=aerocode_secret_key
JWT_EXPIRES_IN=8h
```

> **Observação:** O arquivo `.env` não está incluído no repositório por conter credenciais sensíveis. É necessário criá-lo manualmente conforme as instruções acima.

### Crie o banco e popule com dados iniciais

```bash
# Cria as tabelas no banco
npm run prisma:migrate

# Gera o client do Prisma
npm run prisma:generate

# Popula com dados iniciais
npm run prisma:seed
```

### Inicie o servidor

```bash
npm run dev
```

Acesse no navegador: **http://localhost:3000**
