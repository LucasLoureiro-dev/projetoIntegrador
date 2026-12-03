# PolymerTech · Monitor de Injeção

Monitoramento de injetoras de plástico da PolymerTech. Desenvolvido por HexHepta Automation. React + Vite + Bootstrap 5 + Recharts + react-router-dom.
Todos os dados vêm da API hospedada na AWS EC2.

## Rodar

```sh
npm install
cp .env.example .env
npm run dev
```

## Variáveis de ambiente

| Variável | Para quê |
| --- | --- |
| `VITE_API_URL` | Base da API usada pelo navegador. Em desenvolvimento use `/api` (proxy do Vite). |
| `VITE_API_DESTINO` | Endereço real da API (local: `http://localhost:8080`; EC2: o IP público). Usado só pelo proxy do Vite em desenvolvimento. |

Em produção, defina `VITE_API_URL` com a URL pública da API (de preferência HTTPS) e libere CORS no servidor, ou publique o front e a API sob o mesmo domínio.

## Rotas

- `/login`: escolha do perfil (Inspetor ou Gerente) e depois e-mail/CPF e senha (`?perfil=gerente|inspetor`).
- `/painel`: filtros na URL: `maquina`, `turno`, `de`, `ate`, `aba` (`visao|graficos|financeiro`, esta última só gerente), `criticidade` (`critico|atencao|informativo`).
- `/gerencia` (só gerente): comparativo de máquinas, `dias` (`7|30|60`).
- `/inspetores` (só gerente): lista, adiciona (`POST /usuarios`) e exclui (`DELETE /usuarios/{id}`) inspetores.

Sem sessão, qualquer rota redireciona para `/login?redirecionar=<URL completa>` e volta para a mesma tela depois do login.

## Perfis

O perfil vem de `/tipousuario`: descrição com "gerente" vira Gerente; qualquer outro tipo vira Inspetor.

## Servidor web em produção

O servidor precisa devolver `index.html` para qualquer rota (SPA), por exemplo `try_files $uri /index.html;` no Nginx.

## Tema e marca

- O botão de sol/lua alterna entre tema escuro e claro e lembra a escolha no navegador.
- Nomes da empresa e do crédito da desenvolvedora ficam em `src/lib/marca.ts`. Para esconder o crédito, use `MOSTRAR_CREDITO_DESENVOLVEDORA = false`.
- A foto da injetora do login é `public/injetora.webp` (fundo transparente).

## Ajustes de alerta e financeiro

- Os limites que disparam alertas ficam em `src/lib/alertas.ts` (`LIMITES`).
- Os parâmetros financeiros (preço, custos) ficam em `src/lib/financeiro.ts`.
- A API já entrega qualidade e desperdício em % (0 a 100); o front não divide mais por 10.
- Gerente entra por qualquer perfil e tem acesso total. Inspetor só acessa o Painel.
