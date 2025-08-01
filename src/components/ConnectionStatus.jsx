import { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

const ConnectionStatus = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [wsStatus, setWsStatus] = useState('connecting');

  useEffect(() => {
    // Simular status de conexão WebSocket
    // Em uma implementação real, você obteria isso do Apollo Client
    const checkConnection = () => {
      // Verificar se consegue fazer uma requisição simples
      fetch('http://localhost:3000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: '{ __typename }',
        }),
      })
        .then(() => {
          setIsConnected(true);
          setWsStatus('connected');
        })
        .catch(() => {
          setIsConnected(false);
          setWsStatus('disconnected');
        });
    };

    // Verificar conexão imediatamente
    checkConnection();

    // Verificar a cada 10 segundos
    const interval = setInterval(checkConnection, 10000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    if (isConnected && wsStatus === 'connected') {
      return {
        icon: <Wifi className="h-4 w-4" />,
        text: 'Conectado',
        className: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-800',
      };
    } else {
      return {
        icon: <WifiOff className="h-4 w-4" />,
        text: 'Desconectado',
        className: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-200 dark:border-red-800',
      };
    }
  };

  const status = getStatusConfig();

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium border ${status.className}`}>
        {status.icon}
        {status.text}
      </div>
    </div>
  );
};

export default ConnectionStatus;

