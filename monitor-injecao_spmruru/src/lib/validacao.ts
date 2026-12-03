export function apenasNumeros(texto: string): string {
  return texto.replace(/\D/g, "");
}

export function validarDadosUsuario(
  nome: string,
  cpf: string,
  email: string,
  senha: string,
): string | null {
  if (nome.trim().length < 2) {
    return "Informe o nome completo.";
  }
  if (apenasNumeros(cpf).length !== 11) {
    return "O CPF precisa ter 11 números.";
  }
  if (!email.includes("@") || email.trim().length < 5) {
    return "Informe um e-mail válido.";
  }
  if (senha.length < 6) {
    return "A senha precisa ter pelo menos 6 caracteres.";
  }
  return null;
}
