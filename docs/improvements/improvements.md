# Melhorias Identificadas

## IMP-001 - Melhorar a experiência da página inicial

### Evidência
![Página Inicial](./evidences/imp-001-homepage.png)

### Situação Atual
A página inicial apresenta apenas as opções de login e cadastro, sem explicar claramente o objetivo da aplicação.

### Sugestão
Adicionar uma seção introdutória com uma breve descrição da plataforma, explicando que os usuários podem visualizar, avaliar e votar em diferentes modelos de carros.

Também seria interessante incluir:
- Um botão de destaque ("Começar Agora");
- Um resumo das funcionalidades principais;
- Informações sobre como funciona o sistema de avaliação.

### Benefício Esperado
Os novos usuários compreenderão mais rapidamente o propósito da plataforma, reduzindo dúvidas durante a navegação e aumentando o engajamento.

### Prioridade
Média

## IMP-002 - Adicionar e-mail para recuperação de conta

### Evidência

![Tela de registro](evidences/imp-002-register.png)

### Situação Atual

O processo de cadastro solicita apenas um nome de usuário (Login) e senha. Não existe associação da conta a um endereço de e-mail ou número de telefone.

### Problema

Caso o usuário esqueça o nome de usuário ou a senha, não há um meio claro de recuperação de acesso à conta.

### Sugestão

Adicionar um campo obrigatório de e-mail durante o cadastro e implementar uma funcionalidade de recuperação de senha por e-mail.

Opcionalmente, permitir também a associação de um número de telefone para recuperação adicional de conta.

### Benefício Esperado

- Facilitar a recuperação de acesso.
- Melhorar a experiência do usuário.
- Reduzir a perda de contas.
- Aumentar a segurança e confiabilidade da plataforma.

### Prioridade

Alta

## IMP-003 - Melhorar a experiência de navegação e conteúdo dos veículos

### Evidência

![Página Inicial](evidences/imp-003-navigation.png)

### Situação Atual

A plataforma apresenta informações limitadas sobre os veículos e não disponibiliza recursos que facilitem a navegação e a busca de modelos específicos.

### Sugestão

Implementar melhorias voltadas para a experiência do usuário, incluindo:

- Ampliação da galeria de imagens dos veículos;
- Inclusão de vídeos relacionados aos veículos;
- Integração com plataformas externas como YouTube, Instagram e Facebook;
- Implementação de um campo de busca para localizar rapidamente marcas e modelos;
- Adição de filtros para facilitar a navegação no catálogo;
- Melhoria da organização visual das páginas de veículos.

### Problema

À medida que o catálogo de veículos cresce, os usuários podem encontrar dificuldades para localizar modelos específicos e obter informações suficientes para realizar avaliações mais completas.

### Benefício Esperado

- Melhor experiência de navegação;
- Maior facilidade para encontrar veículos específicos;
- Aumento do engajamento dos usuários;
- Acesso a mais conteúdo informativo sobre os modelos;
- Melhor aproveitamento da plataforma.

### Prioridade

Média

## IMP-005 - Permitir a edição de comentários publicados

### Evidência

![Página Inicial](evidences/imp-005-editar-comentario.png)

### Situação Atual

Atualmente, após publicar um comentário, o usuário não possui a opção de editá-lo. Qualquer erro de digitação, informação incorreta ou mudança de opinião não pode ser corrigida posteriormente.

### Problema

Os usuários ficam impossibilitados de atualizar ou corrigir seus comentários, o que pode resultar em informações desatualizadas, erros de escrita e uma experiência menos flexível na plataforma.

### Sugestão

Permitir que os usuários editem os comentários publicados por eles mesmos.

A funcionalidade pode disponibilizar uma opção de edição no comentário, permitindo corrigir erros, complementar informações ou atualizar a opinião sobre o veículo sem a necessidade de excluir e criar um novo comentário.

### Benefício Esperado

Maior flexibilidade para os usuários;
Possibilidade de corrigir erros de digitação ou informação; Comentários mais precisos e atualizados;
Melhor experiência de uso da plataforma; Maior qualidade e confiabilidade do conteúdo publicado.

### Prioridade
Média.

## IMP-006 - Adicionar identificadores para automação de 

### Evidência

![Página Inicial](evidences/imp-006-seletor.png)

### Situação Atual

Alguns cenários automatizados dependem da posição dos elementos na página (first(), eq()) ou de classes CSS que podem ser alteradas durante evoluções da interface.

### Problema

Alterações visuais ou estruturais da página podem causar falhas nos testes automatizados, aumentando o esforço de manutenção.

### Sugestão

Adicionar atributos dedicados para automação, por exemplo:

<a data-testid="brand-lamborghini">
<a data-testid="pagination-next">
<a data-testid="model-huracan">
 
permitindo seletores como:


cy.get('[data-testid="brand-lamborghini"]').click()
 
cy.get('[data-testid="pagination-next"]').click()
 
cy.get('[data-testid="model-huracan"]').click()

### Benefício Esperado

Maior estabilidade dos testes automatizados;
Menor dependência da estrutura visual da página;
Redução do esforço de manutenção;
Maior confiabilidade da suíte de testes.

### Prioridade 

Média

