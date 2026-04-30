import { createContext, useCallback, useEffect, useMemo, useReducer } from 'react';
import { AUTH_TOKEN_KEY, AUTH_USER_KEY } from '../utils/constants';

// ─── Initial State ───────────────────────────────────────────────────────────
const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true, // true on mount while hydrating from localStorage
};

// ─── Action Types ────────────────────────────────────────────────────────────
const AUTH_ACTIONS = {
  HYDRATE: 'HYDRATE',
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  UPDATE_USER: 'UPDATE_USER',
};

// ─── Reducer ─────────────────────────────────────────────────────────────────
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.HYDRATE:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: !!action.payload.token,
        isLoading: false,
      };

    case AUTH_ACTIONS.LOGIN:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...initialState,
        isLoading: false,
      };

    case AUTH_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };

    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────
export const AuthContext = createContext(null);

// ─── Provider ────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Hydrate state from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem(AUTH_TOKEN_KEY);
    const rawUser = localStorage.getItem(AUTH_USER_KEY);

    let user = null;
    try {
      user = rawUser ? JSON.parse(rawUser) : null;
    } catch {
      localStorage.removeItem(AUTH_USER_KEY);
    }

    dispatch({ type: AUTH_ACTIONS.HYDRATE, payload: { user, token } });
  }, []);

  // Listen for 401 events emitted by the Axios interceptor
  useEffect(() => {
    const handleUnauthorized = () => {
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
    };

    window.addEventListener('commercecore:auth:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('commercecore:auth:unauthorized', handleUnauthorized);
    };
  }, []);

  // ─── Actions ───────────────────────────────────────────────────────────────

  /**
   * Persist auth credentials and update context state.
   * Call this after a successful login API response.
   * @param {{ user: object, token: string }} payload
   */
  const login = useCallback((payload) => {
    const { user, token } = payload;
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
    dispatch({ type: AUTH_ACTIONS.LOGIN, payload: { user, token } });
  }, []);

  /**
   * Clear auth credentials and reset context state.
   */
  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  }, []);

  /**
   * Merge partial user updates into the current user object.
   * @param {Partial<object>} updates
   */
  const updateUser = useCallback((updates) => {
    dispatch({ type: AUTH_ACTIONS.UPDATE_USER, payload: updates });
    const current = JSON.parse(localStorage.getItem(AUTH_USER_KEY) || '{}');
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify({ ...current, ...updates }));
  }, []);

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({
      ...state,
      login,
      logout,
      updateUser,
    }),
    [state, login, logout, updateUser],
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}
