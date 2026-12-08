const clientId = "a357eb65de0c443b850aca211df1b470"; 
const redirectUri = "https://moodtunes-self.vercel.app/"; // mesma do dashboard Spotify

const scopes = [
  "playlist-read-private",
  "playlist-modify-private",
  "playlist-modify-public",
  "user-read-email",
  "user-read-private"
];

// Inicia login
function loginWithSpotify() {
  const authEndpoint = "https://accounts.spotify.com/authorize";
  const url = `${authEndpoint}?client_id=${clientId}&redirect_uri=${encodeURIComponent(
    redirectUri
  )}&scope=${encodeURIComponent(scopes.join(" "))}&response_type=code&show_dialog=true`;

  window.location = url;
}

// Verifica se veio "code" na URL e troca por token
async function handleRedirect() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");

  if (code) {
    try {
      const response = await fetch("https://moodtunes-api-2zwg.onrender.com/auth/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });

      const data = await response.json();

      if (data.access_token) {
        localStorage.setItem("spotify_token", data.access_token);
        localStorage.setItem("spotify_refresh", data.refresh_token);

        console.log("Tokens recebidos:", data);

        // Remove "?code=..." da URL
        window.history.replaceState({}, document.title, redirectUri);

        // Atualiza interface (mostra ícone)
        updateUI();
      }
    } catch (err) {
      console.error("Erro ao trocar code por token:", err);
    }
  }
}

// Recuperar token salvo
function getSpotifyToken() {
  return localStorage.getItem("spotify_token");
}

// Atualiza interface dependendo se está logado ou não
function updateUI() {
  const token = getSpotifyToken();
  const loginBtn = document.getElementById("login-btn");
  const userBtn = document.querySelector(".user-btn");

  if (token) {
    // Esconde botão de login e mostra ícone do usuário
    if (loginBtn) loginBtn.style.display = "none";
    if (userBtn) userBtn.style.display = "block";
  } else {
    // Mostra botão de login e esconde ícone do usuário
    if (loginBtn) loginBtn.style.display = "inline-block";
    if (userBtn) userBtn.style.display = "none";
  }
}

// Inicializa
document.addEventListener("DOMContentLoaded", () => {
  // Botão de login (já no HTML)
  const loginBtn = document.getElementById("login-btn");
  if (loginBtn) loginBtn.onclick = loginWithSpotify;

  handleRedirect(); // tenta trocar code por token
  updateUI();
});
