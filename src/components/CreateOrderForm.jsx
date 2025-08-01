import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { CREATE_ORDER, GET_ORDERS } from '../lib/graphql';
import { Plus, Loader2 } from 'lucide-react';

const CreateOrderForm = () => {
  const [description, setDescription] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [createOrder, { loading }] = useMutation(CREATE_ORDER, {
    refetchQueries: [{ query: GET_ORDERS }],
    onCompleted: () => {
      setDescription('');
      setIsOpen(false);
    },
    onError: (error) => {
      alert(`Erro ao criar pedido: ${error.message}`);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    await createOrder({
      variables: {
        input: {
          description: description.trim(),
        },
      },
    });
  };

  if (!isOpen) {
    return (
      <div className="mb-6">
        <button
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Criar Novo Pedido
        </button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <h3 className="text-lg font-semibold mb-4">Criar Novo Pedido</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="description" className="block text-sm font-medium mb-2">
            Descrição do Pedido
          </label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Pedido de material de escritório"
            className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            required
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading || !description.trim()}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Criando...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Criar Pedido
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setDescription('');
            }}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateOrderForm;

