import { ApolloClient, InMemoryCache, split, HttpLink } from '@apollo/client';
import { getMainDefinition } from '@apollo/client/utilities';
import { GraphQLWsLink } from '@apollo/client/link/subscriptions';
import { createClient } from 'graphql-ws';

// HTTP link para queries e mutations
const httpLink = new HttpLink({
  uri: 'http://localhost:3000/graphql',
});

// WebSocket link para subscriptions
const wsLink = new GraphQLWsLink(createClient({
  url: 'ws://localhost:3000/graphql',
  connectionParams: {
    // Adicione parâmetros de autenticação aqui se necessário
  },
  on: {
    connected: () => console.log('🟢 WebSocket conectado'),
    closed: () => console.log('🔴 WebSocket desconectado'),
    error: (error) => console.error('❌ Erro WebSocket:', error),
  },
}));

// Split link para direcionar operações para o link correto
const splitLink = split(
  ({ query }) => {
    const definition = getMainDefinition(query);
    return (
      definition.kind === 'OperationDefinition' &&
      definition.operation === 'subscription'
    );
  },
  wsLink,
  httpLink,
);

// Configuração do Apollo Client
export const apolloClient = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache({
    typePolicies: {
      Order: {
        fields: {
          // Configurar cache para atualizações em tempo real
          isSelected: {
            merge: (existing, incoming) => incoming,
          },
          selectedBy: {
            merge: (existing, incoming) => incoming,
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
});

