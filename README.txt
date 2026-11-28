# Game Lobby — Sala de Espera com Chat

## Identificação do aluno

- **Nome:** Lucas José Monteiro Sales Barreto
- **Matrícula:** 1250115643
- **Instituição:** Universidade Veiga de Almeida (UVA)
- **Curso:** Análise e Desenvolvimento de Sistemas

## Sobre o projeto

O Game Lobby é uma aplicação web desenvolvida como projeto de extensão acadêmica. O sistema simula uma sala de espera de jogo, permitindo que diferentes participantes entrem em uma sala e conversem por meio de um chat em tempo real.

O projeto utiliza o Firebase Realtime Database para armazenar e sincronizar as mensagens e os jogadores conectados.

## Funcionalidades

- Entrada na sala utilizando um nome de usuário.
- Lista de jogadores conectados.
- Chat com envio e recebimento de mensagens em tempo real.
- Identificação do nome de quem enviou cada mensagem.
- Exibição do horário das mensagens.
- Atualização automática das mensagens e dos jogadores.
- Opção para sair da sala.
- Interface adaptável para computadores e celulares.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Firebase Authentication
- Firebase Realtime Database
- GitHub
- Netlify

## Estrutura do projeto

- `index.html` — Estrutura principal da aplicação.
- `style.css` — Estilização e identidade visual.
- `app.js` — Lógica do sistema e integração com Firebase.
- `README.txt` — Documentação do projeto.

## Como funciona

Ao acessar a aplicação, o usuário informa um nome para entrar na sala. Após a entrada, o sistema realiza uma autenticação anônima pelo Firebase e registra sua presença no banco de dados.

Os participantes podem visualizar quem está conectado e trocar mensagens pelo chat. As mensagens são sincronizadas automaticamente por meio do Firebase Realtime Database, permitindo que todos os usuários recebam as atualizações sem precisar recarregar a página.

## Configuração do Firebase

Para executar o projeto em outro ambiente, é necessário:

1. Criar um projeto no Firebase Console.
2. Registrar um aplicativo Web.
3. Configurar as informações do Firebase no arquivo `app.js`.
4. Ativar o método de autenticação anônima.
5. Criar um banco de dados no Firebase Realtime Database.
6. Configurar as regras de acesso do banco de dados.

## Execução do projeto

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Configure o Firebase conforme as instruções acima.
4. Abra o arquivo `index.html` utilizando a extensão Live Server.
5. Acesse a aplicação pelo navegador.

Para testar o funcionamento do chat, abra a aplicação em duas janelas diferentes, entre com nomes distintos e envie mensagens para verificar a sincronização em tempo real.

## Publicação

- **GitHub:** armazenamento e versionamento do código-fonte.
- **Netlify:** hospedagem e publicação da aplicação web.

## Objetivo acadêmico

O objetivo do projeto é aplicar conhecimentos de desenvolvimento web e integração com serviços em nuvem, utilizando o Firebase Realtime Database para desenvolver uma aplicação de comunicação em tempo real.
