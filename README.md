# Backend Energia

## Descrição

Sistema desenvolvido para o SESI com o objetivo de registrar equipamentos e locais, acompanhar o consumo de energia elétrica e identificar possíveis desperdícios.

## Diagrama de Classes

O diagrama de classes representa as classes Usuario e Consumo, seus atributos, métodos e o relacionamento entre elas.

![Diagrama de Classes](docs/der_energia.png)

## Tecnologias

- Node.js
- JavaScript
- Express
- MySQL
- MariaDB
- Insomnia
- Visual Studio Code

## Passo a passo para testar

1. Instale o Node.js.
2. Abra a pasta `backend_energia` no VS Code.
3. Abra o XAMPP e inicie o MySQL.
4. Acesse o phpMyAdmin.
5. Importe o arquivo `db/script.sql` para criar e popular o banco de dados.
6. Abra o terminal do VS Code.
7. Instale as dependências:

```bash
npm install
```

8. Inicie o servidor:

```bash
npm run dev
```

9. O servidor estará disponível em:

```text
http://localhost:3000
```

10. Abra o Insomnia e teste as rotas da API.


## Prints dos testes no Insomnia

## Listar usuários 

![Listar usuários](docs/listar.usuario.png)

## Buscar usuário

![Buscar usuários](docs/buscar.id.png)

## Cadastrar usuário 

![Cadastro de usuário](docs/cadastrar.usuario.png)

## Atualizar usuário 

![Atualizar usuário](docs/atualizar.usuario.png)

## Excluir usuário 

![Excluir usuário](docs/excluir.usuario.png)

## Fazer login 

![Fazer login](docs/teste.login.png)

## Listar consumos 

![Listar consumos](docs/listar.consumos.png)

## Buscar consumos 

![Buscar consumos](docs/buscar.id.consumo.png)

## Excluir consumo 

![Excluir consumo](docs/excluir.consumo.png)

## Calcular média

![Calcular média](docs/resumo.consumo.png)










