FROM golang:1.24-alpine AS build

WORKDIR /app/backend
COPY backend/go.mod backend/go.sum ./
RUN go mod download

COPY backend /app/backend
RUN CGO_ENABLED=0 GOOS=linux go build -o /app/server ./cmd/server

FROM alpine:3.20
RUN apk add --no-cache ca-certificates python3 && ln -s /usr/bin/python3 /usr/bin/python

WORKDIR /app
COPY --from=build /app/server /app/server
COPY --from=build /app/backend /app/backend
COPY public /app/public

RUN mkdir -p /app/statement-converter
COPY --from=build /app/backend/internal/converter/xls_to_xlsx.py /app/statement-converter/xls_to_xlsx.py
COPY --from=build /app/backend/internal/converter/Посещаемость.xlsx /app/Посещаемость.xlsx
COPY --from=build /app/backend/internal/converter/ведомость.xls /app/ведомость.xls
COPY --from=build /app/backend/internal/converter/ведомость.xlsx /app/ведомость.xlsx

EXPOSE 8080
CMD ["/app/server"]
