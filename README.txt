PROJETO: GAME LOBBY - SALA DE ESPERA COM CHAT
================================================

O projeto já está montado. Você só precisa configurar o Firebase e publicar.

ARQUIVOS
- index.html: estrutura da página.
- style.css: aparência e layout.
- app.js: conexão com Firebase, jogadores online e mensagens.

PARTE 1 - CONFIGURAR O FIREBASE
1. Acesse https://console.firebase.google.com/
2. Clique em "Adicionar projeto" e crie um projeto (ex.: projeto-chat-uva).
3. No menu do projeto, clique na engrenagem > Configurações do projeto.
4. Em "Seus apps", clique no ícone </> (Web), dê um apelido e registre o app.
5. O Firebase mostrará um bloco firebaseConfig. Copie os valores.
6. Abra o arquivo app.js e substitua os textos COLE_SUA... pelos valores correspondentes.
   Exemplo: apiKey: "COLE_SUA_API_KEY" vira apiKey: "AIza...."
   Não apague as aspas nem as vírgulas.

PARTE 2 - ATIVAR LOGIN ANÔNIMO
1. No Firebase, abra Authentication.
2. Clique em "Começar" (se aparecer).
3. Abra "Sign-in method" / "Método de login".
4. Ative "Anonymous" / "Anônimo" e salve.

PARTE 3 - CRIAR O REALTIME DATABASE
1. No menu Firebase, abra "Realtime Database".
2. Clique em "Criar banco de dados".
3. Escolha uma região sugerida e continue.
4. Depois de criado, copie a URL do banco (começa geralmente com https:// e termina em -default-rtdb.firebaseio.com ou firebasedatabase.app).
5. Cole essa URL no campo databaseURL do app.js.
6. Abra a aba "Regras" (Rules), substitua pelas regras abaixo e clique em Publicar:

{
  "rules": {
    ".read": false,
    ".write": false,
    "messages": {
      ".read": "auth != null",
      ".write": "auth != null",
      ".indexOn": ["createdAt"]
    },
    "players": {
      ".read": "auth != null",
      "$uid": {
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}

Essas regras exigem que o visitante esteja autenticado anonimamente. Mensagens e lista de jogadores ficam disponíveis aos usuários autenticados. Para um trabalho acadêmico, use apenas dados fictícios e não publique informações pessoais.

PARTE 4 - TESTAR NO COMPUTADOR
1. Salve os arquivos.
2. Abra o index.html no navegador (duplo clique).
3. Digite um nome e entre.
4. Para testar duas pessoas, abra o mesmo endereço em uma janela anônima ou em outro navegador e entre com outro nome.
5. Envie mensagens e confira se aparecem nas duas janelas.

Se abrir o arquivo diretamente e o navegador bloquear algo, use a extensão "Live Server" do VS Code:
- Abra o VS Code.
- Clique em Extensions (ícone de quadradinhos).
- Pesquise "Live Server" e instale.
- Abra a pasta do projeto.
- Clique com o botão direito em index.html > Open with Live Server.

PARTE 5 - PUBLICAR NO GITHUB
1. Acesse https://github.com/ e entre na sua conta.
2. Clique em New repository.
3. Nome: sala-espera-firebase
4. Deixe Public e clique em Create repository.
5. Clique em "uploading an existing file".
6. Arraste os 4 arquivos (index.html, style.css, app.js e README.txt) para a página.
7. Clique em Commit changes.

PARTE 6 - PUBLICAR NO NETLIFY
1. Acesse https://www.netlify.com/ e entre/cadastre-se.
2. No painel, escolha Add new site > Import an existing project.
3. Conecte ao GitHub e autorize se pedir.
4. Escolha o repositório sala-espera-firebase.
5. Como é um site HTML simples, não precisa preencher Build command nem Publish directory (se pedir diretório, use .).
6. Clique em Deploy.
7. Quando terminar, abra o endereço .netlify.app e teste o chat.

ANTES DE ENTREGAR
- Teste com duas janelas/navegadores.
- Confira se o chat atualiza em tempo real.
- Entregue o link do repositório GitHub.
- Entregue o link publicado no Netlify.

OBSERVAÇÃO
O Firebase Web config identifica o projeto, mas não substitui as regras do banco. Nunca coloque senhas ou dados pessoais no código. As regras deste projeto limitam as operações a usuários autenticados anonimamente; para produção, seria necessário adicionar validações, moderação e limites contra spam.
