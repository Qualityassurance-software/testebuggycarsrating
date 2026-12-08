# REGRAS DE NEGÓCIO IDENTIFICADAS
 
## Cadastro
- Todos os campos obrigatórios devem ser preenchidos.
  * Usuário.
  * Nome.
  * Sobrenome.
  * Senha.
  * Confirmação de senha.
- O Nome de usuário deve ser único.
- A senha deve coincidir com a confirmação da senha.
- Não é permitido cadastrar com campos obrigatorios em branco.
- A senha deve atender aos requisitos mínimos de segurança:
  * Conter pelo menos 6 caracteres.
  * Incluir letras maiúsculas e minúsculas.
  * Possuir ao menos um caractere especial.
  * Caracteres especiais aceitos: @, ?, /, !, %, $, #, &  = e +.

## Regras de Negócio - Login
- O usuário deve estar cadastrado.
- A senha informada deve ser válida.
- Não é permitido fazer login com campo em branco (usuario ou senha)
- O sistema deve permitir acesso apenas para usuários autenticados.

## Regras de Negócio - Catálogo
- O usuário pode visualizar marcas de veículos.
- O usuário pode visualizar modelos disponíveis.
- O usuário pode navegar entre as páginas do catálogo.
- É permitido fazer comentarios nos modelos do catalogo
- Não é permitido enviar comentários vazios.