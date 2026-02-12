import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useNavigate } from "react-router-dom";

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      console.log("Login attempt with:", formData);
      setIsLoading(false);
    }, 1000);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 p-4">
      {/* Card */}
      <div className="w-full max-w-md rounded-2xl border border-gray-300 bg-white shadow-xl p-6 flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <img src="/images/logo.png" alt="Logo" className="h-16 w-16" />
          <div>
            <h1 className="text-2xl font-bold text-black">Вход в систему</h1>
            <p className="text-gray-600 text-sm">
              Введите свои учетные данные для доступа
            </p>
          </div>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" className="text-black">
              Электронная почта:
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="border-gray-300!"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="password" className="text-black">
              Пароль:
            </Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Введите пароль"
                value={formData.password}
                onChange={handleChange}
                required
                className="pr-10 border-gray-300!"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Remember + forgot */}
          {/* <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="h-4 w-4 rounded appearance-none cursor-pointer border border-gray-300! checked:bg-black checked:border-none checked:bg-[url('/images/check.svg')] checked:bg-center checked:bg-no-repeat"
              />
              <Label htmlFor="rememberMe" className="text-sm text-gray-600">
                Запомнить меня
              </Label>
            </div>

            <a
              href="#"
              className="text-sm font-medium text-black hover:underline"
            >
              Забыли пароль?
            </a>
          </div> */}

          {/* Footer / Button */}
          <Button
            type="submit"
            onClick={() => {
              login(null);
              navigate("/");
            }}
            disabled={isLoading}
            className="w-full bg-black hover:bg-gray-800 text-white h-10"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Вход...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <LogIn className="mr-2 h-4 w-4" />
                Войти
              </span>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
