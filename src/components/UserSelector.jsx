import { User } from 'lucide-react';

const UserSelector = ({ currentUser, onUserChange }) => {
  const users = [
    { id: 'user1', name: 'João Silva', emoji: '👤' },
    { id: 'user2', name: 'Maria Santos', emoji: '👩' },
    { id: 'user3', name: 'Pedro Costa', emoji: '👨' },
    { id: 'admin', name: 'Administrador', emoji: '👑' },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center gap-3">
        <User className="h-5 w-5 text-muted-foreground" />
        <label htmlFor="userSelect" className="text-sm font-medium text-foreground">
          Usuário Atual:
        </label>
        <select
          id="userSelect"
          value={currentUser}
          onChange={(e) => onUserChange(e.target.value)}
          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 max-w-xs"
        >
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.emoji} {user.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default UserSelector;

