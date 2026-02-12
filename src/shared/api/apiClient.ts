/**
 * Базовый HTTP-клиент для работы с backend API.
 * Автоматически подставляет JWT токен из Zustand auth store.
 */

import { useAuthStore } from "@/store/auth";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

/** Обёртка над fetch с автоматической авторизацией */
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // Читаем токен напрямую из Zustand (не парсим localStorage)
  const token = useAuthStore.getState().token;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    // 401 — автоматический разлогин
    if (response.status === 401) {
      useAuthStore.getState().logout();
    }

    // Вытаскиваем сообщение из тела ответа.
    // Backend возвращает ошибки в формате {"error": "текст"}.
    let errorMessage = `Ошибка ${response.status}: ${response.statusText}`;
    try {
      const body = await response.json();
      if (body?.error) errorMessage = body.error;
    } catch {
      // Тело не JSON — используем statusText
    }

    throw new Error(errorMessage);
  }

  return response.json();
}
