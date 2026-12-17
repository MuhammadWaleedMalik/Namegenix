import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { AuthState, User } from '../types';

type Account = {id: string; name: string; email: string};
interface AuthContextType extends AuthState {
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
function toUser(account: Account): User {
  return {id: account.id, username: account.name, email: account.email};
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({user:null, isAuthenticated:false, isLoading:true});
  useEffect(() => {
    let active = true;
    fetch('/api/site/session')
      .then(result => result.json())
      .then(({user}) => { if (active) setState({user:user ? toUser(user) : null, isAuthenticated:Boolean(user), isLoading:false}); })
      .catch(() => { if (active) setState({user:null, isAuthenticated:false, isLoading:false}); });
    return () => { active = false; };
  }, []);
  async function logout() {
    const result = await fetch('/api/site/logout',{method:'POST'});
    if (result.ok) setState({user:null,isAuthenticated:false,isLoading:false});
  }
  return <AuthContext.Provider value={{...state,logout}}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
