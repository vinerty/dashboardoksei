import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
<<<<<<< HEAD
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useNavigate } from "react-router-dom";
=======
import { Loader } from "@/shared/ui/loader";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useAuthStore } from "@/store/auth";
import { useNavigate } from "react-router-dom";
import { loginRequest } from "@/shared/api";
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
<<<<<<< HEAD
=======
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({
<<<<<<< HEAD
    email: "",
    password: "",
    rememberMe: false,
=======
    username: "",
    password: "",
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
<<<<<<< HEAD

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
=======
    setErrorMessage(null);

    try {
      const response = await loginRequest({
        username: formData.username,
        password: formData.password,
      });

      login(response.token, response.role as "admin" | "user");
      navigate("/");
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Не удалось войти в систему";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errorMessage) setErrorMessage(null);
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 p-4">
<<<<<<< HEAD
      {/* Card */}
      <div className="w-full max-w-md rounded-2xl border border-gray-300 bg-white shadow-xl p-6 flex flex-col gap-6">
        {/* Header */}
=======
      <div className="w-full max-w-md rounded-2xl border border-gray-300 bg-white shadow-xl p-6 flex flex-col gap-6">
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
        <div className="flex flex-col items-center gap-4 text-center">
          <img src="/images/logo.png" alt="Logo" className="h-16 w-16" />
          <div>
            <h1 className="text-2xl font-bold text-black">Вход в систему</h1>
            <p className="text-gray-600 text-sm">
              Введите свои учетные данные для доступа
            </p>
          </div>
        </div>

<<<<<<< HEAD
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
=======
        {errorMessage && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {errorMessage}
          </div>
        )}

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2">
            <Label htmlFor="username" className="text-black">
              Имя пользователя:
            </Label>
            <Input
              id="username"
              name="username"
              type="text"
              placeholder="Введите логин"
              value={formData.username}
              onChange={handleChange}
              required
              disabled={isLoading}
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
              className="border-gray-300!"
            />
          </div>

<<<<<<< HEAD
          {/* Password */}
=======
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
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
<<<<<<< HEAD
=======
                disabled={isLoading}
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
                className="pr-10 border-gray-300!"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
<<<<<<< HEAD
=======
                aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

<<<<<<< HEAD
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
=======
          <Button
            type="submit"
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
            disabled={isLoading}
            className="w-full bg-black hover:bg-gray-800 text-white h-10"
          >
            {isLoading ? (
<<<<<<< HEAD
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
=======
              <Loader className="py-0" text="Вход..." />
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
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
