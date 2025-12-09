This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Arquitetura e Padrões do Projeto

Este projeto foi estruturado seguindo princípios de **Clean Architecture** e **Separation of Concerns (SoC)**, visando escalabilidade, manutenibilidade e testabilidade.

### Estrutura de Pastas

A organização dentro de `src/` foi definida para separar responsabilidades:

- **`app/`**: Contém as rotas da aplicação (Next.js App Router).
  - **`api/`**: Implementa o padrão **BFF (Backend for Frontend)**. As rotas de API atuam como um proxy seguro entre o frontend e o backend real, resolvendo problemas de CORS e ocultando URLs internas.
  - **`[feature]/`**: Páginas organizadas por funcionalidade (ex: `cep`, `news`).
- **`services/`**: Camada responsável pela comunicação externa (HTTP). Centraliza as chamadas ao BFF, permitindo que os componentes desconheçam os detalhes da requisição (Axios, Fetch, URLs).
- **`hooks/`**: Custom Hooks que encapsulam a lógica de estado e regras de negócio da UI. Isso mantém os componentes visuais "limpos", focados apenas em renderização.
- **`types/`**: Definições de tipos TypeScript e schemas de validação **Zod**. Garante tipagem forte e validação de dados em tempo de execução.
- **`utils/`**: Funções utilitárias puras e compartilhadas.
- **`components/`**: Componentes visuais reutilizáveis.

### Padrões de Código e Ferramentas

- **TypeScript**: Utilizado estritamente para garantir segurança de tipos e reduzir erros em tempo de desenvolvimento.
- **ESLint**: Configurado para garantir a qualidade do código, seguindo as melhores práticas do Next.js e React (Core Web Vitals).
- **CSS Modules**: Utilizado para estilização, garantindo escopo local de CSS e evitando conflitos de nomes de classes, sem a necessidade de bibliotecas CSS-in-JS pesadas.
- **Zod**: Biblioteca de validação de esquemas utilizada para validar dados de entrada e respostas de API, garantindo que o TypeScript confie nos dados que chegam do backend.
- **Docker**: O projeto possui configuração multi-stage para build otimizado em produção.

### Fluxo de Dados

1. **UI (Page/Component)**: Solicita dados ou ações.
2. **Hook**: Gerencia o estado (loading, error, data) e chama o serviço.
3. **Service**: Faz a requisição HTTP para a rota interna do Next.js (`/api/...`).
4. **API Route (BFF)**: Recebe a requisição, valida/transforma se necessário, e repassa para o Backend real.

## Qualidade de Código e Testes

### Linting e Formatação

O projeto utiliza **ESLint** e **Prettier** para manter a consistência do código.

```bash
# Verificar erros de lint
npm run lint

# Formatar todo o código automaticamente
npm run format
```

### Testes Automatizados (BDD)

Utilizamos **Cypress** para testes End-to-End (E2E) seguindo a metodologia BDD.

```bash
# Abrir interface interativa do Cypress
npm run cypress:open

# Rodar testes em modo headless (terminal)
npm run cypress:run
```

## Otimização de Performance

Para garantir uma experiência de usuário fluida e tempos de carregamento rápidos, foram aplicadas técnicas avançadas de otimização no módulo de Notícias (`/news`).

### Code Splitting e Lazy Loading

A página de gerenciamento de notícias foi refatorada para utilizar **Code Splitting** (divisão de código) e **Lazy Loading** (carregamento sob demanda).

- **Implementação**: Os componentes pesados da página, como o formulário de edição (`NewsForm`) e a lista de notícias (`NewsList`), foram extraídos e agora são importados dinamicamente utilizando `React.lazy` e `Suspense`.
- **Benefícios**:
  - **Redução do Bundle Inicial**: O código JavaScript necessário para renderizar a rota inicial é menor, pois os componentes filhos são carregados em "chunks" separados apenas quando necessários.
  - **Melhor Time-to-Interactive (TTI)**: A interface se torna interativa mais rapidamente.
  - **Cache Otimizado**: Alterações em um componente específico (ex: Formulário) invalidam apenas o cache daquele chunk, mantendo o restante da aplicação em cache no navegador do usuário.
  - **UX Aprimorada**: O uso de `Suspense` permite exibir estados de carregamento granulares ("Carregando formulário...", "Carregando lista...") em vez de bloquear a tela inteira.

## Docker

Para rodar a aplicação em um container Docker:

```bash
# Construir e subir o container
docker-compose up --build

# A aplicação estará disponível em http://localhost:3005
```
