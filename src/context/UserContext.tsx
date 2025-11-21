import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { User } from '../types';
import { fetchUsers } from '../api';

type State = {
  users: User[];
  loading: boolean;
  error: string | null;
};

type Action =
  | { type: 'SET_USERS'; payload: User[] }
  | { type: 'ADD_USER'; payload: User }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'DELETE_USER'; payload: number }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

const initialState: State = { users: [], loading: false, error: null };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_USERS':
      return { ...state, users: action.payload };
    case 'ADD_USER':
      return { ...state, users: [action.payload, ...state.users] };
    case 'UPDATE_USER':
      return {
        ...state,
        users: state.users.map((u) => (u.id === action.payload.id ? action.payload : u)),
      };
    case 'DELETE_USER':
      return { ...state, users: state.users.filter((u) => u.id !== action.payload) };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

const UserContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        const users = await fetchUsers();
        if (!mounted) return;
        dispatch({ type: 'SET_USERS', payload: users });
      } catch (err: any) {
        dispatch({ type: 'SET_ERROR', payload: err.message || 'Error' });
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  return <UserContext.Provider value={{ state, dispatch }}>{children}</UserContext.Provider>;
}

export function useUsers() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUsers must be used within UserProvider');
  return ctx;
}
