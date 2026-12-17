import { NavLink } from "react-router-dom";
import { useLogin } from "./useLogin";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

import { Button } from "../../components/ui/button";
import { Controller, useForm } from "react-hook-form";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../components/ui/field";

import { Input } from "../../components/ui/input";
import { Separator } from "../../components/ui/separator";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
  email: z.string().trim().min(1, "Az e-mail cím megadása kötelező."),
  password: z
    .string()
    .min(8, "A jelszónak legalább 8 karakter hosszúnak kell lennie."),
});

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    loginMutation.mutate(data);
  }

  return (
    <>
      <main
        id="login-page"
        className="bg-slate-50 h-screen flex justify-center items-center px-4"
      >
        <Card className="w-full max-w-md">
          <CardHeader>
            <img src="/logo.svg" className="h-[50px]" />
            <Separator className="my-3" />
            <CardTitle className="text-xl">Bejelentkezés</CardTitle>
            <CardDescription>
              Üdvözöljük újra! Jelentkezzen be vállalkozása fiókjába.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="login-form" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>E-mail cím <span className="text-destructive">*</span></FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        placeholder="nev@cegem.hu"
                        autoComplete="email"
                        type="email"
                        
                      />

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>Jelszó <span className="text-destructive">*</span></FieldLabel>
                      <div className="relative">
                        <Input
                          {...field}
                          id={field.name}
                          aria-invalid={fieldState.invalid}
                          placeholder="••••••••"
                          autoComplete="current-password"
                          type={showPassword ? "text" : "password"}
                          className="pr-10"
                          
                        />
                        <div className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 ">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="active:bg-transparent hover:bg-transparent cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
              <Button type="submit" className="w-full mt-5">
                Bejelentkezés
              </Button>
            </form>
          </CardContent>
          <CardFooter>
            <div className="mr-1">Még nincs fiókja?</div>
            <NavLink to="/register" className="text-indigo-500">
              Regisztráció
            </NavLink>
          </CardFooter>
        </Card>
      </main>
    </>
  );
}
