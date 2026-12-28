import { useMutation } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { authApi } from "./auth.api";
import useAuth from "./AuthContext";

export function useLogin() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const destination =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname ?? "/";

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: async (data) => {
      await login(data);
      navigate(destination, { replace: true });
    },
  });
}
