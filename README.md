# PolymerTech — Monitor de Injeção

Aplicação web para monitoramento de máquinas injetoras de plástico da PolymerTech. O sistema reúne indicadores de produção e qualidade em um painel, com visualizações gerenciais e acesso separado por perfil de usuário.

O projeto é dividido em duas aplicações:

- **Frontend:** React, TypeScript, Vite, Bootstrap 5, Recharts e React Router.
- **Backend:** Java 17, Spring Boot, Spring Data JPA e MySQL.

## Funcionalidades

- Autenticação e navegação conforme o perfil do usuário.
- Painel de monitoramento com filtros por máquina, turno e período.
- Indicadores e gráficos relacionados à produção, qualidade e desperdício.
- Histórico e sinalização de alertas por criticidade.
- Área gerencial com comparação de máquinas e visão financeira.
- Gerenciamento de inspetores por usuários com perfil de gerente.
- Alternância entre tema claro e escuro.

> Os dados apresentados pelo frontend são obtidos por meio da API. O acesso às áreas e funcionalidades varia conforme o perfil autenticado.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 8 |
| Interface e gráficos | Bootstrap 5, Lucide React, Recharts |
| Rotas | React Router |
| Backend | Java 17, Spring Boot 4.1.1 |
| Persistência | Spring Data JPA, Hibernate, MySQL |
| Containers | Docker e Docker Compose |

## Estrutura do projeto

```text
projetoIntegrador-master/
├── apiProjetoIntegrador/       # API Java / Spring Boot
│   ├── src/
│   ├── pom.xml
│   └── Dockerfile
├── monitor-injecao_spmruru/    # Aplicação React / Vite
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

## Executar com Docker (recomendado)

### Pré-requisitos

- Docker instalado.
- Docker Compose (plugin `docker compose`).
- Acesso a uma instância MySQL compatível e às credenciais do banco utilizado pela aplicação.

### 1. Configurar as variáveis de ambiente

Na raiz do projeto, crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

No Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

Edite o arquivo `.env` e informe os dados de conexão com o MySQL:

```env
DB_URL=jdbc:mysql://SEU_HOST:3306/SEU_BANCO
DB_USERNAME=SEU_USUARIO
DB_PASSWORD=SUA_SENHA
```

Não versione o arquivo `.env` nem compartilhe credenciais reais. O arquivo `.env.example` deve conter apenas valores ilustrativos.

### 2. Construir e iniciar os serviços

Execute na pasta que contém o `docker-compose.yml`:

```bash
docker compose up --build
```

Para iniciar em segundo plano:

```bash
docker compose up --build -d
```

### 3. Acessar a aplicação

| Serviço | Endereço local | Porta |
| --- | --- | ---: |
| Frontend | http://localhost:5173 | `5173` |
| Backend | http://localhost:8080 | `8080` |

O frontend utiliza o proxy `/api` do Vite. Dentro da rede Docker, as requisições são encaminhadas para `http://backend:8080`. Assim, o navegador acessa o frontend pela porta `5173`, e o container do frontend se comunica com o serviço `backend` pelo nome definido no Compose.

### 4. Encerrar os serviços

```bash
docker compose down
```

Para acompanhar os logs:

```bash
docker compose logs -f
```

Para acompanhar apenas um serviço:

```bash
docker compose logs -f backend
# ou

docker compose logs -f frontend
```

> O Compose atual não inicia um container de banco de dados: ele conecta a API a uma instância MySQL externa configurada em `DB_URL`.

## Executar localmente (sem Docker)

### Backend

Pré-requisitos: JDK 17 ou superior, Maven (ou Maven Wrapper) e acesso ao MySQL.

Configure a conexão com o banco por variáveis de ambiente ou ajuste a configuração local do Spring Boot. Em seguida, na pasta `apiProjetoIntegrador`, execute:

```bash
./mvnw spring-boot:run
```

No Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

A API ficará disponível em `http://localhost:8080`.

### Frontend

Pré-requisitos: Node.js 22 ou superior e npm.

Na pasta `monitor-injecao_spmruru`, instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` nessa pasta, se necessário, e configure o destino do proxy:

```env
VITE_API_DESTINO=http://localhost:8080
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite ficará disponível em `http://localhost:5173`.

## Perfis de acesso e rotas da interface

- `/login`: entrada no sistema e seleção do perfil (Gerente ou Inspetor).
- `/painel`: painel de monitoramento; aceita filtros pela URL como máquina, turno, período, aba e criticidade.
- `/gerencia`: comparativo de máquinas, destinado ao perfil Gerente.
- `/inspetores`: gerenciamento de inspetores, destinado ao perfil Gerente.

Sem uma sessão válida, as rotas protegidas redirecionam para a tela de login. Após a autenticação, o sistema retorna à rota solicitada.

O perfil é identificado a partir dos tipos retornados pelo endpoint `/tipousuario`: descrições que contêm “gerente” são interpretadas como Gerente; os demais tipos são interpretados como Inspetor.

## Endpoints da API

A API disponibiliza recursos REST para os seguintes domínios:

| Recurso | Caminho base |
| --- | --- |
| Máquinas | `/maquinas` |
| Peças | `/peca` |
| Produção | `/producao` |
| Inspeção de qualidade | `/inspecao_qualidade` |
| Usuários | `/usuarios` |
| Tipos de usuário | `/tipousuario` |

Os controllers implementam operações de consulta, criação, atualização e exclusão. Os caminhos específicos e os formatos dos dados devem ser consultados nos controllers correspondentes em `apiProjetoIntegrador/src/main/java/com/example/apiprojetointegrador/controller/`.

## Scripts do frontend

Execute os comandos na pasta `monitor-injecao_spmruru`:

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento Vite. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Pré-visualiza localmente a build de produção. |
| `npm run lint` | Executa a análise estática ESLint. |
| `npm run test` | Executa os testes com Vitest. |
| `npm run tipos` | Verifica os tipos TypeScript. |

## Configuração e observações

- `VITE_API_URL`: base da API utilizada pelo navegador. Por padrão, o frontend utiliza `/api`.
- `VITE_API_DESTINO`: destino do proxy `/api` do Vite. No Docker Compose, recebe `http://backend:8080`; em execução local, normalmente `http://localhost:8080`.
- `DB_URL`, `DB_USERNAME` e `DB_PASSWORD`: dados de conexão MySQL consumidos pelo backend no Docker Compose.
- Para publicar o frontend em produção, configure um servidor web para encaminhar as rotas da aplicação de página única (SPA) para `index.html` e defina uma estratégia de acesso à API adequada ao domínio publicado.

## Segurança

Nunca coloque senhas, tokens ou credenciais de banco diretamente no código-fonte ou em arquivos versionados. Utilize variáveis de ambiente e mantenha o `.env` fora do controle de versão. Em ambientes publicados, utilize HTTPS e configure corretamente as permissões de acesso e CORS da API.

## Desenvolvimento

Projeto desenvolvido no contexto de Projeto Integrador. Consulte os diretórios `apiProjetoIntegrador` e `monitor-injecao_spmruru` para detalhes de implementação de cada camada.
