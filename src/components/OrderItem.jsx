import { Calendar, Clock, User, CheckCircle, XCircle, Lock } from 'lucide-react';
import { useMutation } from '@apollo/client';
import { SELECT_ORDER, DESELECT_ORDER } from '../lib/graphql';
import { useState } from 'react';

const OrderItem = ({ order, currentUser }) => {
  const [selectOrder] = useMutation(SELECT_ORDER);
  const [deselectOrder] = useMutation(DESELECT_ORDER);
  const [loading, setLoading] = useState(false);

  const isSelectedByCurrentUser = order.isSelected && order.selectedBy === currentUser;
  const isSelectedByOther = order.isSelected && order.selectedBy !== currentUser;
  const isAvailable = !order.isSelected;

  const handleSelectOrder = async () => {
    setLoading(true);
    try {
      await selectOrder({
        variables: {
          input: {
            orderId: order._id,
            userId: currentUser,
          },
        },
      });
    } catch (error) {
      console.error('Erro ao selecionar pedido:', error);
      alert(`Erro: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeselectOrder = async () => {
    setLoading(true);
    try {
      await deselectOrder({
        variables: {
          orderId: order._id,
          userId: currentUser,
        },
      });
    } catch (error) {
      console.error('Erro ao desselecionar pedido:', error);
      alert(`Erro: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = () => {
    if (isSelectedByCurrentUser) {
      return {
        bgClass: 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/20 dark:border-yellow-800',
        statusClass: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
        statusText: 'Selecionado por você',
        icon: <CheckCircle className="h-4 w-4 text-yellow-600" />,
      };
    } else if (isSelectedByOther) {
      return {
        bgClass: 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800 opacity-75',
        statusClass: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
        statusText: `Selecionado por ${order.selectedBy}`,
        icon: <Lock className="h-4 w-4 text-red-600" />,
      };
    } else {
      return {
        bgClass: 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-950/30',
        statusClass: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        statusText: 'Disponível',
        icon: <CheckCircle className="h-4 w-4 text-green-600" />,
      };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className={`border rounded-lg p-4 transition-all duration-200 ${statusConfig.bgClass}`}>
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-foreground">{order.description}</h3>
        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.statusClass}`}>
          {statusConfig.icon}
          {statusConfig.statusText}
        </div>
      </div>

      {/* Info */}
      <div className="space-y-2 mb-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>Data: {new Date(order.date).toLocaleDateString('pt-BR')}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4" />
          <span>Atualizado: {new Date(order.updatedAt).toLocaleString('pt-BR')}</span>
        </div>
        {order.selectedBy && (
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>Selecionado por: {order.selectedBy}</span>
          </div>
        )}
        <div className="text-xs text-muted-foreground/70">
          ID: {order._id}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        {isAvailable && (
          <button
            onClick={handleSelectOrder}
            disabled={loading}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Selecionando...
              </>
            ) : (
              <>
                <CheckCircle className="h-4 w-4 mr-2" />
                Selecionar Pedido
              </>
            )}
          </button>
        )}

        {isSelectedByCurrentUser && (
          <button
            onClick={handleDeselectOrder}
            disabled={loading}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-yellow-500 text-white shadow hover:bg-yellow-600 h-9 px-4 py-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Desselecionando...
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 mr-2" />
                Desselecionar Pedido
              </>
            )}
          </button>
        )}

        {isSelectedByOther && (
          <button
            disabled
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-muted text-muted-foreground h-9 px-4 py-2"
          >
            <Lock className="h-4 w-4 mr-2" />
            Indisponível
          </button>
        )}
      </div>
    </div>
  );
};

export default OrderItem;

