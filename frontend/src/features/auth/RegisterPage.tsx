import { NavLink } from "react-router-dom";
import { useForm } from "react-hook-form";

import { useRegister } from "./useRegister";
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

interface RegisterFormValues {
  full_name: string;
  company_name: string;
  email: string;
  password: string;
}

export default function RegisterPage() {
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      full_name: "",
      company_name: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(values: RegisterFormValues) {
    registerMutation.mutate({
      full_name: values.full_name.trim(),
      company_name: values.company_name.trim() || undefined,
      email: values.email.trim(),
      password: values.password,
    });
  }

  return (
    <main
      id="register-page"
      className="flex min-h-screen items-center justify-center bg-slate-50 px-4"
    >
      <Card className="w-full max-w-md">
        <CardHeader className="border-b pb-4">
          <img src="/logo.svg" alt="Logo" className="mb-2 h-[50px] w-fit" />
          <CardTitle className="text-xl">Fiók létrehozása</CardTitle>
          <CardDescription>
            Hozza létre fiókját, és induljon el könnyedén.
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-6">
          <form
            id="register-form"
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label htmlFor="full_name">
                Teljes név <span className="text-destructive">*</span>
              </Label>
              <Input
                id="full_name"
                type="text"
                autoComplete="name"
                placeholder="Kovács Anna"
                aria-invalid={Boolean(errors.full_name)}
                {...register("full_name", AUTH_RULES.fullName)}
              />
              {errors.full_name && (
                <p role="alert" className="text-sm text-destructive">
                  {errors.full_name.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="company_name">Vállalkozás neve</Label>
              <Input
                id="company_name"
                type="text"
                autoComplete="organization"
                placeholder="Pelda Kft."
                {...register("company_name")}
              />
            </div>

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
                autoComplete="new-password"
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

            {registerMutation.isError && (
              <p role="alert" className="text-sm text-destructive">
                A regisztráció sikertelen. Ellenőrizze az adatokat.
              </p>
            )}

            <Button
              type="submit"
              className="w-full"
              disabled={registerMutation.isPending}
            >
              {registerMutation.isPending ? "Regisztráció..." : "Regisztráció"}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="gap-1 text-sm">
          <span>Már van fiókja?</span>
          <NavLink
            to="/login"
            className="font-medium text-indigo-600 hover:underline"
          >
            Bejelentkezés
          </NavLink>
        </CardFooter>
      </Card>
    </main>
  );
}
