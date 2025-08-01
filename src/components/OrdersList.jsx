import { useQuery, useSubscription } from '@apollo/client';
import { GET_ORDERS, ORDER_CHANGES_SUBSCRIPTION } from '../lib/graphql';
import OrderItem from './OrderItem';
import { Loader2, Package, AlertCircle } from 'lucide-react';
import { useEffect } from 'react';

const OrdersList = ({ currentUser }) => {
  const { data, loading, error, refetch } = useQuery(GET_ORDERS, {
    errorPolicy: 'all',
  });

  // Subscription para atualizações em tempo real
  const { data: subscriptionData } = useSubscription(ORDER_CHANGES_SUBSCRIPTION, {
    onData: ({ data }) => {
      if (data?.data?.orderChanges) {
        console.log('📡 Atualização recebida via subscription:', data.data.orderChanges);
        // Refetch para garantir que a lista está atualizada
        refetch();
      }
    },
    onError: (error) => {
      console.error('❌ Erro na subscription:', error);
    },
  });

  useEffect(() => {
    if (subscriptionData?.orderChanges) {
      console.log('🔄 Pedido atualizado:', subscriptionData.orderChanges);
    }
  }, [subscriptionData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Carregando pedidos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <AlertCircle className="h-8 w-8 mx-auto mb-4 text-destructive" />
          <p className="text-destructive font-medium mb-2">Erro ao carregar pedidos</p>
          <p className="text-sm text-muted-foreground mb-4">{error.message}</p>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
          >
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  const orders = data?.orders || [];

  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Package className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground font-medium mb-2">Nenhum pedido encontrado</p>
          <p className="text-sm text-muted-foreground">
            Use o GraphQL Playground para criar alguns pedidos de teste.
          </p>
        </div>
      </div>
    );
  }

  // Estatísticas
  const availableOrders = orders.filter(order => !order.isSelected).length;
  const selectedOrders = orders.filter(order => order.isSelected).length;
  const myOrders = orders.filter(order => order.selectedBy === currentUser).length;

  return (
    <div className="space-y-6">
      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">{availableOrders}</div>
          <div className="text-sm text-muted-foreground">Disponíveis</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-2xl font-bold text-red-600">{selectedOrders}</div>
          <div className="text-sm text-muted-foreground">Selecionados</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="text-2xl font-bold text-yellow-600">{myOrders}</div>
          <div className="text-sm text-muted-foreground">Meus Pedidos</div>
        </div>
      </div>

      {/* Lista de Pedidos */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-foreground">
            Lista de Pedidos ({orders.length})
          </h2>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
          >
            Atualizar
          </button>
        </div>

        <div className="grid gap-4">
          {orders.map((order) => (
            <OrderItem
              key={order._id}
              order={order}
              currentUser={currentUser}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrdersList;

