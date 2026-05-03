# A Távola Gamer - Fórum

**Entrega Preliminar de Back-End - 2º Período de TI**
**Aluno:** Luiz Fellipe 

Este é o projeto preliminar do back-end para o fórum "A Távola Gamer". O sistema foi construído utilizando HTML/CSS/JS puros no Front-End, e Node.js com Express e SQLite no Back-End.

## Funcionalidades Implementadas (Entrega Preliminar):
- Configuração do servidor Express.
- Conexão com banco de dados local SQLite.
- Rota principal de teste do servidor (`GET /`).
- Criação automática da tabela de `usuarios` no primeiro acesso.
- Rota de cadastro recebendo dados e inserindo no banco (`POST /api/registrar`).

## Como testar o projeto:

1. Certifique-se de ter o Node.js instalado na máquina.
2. Abra o terminal na pasta raiz do projeto e instale as dependências:
   npm install

3. Inicie o servidor rodando o comando:
   node server.js

4. O servidor iniciará na porta 3000. 
   - Para verificar o status da API, acesse: http://localhost:3000/
   - Para acessar a interface visual do site, acesse: http://localhost:3000/index.html