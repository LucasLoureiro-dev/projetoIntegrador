import { buscarDados, enviarDados, excluirDados } from "./api";

export type UsuarioApi = {
  id: number;
  nome: string;
  cpf: string;
  senha: string;
  email: string;
  id_tipo_usuario: number;
};

export type TipoUsuarioApi = {
  id_tipo_usuario: number;
  ds_tipo_usuario: string;
};

export type NovoUsuario = {
  nome: string;
  cpf: string;
  senha: string;
  email: string;
  id_tipo_usuario: number;
};

export function listarUsuarios(): Promise<UsuarioApi[]> {
  return buscarDados<UsuarioApi[]>("/usuarios");
}

export function listarTiposUsuario(): Promise<TipoUsuarioApi[]> {
  return buscarDados<TipoUsuarioApi[]>("/tipousuario");
}

export async function excluirUsuario(id: number): Promise<void> {
  await excluirDados(`/usuarios/${id}`);
}

export async function cadastrarUsuario(novo: NovoUsuario): Promise<void> {
  const existentes = await listarUsuarios();
  const emailNovo = novo.email.trim().toLowerCase();

  for (const usuario of existentes) {
    const mesmoEmail = String(usuario.email).trim().toLowerCase() === emailNovo;
    const mesmoCpf = String(usuario.cpf).replace(/\D/g, "") === novo.cpf;
    if (mesmoEmail || mesmoCpf) {
      throw new Error("Já existe um usuário com esse e-mail ou CPF.");
    }
  }

  await enviarDados<unknown>("/usuarios", novo);
}
