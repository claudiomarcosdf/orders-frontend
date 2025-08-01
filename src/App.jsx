import { useState } from 'react';
import { ApolloProvider } from '@apollo/client';
import { apolloClient } from './lib/apollo';
import UserSelector from './components/UserSelector';
import OrdersList from './components/OrdersList';
import ConnectionStatus from './components/ConnectionStatus';
import CreateOrderForm from './components/CreateOrderForm';
import { Package, Zap } from 'lucide-react';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState('user1');

  return (
    <ApolloProvider client={apolloClient}>
      <div className="min-h-screen bg-background">
        <ConnectionStatus />
        
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Package className="h-8 w-8" />
                <h1 className="text-3xl font-bold">Sistema de Pedidos</h1>
                <Zap className="h-6 w-6 text-yellow-300" />
              </div>
              <p className="text-blue-100 max-w-2xl mx-auto">
                Demonstração de seleção de pedidos em tempo real usando ReactJS 18, Apollo GraphQL e Subscriptions.
                Selecione um usuário e veja como os pedidos ficam indisponíveis para outros usuários em tempo real.
              </p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto space-y-6">
            {/* User Selector */}
            <UserSelector 
              currentUser={currentUser} 
              onUserChange={setCurrentUser} 
            />

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 dark:bg-blue-950/20 dark:border-blue-800">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                🚀 Como testar:
              </h3>
              <ol className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>1. Certifique-se de que o backend NestJS está rodando (localhost:3000)</li>
                <li>2. Crie alguns pedidos usando o GraphQL Playground</li>
                <li>3. Selecione um usuário acima e clique em "Selecionar Pedido"</li>
                <li>4. Mude para outro usuário e veja que o pedido fica indisponível</li>
                <li>5. As mudanças são sincronizadas em tempo real via subscriptions!</li>
              </ol>
            </div>

            {/* Create Order Form */}
            <CreateOrderForm />

            {/* Orders List */}
            <OrdersList currentUser={currentUser} />
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-muted border-t border-border mt-12">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center text-sm text-muted-foreground">
              <p>
                💡 <strong>Dica:</strong> Abra esta página em múltiplas abas com usuários diferentes 
                para ver a sincronização em tempo real funcionando!
              </p>
              <p className="mt-2">
                Desenvolvido com ReactJS 18 + Apollo GraphQL + NestJS + MongoDB
              </p>
            </div>
          </div>
        </footer>
      </div>
    </ApolloProvider>
  );
}

export default App;

