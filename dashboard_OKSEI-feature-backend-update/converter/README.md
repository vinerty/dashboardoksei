# Конвертер посещаемости

Преобразует Excel `Посещаемость.xlsx` в `public/attendance.json`.

## Как запустить

1. Установи [Go](https://go.dev/dl/) (1.21+).
2. Положи файл **Посещаемость.xlsx** в папку `converter/` (рядом с `main.go`).
3. Из папки `converter/` выполни:

```bash
cd dashboard_OKSEI-feature-backend-update/converter
go mod tidy
go run main.go
```

Результат появится в `dashboard_OKSEI-feature-backend-update/public/attendance.json`.
