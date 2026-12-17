import { NavLink } from "react-router-dom";
import * as z from "zod";
import { useRegister } from "./useRegister";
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
import { Eye, EyeOff } from "lucide-react";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "../../components/ui/field";

import { Input } from "../../components/ui/input";
import { Separator } from "../../components/ui/separator";
import { useState } from "react";

const formSchema = z.object({
  full_name: z.string().trim().min(1, "A név megadása kötelező."),
  company_name: z
    .string()
    .optional(),
  email: z.string().trim().min(1, "Az e-mail cím megadása kötelező."),
  password: z
    .string()
    .min(8, "A jelszónak legalább 8 karakter hosszúnak kell lennie."),
});

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const registerMutation = useRegister();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      full_name: "",
      company_name: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    registerMutation.mutate(data);
  }

  return (
    <>
      <main
        id="login-page"
        className="bg-slate-50 h-screen flex justify-center items-center px-4"
      >
        <Card className="w-full max-w-md">
          <CardHeader>
            <img src="/logo.svg" className="h-[50px]" alt="Logo" />
            <Separator className="my-3" />
            <CardTitle className="text-xl">Fiók létrehozása</CardTitle>
            <CardDescription>
              Hozza létre fiókját, és induljon el könnyedén.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="register-form" onSubmit={form.handleSubmit(onSubmit)}>
              <FieldGroup>
                <Controller
                  name="full_name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        Teljes név <span className="text-destructive">*</span>
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        placeholder="Kovács Anna"
                        autoComplete="off"
                        type="text"
                        
                      />

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="company_name"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        Vállalkozás neve
                      </FieldLabel>
                      <Input
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        placeholder="Pelda Kft."
                        autoComplete="off"
                        type="text"
                      />

                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="email"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor={field.name}>
                        E-mail cím <span className="text-destructive">*</span>
                      </FieldLabel>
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
                    <Field
                      data-invalid={fieldState.invalid}
                      className="relative"
                    >
                      <FieldLabel htmlFor={field.name}>
                        Jelszó <span className="text-destructive">*</span>
                      </FieldLabel>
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
                          aria-label={
                            showPassword
                              ? "Jelszó elrejtése"
                              : "Jelszó megjelenítése"
                          }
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
                <Button type="submit" className="w-full mt-5">
                  Regisztráció
                </Button>
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter>
            <div className="mr-1">Már van fiókja?</div>
            <NavLink to="/login" className="text-indigo-500">
              Bejelentkezés
            </NavLink>
          </CardFooter>
        </Card>
      </main>
    </>
  );
}
