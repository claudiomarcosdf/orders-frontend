# Frontend React - Sistema de Pedidos

Este é um exemplo completo de frontend em ReactJS 18 com Apollo GraphQL que demonstra a funcionalidade de seleção de pedidos em tempo real.

## 🚀 Funcionalidades

- ✅ **Lista de Pedidos em Tempo Real** - Atualização automática via GraphQL subscriptions
- ✅ **Seleção Exclusiva** - Pedidos selecionados ficam indisponíveis para outros usuários
- ✅ **Interface Responsiva** - Design moderno com Tailwind CSS e shadcn/ui
- ✅ **Estados Visuais Claros** - Disponível (verde), Selecionado (amarelo), Indisponível (vermelho)
- ✅ **Múltiplos Usuários** - Simulação de diferentes usuários
- ✅ **Criação de Pedidos** - Interface para criar novos pedidos
- ✅ **Status de Conexão** - Indicador visual de conectividade

## 🛠 Tecnologias Utilizadas

- **ReactJS 18** - Framework frontend
- **Apollo Client** - Cliente GraphQL com cache inteligente
- **GraphQL Subscriptions** - Comunicação em tempo real via WebSocket
- **Tailwind CSS** - Framework de estilos utilitários
- **shadcn/ui** - Componentes de UI modernos
- **Lucide Icons** - Ícones SVG
- **Vite** - Build tool e dev server

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 18+
- Backend NestJS rodando em localhost:3000

### Passos

1. **Instalar dependências:**
```bash
npm install
```

2. **Executar em desenvolvimento:**
```bash
npm run dev
```

3. **Acessar a aplicação:**
   - URL: http://localhost:5173

## 🎯 Como Testar

### 1. Preparar o Backend
Certifique-se de que o backend NestJS está rodando:
```bash
cd ../orders-system
npm run start:dev
```

### 2. Criar Pedidos de Teste
Use o GraphQL Playground (http://localhost:3000/graphql) para criar alguns pedidos:

```graphql
mutation {
  createOrder(createOrderInput: {
    description: "Pedido de material de escritório"
  }) {
    _id
    description
  }
}
```

### 3. Testar Seleção em Tempo Real

1. **Abra múltiplas abas** do frontend (http://localhost:5173)
2. **Configure usuários diferentes** em cada aba
3. **Selecione um pedido** em uma aba
4. **Observe** que nas outras abas o pedido fica indisponível
5. **Desselecione** e veja a atualização em tempo real

## 🏗 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/                    # Componentes shadcn/ui
│   ├── ConnectionStatus.jsx   # Status de conexão WebSocket
│   ├── CreateOrderForm.jsx    # Formulário para criar pedidos
│   ├── OrderItem.jsx          # Item individual de pedido
│   ├── OrdersList.jsx         # Lista de pedidos
│   └── UserSelector.jsx       # Seletor de usuário
├── hooks/
│   └── useNotification.js     # Hook para notificações
├── lib/
│   ├── apollo.js              # Configuração Apollo Client
│   └── graphql.js             # Queries, mutations e subscriptions
├── App.jsx                    # Componente principal
├── App.css                    # Estilos customizados
└── main.jsx                   # Ponto de entrada
```

## 📡 GraphQL Operations

### Queries
- `GET_ORDERS` - Lista todos os pedidos
- `GET_ORDER` - Busca pedido específico

### Mutations
- `CREATE_ORDER` - Cria novo pedido
- `SELECT_ORDER` - Seleciona pedido para usuário
- `DESELECT_ORDER` - Desseleciona pedido
- `UPDATE_ORDER` - Atualiza pedido
- `REMOVE_ORDER` - Remove pedido

### Subscriptions
- `ORDER_CHANGES_SUBSCRIPTION` - Escuta todas as mudanças
- `ORDER_SELECTED_SUBSCRIPTION` - Escuta seleções
- `ORDER_DESELECTED_SUBSCRIPTION` - Escuta desseleções
- `ORDER_CREATED_SUBSCRIPTION` - Escuta criações

## 🎨 Estados Visuais

### Pedido Disponível (Verde)
- Fundo verde claro
- Botão "Selecionar Pedido" habilitado
- Hover effect

### Pedido Selecionado por Você (Amarelo)
- Fundo amarelo claro
- Botão "Desselecionar Pedido"
- Status "Selecionado por você"

### Pedido Indisponível (Vermelho)
- Fundo vermelho claro
- Botão "Indisponível" desabilitado
- Opacidade reduzida
- Status "Selecionado por [usuário]"

## 🔄 Fluxo de Funcionamento

1. **Carregamento Inicial**
   - Apollo Client conecta ao backend
   - Query `GET_ORDERS` carrega lista inicial
   - Subscription `ORDER_CHANGES` fica escutando

2. **Seleção de Pedido**
   - Usuário clica em "Selecionar Pedido"
   - Mutation `SELECT_ORDER` é executada
   - Backend atualiza banco de dados
   - Subscription notifica todos os clientes
   - Interface atualiza em tempo real

3. **Sincronização**
   - Todos os clientes conectados recebem notificação
   - Cache do Apollo é atualizado automaticamente
   - Interface re-renderiza com novos estados

## 🔧 Configuração do Apollo Client

```javascript
// Configuração split link para HTTP e WebSocket
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      definition.operation === 'subscription'
    );
  },
  wsLink,    // WebSocket para subscriptions
  httpLink,  // HTTP para queries/mutations
);
```

## 📱 Responsividade

- **Desktop**: Layout em grid com múltiplas colunas
- **Tablet**: Layout adaptado com menos colunas
- **Mobile**: Layout em coluna única, botões full-width

## 🐛 Troubleshooting

### Backend não conecta
- Verifique se o NestJS está rodando em localhost:3000
- Confirme que o CORS está habilitado no backend

### Subscriptions não funcionam
- Verifique conexão WebSocket (ws://localhost:3000/graphql)
- Confirme que o backend suporta subscriptions

### Erro de CORS
```javascript
// No backend (main.ts)
app.enableCors({
  origin: true,
  credentials: true,
});
```

## 🚀 Deploy

### Build para Produção
```bash
npm run build
```

### Preview da Build
```bash
npm run preview
```

### Variáveis de Ambiente
Crie um arquivo `.env` para configurar endpoints:

```env
VITE_GRAPHQL_HTTP_URL=http://localhost:3000/graphql
VITE_GRAPHQL_WS_URL=ws://localhost:3000/graphql
```

## 📈 Melhorias Futuras

- [ ] Autenticação JWT
- [ ] Persistência de usuário no localStorage
- [ ] Notificações toast mais elaboradas
- [ ] Filtros e busca de pedidos
- [ ] Paginação para listas grandes
- [ ] Modo offline com cache
- [ ] Testes unitários e E2E
- [ ] PWA (Progressive Web App)

## 🤝 Contribuição

Este é um projeto de demonstração. Para melhorias:

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.

