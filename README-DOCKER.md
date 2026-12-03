# Executar o projeto com Docker

1. Copie `.env.example` para `.env` e preencha as credenciais do MySQL.
2. Na pasta raiz (onde está `docker-compose.yml`), execute:

   ```bash
   docker compose up --build
   ```

3. Acesse:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8080

Para encerrar:

```bash
docker compose down
```

O frontend usa o proxy `/api` do Vite para encaminhar as chamadas ao backend
pela rede interna do Docker. O banco MySQL permanece externo, conforme a
configuração atual da aplicação.
