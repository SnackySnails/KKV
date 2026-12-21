import { useMutation } from "@tanstack/react-query";
import { authApi } from "./auth.api";
import useAuth from "./AuthContext";

export function useLogin() {
  const {login} = useAuth()

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      login(data)
    },
  });
}
