/*
  1) Cole aqui a configuração do seu projeto Firebase.
  2) No Firebase Console, ative Authentication > Sign-in method > Anonymous.
  3) Crie o Realtime Database e publique as regras indicadas no README.
*/
const firebaseConfig = {
  apiKey: "AIzaSyA07mUjrAhGLEDHq2HpL8S7QJhpoAmemsA",
  authDomain: "sala-de-espera-5c840.firebaseapp.com",
  databaseURL: "https://sala-de-espera-5c840-default-rtdb.firebaseio.com/",
  projectId: "sala-de-espera-5c840",
  storageBucket: "sala-de-espera-5c840.firebasestorage.app",
  messagingSenderId: "285221366647",
  appId: "1:285221366647:web:d20918e795baa75dc00f72"
};

const loginScreen = document.getElementById("login-screen");
const lobbyScreen = document.getElementById("lobby-screen");
const nameForm = document.getElementById("name-form");
const nicknameInput = document.getElementById("nickname");
const messageForm = document.getElementById("message-form");
const messageInput = document.getElementById("message-input");
const messagesBox = document.getElementById("messages");
const playersBox = document.getElementById("players-list");
const playerCount = document.getElementById("player-count");
const leaveButton = document.getElementById("leave-button");

let auth, db, currentUser = null, nickname = "";
let messagesRef, playersRef, myPresenceRef;

function showError(message) { alert(message); }

function firebaseReady() {
  return firebaseConfig.apiKey !== "COLE_SUA_API_KEY" &&
         firebaseConfig.databaseURL !== "COLE_SUA_DATABASE_URL";
}

function startFirebase() {
  if (!firebaseReady()) {
    showError("Antes de entrar, configure os dados do Firebase no arquivo app.js. Veja o passo a passo no README.");
    return false;
  }
  if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.database();
  return true;
}

nameForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  nickname = nicknameInput.value.trim();
  if (nickname.length < 2) return showError("Digite um nome com pelo menos 2 caracteres.");
  if (!startFirebase()) return;

  try {
    const credential = await auth.signInAnonymously();
    currentUser = credential.user;
    await enterLobby();
  } catch (error) {
    console.error(error);
    showError("Não foi possível conectar ao Firebase: " + error.message);
  }
});

async function enterLobby() {
  loginScreen.classList.add("hidden");
  lobbyScreen.classList.remove("hidden");
  messagesRef = db.ref("messages");
  playersRef = db.ref("players");
  myPresenceRef = playersRef.child(currentUser.uid);

  await myPresenceRef.onDisconnect().remove();
  await myPresenceRef.set({ name: nickname, joinedAt: firebase.database.ServerValue.TIMESTAMP });

  listenForPlayers();
  listenForMessages();
}

function listenForPlayers() {
  playersRef.on("value", (snapshot) => {
    const players = snapshot.val() || {};
    const entries = Object.entries(players).sort((a,b) => (a[1].joinedAt || 0) - (b[1].joinedAt || 0));
    playerCount.textContent = entries.length;
    playersBox.replaceChildren();
    if (!entries.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "Nenhum jogador conectado.";
      playersBox.appendChild(empty);
      return;
    }
    entries.forEach(([uid, player]) => {
      const item = document.createElement("div");
      item.className = "player";
      const avatar = document.createElement("div");
      avatar.className = "avatar";
      avatar.textContent = (player.name || "?").charAt(0).toUpperCase();
      const info = document.createElement("div");
      const name = document.createElement("div");
      name.className = "player-name";
      name.textContent = player.name || "Jogador";
      if (uid === currentUser.uid) name.textContent += " (você)";
      const status = document.createElement("div");
      status.className = "player-status";
      status.textContent = "● Online";
      info.append(name, status);
      item.append(avatar, info);
      playersBox.appendChild(item);
    });
  });
}

function listenForMessages() {
  messagesRef.limitToLast(100).on("child_added", (snapshot) => {
    const msg = snapshot.val();
    if (!msg) return;
    const empty = messagesBox.querySelector(".empty");
    if (empty) empty.remove();

    const wrapper = document.createElement("div");
    wrapper.className = "message" + (msg.uid === currentUser.uid ? " mine" : "");
    const meta = document.createElement("div");
    meta.className = "message-meta";
    const date = msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString("pt-BR", {hour:"2-digit", minute:"2-digit"}) : "";
    meta.textContent = (msg.name || "Jogador") + (date ? " • " + date : "");
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = msg.text || "";
    wrapper.append(meta, bubble);
    messagesBox.appendChild(wrapper);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  });
}

messageForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text || !currentUser) return;
  messageInput.disabled = true;
  try {
    await messagesRef.push({
      uid: currentUser.uid,
      name: nickname,
      text: text,
      createdAt: firebase.database.ServerValue.TIMESTAMP
    });
    messageInput.value = "";
  } catch (error) {
    showError("Erro ao enviar mensagem: " + error.message);
  } finally {
    messageInput.disabled = false;
    messageInput.focus();
  }
});

leaveButton.addEventListener("click", async () => {
  try {
    if (myPresenceRef) await myPresenceRef.remove();
    if (auth && auth.currentUser) await auth.signOut();
  } finally {
    location.reload();
  }
});
