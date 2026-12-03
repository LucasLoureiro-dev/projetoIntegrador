const urlBase: string = (import.meta.env["VITE_API_URL"] as string | undefined) ?? "/api";

export class ErroApi extends Error {
  status: number;

  constructor(mensagem: string, status: number) {
    super(mensagem);
    this.status = status;
  }
}

async function lerResposta<T>(resposta: Response): Promise<T> {
  if (!resposta.ok) {
    throw new ErroApi(`A API respondeu com erro ${resposta.status}.`, resposta.status);
  }
  const texto = await resposta.text();
  if (texto === "") {
    return null as T;
  }
  return JSON.parse(texto) as T;
}

export async function buscarDados<T>(caminho: string): Promise<T> {
  let resposta: Response;
  try {
    resposta = await fetch(`${urlBase}${caminho}`, {
      headers: { Accept: "application/json" },
    });
  } catch {
    throw new ErroApi("Não foi possível conectar à API.", 0);
  }
  return lerResposta<T>(resposta);
}

export async function excluirDados(caminho: string): Promise<void> {
  let resposta: Response;
  try {
    resposta = await fetch(`${urlBase}${caminho}`, { method: "DELETE" });
  } catch {
    throw new ErroApi("Não foi possível conectar à API.", 0);
  }
  if (!resposta.ok) {
    throw new ErroApi(`A API respondeu com erro ${resposta.status}.`, resposta.status);
  }
}

export async function enviarDados<T>(caminho: string, corpo: unknown): Promise<T> {
  let resposta: Response;
  try {
    resposta = await fetch(`${urlBase}${caminho}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(corpo),
    });
  } catch {
    throw new ErroApi("Não foi possível conectar à API.", 0);
  }
  return lerResposta<T>(resposta);
}
