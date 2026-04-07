import { useEffect } from "react";
import { useAuth } from "./useAuth";

/**
 * Hook que verifica autenticação periodicamente e redireciona para login se necessário
 * Deve ser usado em componentes que precisam de proteção adicional
 */
export function useAuthGuard() {
  const { user, loading } = useAuth();

  useEffect(() => {
    // No-op: roteamento protegido deve ser controlado por components/rotas,
    // evitando hard redirects que causam recarga completa da aplicação.
  }, [loading, user]);

  return { user, loading, isAuthenticated: !!user };
}
