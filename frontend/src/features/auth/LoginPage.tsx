import { NavLink } from "react-router-dom";
import { useForm } from "react-hook-form";

import { useLogin } from "./useLogin";
import { AUTH_RULES } from "./auth.rules";
import { PasswordInput } from "./PasswordInput";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginFormValues) {
    loginMutation.mutate({
      email: values.email.trim(),
      password: values.password,
    });
  }

  return (
    <main
      id="login-page"
      className="flex min-h-screen items-center justify-center bg-slate-50 px-4"
    >
      <Card className="w-full max-w-md">
        <CardHeader className="border-b pb-4">
          <img src="/logo.svg" alt="Logo" className="mb-2 h-[50px] w-fit" />
          <CardTitle className="text-xl">Bejelentkezés</CardTitle>
          <CardDescription>
            Üdvözöljük újra! Jelentkezzen be vállalkozása fiókjába.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          <form
            id="login-form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="email">
                E-mail cím <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="nev@cegem.hu"
                aria-invalid={Boolean(errors.email)}
                {...register("email", AUTH_RULES.email)}
              />
              {errors.email && (
                <p role="alert" className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">
                Jelszó <span className="text-destructive">*</span>
              </Label>
              <PasswordInput
                id="password"
                autoComplete="current-password"
                placeholder="••••••••"
                aria-invalid={Boolean(errors.password)}
                {...register("password", AUTH_RULES.password)}
              />
              {errors.password && (
                <p role="alert" className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            {loginMutation.isError && (
              <p role="alert" className="text-sm text-destructive">
                Hibás e-mail cím vagy jelszó.
              </p>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? "Bejelentkezés..." : "Bejelentkezés"}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="gap-1 text-sm">
          <span>Még nincs fiókja?</span>
          <NavLink
            to="/register"
            className="font-medium text-indigo-600 hover:underline"
          >
            Regisztráció
          </NavLink>
        </CardFooter>
      </Card>
    </main>
  );
}
