import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type">;

export function PasswordInput({ className, ...props }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        type={showPassword ? "text" : "password"}
        className={`pr-10 ${className ?? ""}`.trim()}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={showPassword ? "Jelszó elrejtése" : "Jelszó megjelenítése"}
        onClick={() => setShowPassword((prev) => !prev)}
        className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2 cursor-pointer hover:bg-transparent active:bg-transparent"
      >
        {showPassword ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}
