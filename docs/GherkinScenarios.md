# Funcionalidade: Cadastro de usuário

## Cenários positivos

### CT-001: Cadastro com dados válidos

```gherkin
Cenário: Cadastro com dados válidos
  Dado que o usuário está na página de cadastro
  Quando preencher todos os campos obrigatórios com dados válidos
  E clicar no botão "Register"
  Então o sistema deve realizar o cadastro com sucesso
```
## Cenários negativos

### CT-002 - Impedir cadastro com dados inválidos

```gherkin
 Cenário: Cadastro com dados invalidos
  Dado que o usuário está na página de cadastro
  Quando preencher os campos obrigatórios com dados inválidos
  E clicar no botão "Register"
  Então o sistema não deve permitir o cadastro
  E deve exibir uma mensagem de correçao de dados
  ```
 ### CT-003: Impedir cadastro com campos obrigatórios vazios

```gherkin
Cenário: Cadastro com campos obrigatórios vazios
  Dado que o usuário está na página de cadastro
  Quando deixar os campos obrigatórios vazios
  E clicar no botão "Register"
  Então o sistema não deve permitir o cadastro
  E deve exibir uma mensagem de validação
   ```
# Funcionalidade: Login de usuário

## Cenários positivos

### CT-001: Login com dados válidos

```gherkin
 Cenário: Login com dados validos
  Dado que o usuário está na página de Login
  Quando preencher os campos de usuario e senha com dados validos
  E clicar no botão "Login"
  Então o sistema deve permitir o acceso 
  E deve redirecionar o usuário para a pagina principal
```

## Cenários negativos 

### CT-002: Login com dados inválidos


```gherkin
 Cenário: Login com credenciais inválidas
   Dado que o usuário está na página de Login
  Quando preencher os campos de usuario e senha com credenciais inválidas
  E clicar no botão "Login"
  Então o sistema não deve permitir o acceso 
  E deve exibir uma mensagem de erro informando que as credenciais são inválidas
  ```
  # Funcionalidade: Catálogo de veículos

## Cenários positivos

### CT-001: Visualizar catálogo de veículos

```gherkin
Cenário: Visualização do catálogo de veículos
  Dado que o usuário está na página inicial
  Quando acessar o catálogo de veículos
  Então o sistema deve exibir os veículos disponíveis
```

# Funcionalidade: Catálogo de veículos

## Cenários positivos

### CT-001: Selecionar modelo Lamborghini Veneno com sucesso

```gherkin
Cenário: Selecionar modelo Lamborghini Veneno
  Dado que o usuário está na página inicial
  Quando acessar o catálogo de veículos
  E selecionar a marca Lamborghini
  E localizar o modelo Veneno
  Então o modelo Veneno deve estar visível
  E o usuário deve conseguir selecioná-lo
```

## Cenários positivos

### CT-002: Selecionar modelo Lamborghini aventador com sucesso

```gherkin
Cenário: Selecionar modelo Lamborghini aventador
  Dado que o usuário está na página inicial
  Quando acessar o catálogo de veículos
  E selecionar a marca Lamborghini
  E localizar o modelo aventador
  Então o modelo Veneno deve estar visível
  E o usuário deve conseguir selecioná-lo
```
