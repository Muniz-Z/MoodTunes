const hamburger = document.getElementById("hamburger");
const overlayMenu = document.createElement("div");

// Criar overlay para o menu
overlayMenu.classList.add("overlay-menu");
overlayMenu.setAttribute("hidden", "");
overlayMenu.innerHTML = `
  <ul>
    <li><a href="#">Início</a></li>
    <li><a href="#">Playlists</a></li>
    <li><a href="#">Sobre</a></li>
    <li><a href="#">Contato</a></li>
  </ul>
`;

document.body.appendChild(overlayMenu);

// Toggle do menu
hamburger.addEventListener("click", () => {
  const isExpanded = hamburger.getAttribute("aria-expanded") === "true";

  hamburger.setAttribute("aria-expanded", !isExpanded);

  if (isExpanded) {
    overlayMenu.setAttribute("hidden", "");
  } else {
    overlayMenu.removeAttribute("hidden");
  }
});

// Fechar ao clicar fora ou em um link
overlayMenu.addEventListener("click", (e) => {
  if (e.target.tagName === "A" || e.target === overlayMenu) {
    overlayMenu.setAttribute("hidden", "");
    hamburger.setAttribute("aria-expanded", "false");
  }
});
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", async () => {
    const mood = card.getAttribute("data-mood");
    
    // Atualiza interface
    document.querySelector("#playlist span").textContent = 
      `🎶 Criando sua playlist perfeita para quando você está ${mood}...`;

    // 🔹 MOCK local (simulação)
    const playlists = {
      animado: ["Can't Stop - RHCP", "Uptown Funk - Bruno Mars", "Happy - Pharrell"],
      relax: ["Weightless - Marconi Union", "Sunset Lover - Petit Biscuit", "Ocean Eyes - Billie Eilish"],
      focado: ["Lofi Hip Hop Beats", "Brain Food - Spotify", "Focus Now"],
      triste: ["Someone Like You - Adele", "Fix You - Coldplay", "Drivers License - Olivia Rodrigo"],
      confiante: ["Stronger - Kanye West", "Eye of the Tiger - Survivor", "Lose Yourself - Eminem"]
    };

    const tracks = playlists[mood] || ["Nenhuma música encontrada"];

    // Limpa lista e adiciona as novas
    const ul = document.querySelector("#playlist-tracks");
    ul.innerHTML = "";
    tracks.forEach(track => {
      const li = document.createElement("li");
      li.textContent = track;
      ul.appendChild(li);
    });

    // 🔹 FUTURO: chamada Spotify API
    /*
    const response = await fetch(`https://api.spotify.com/v1/search?q=${mood}&type=playlist`, {
      headers: {
        "Authorization": "Bearer SEU_ACCESS_TOKEN"
      }
    });
    const data = await response.json();
    console.log(data);
    */
  });
});
// Dropdown para logout
const userBtn = document.querySelector(".user-btn");
let logoutMenu;

if (userBtn) {
  userBtn.addEventListener("click", () => {
    // Se já existir o menu, remove
    if (logoutMenu) {
      logoutMenu.remove();
      logoutMenu = null;
      return;
    }

    // Cria menu
    logoutMenu = document.createElement("div");
    logoutMenu.classList.add("logout-menu");
    logoutMenu.innerHTML = `<button id="logout-btn">Sair</button>`;
    document.body.appendChild(logoutMenu);

    // Posiciona abaixo do ícone
    const rect = userBtn.getBoundingClientRect();
    logoutMenu.style.position = "absolute";
    logoutMenu.style.top = `${rect.bottom + 5}px`;
    logoutMenu.style.left = `${rect.left}px`;

    // Evento do botão sair
    document.getElementById("logout-btn").addEventListener("click", () => {
      localStorage.removeItem("spotify_token");
      localStorage.removeItem("spotify_refresh");
      updateUI();
      logoutMenu.remove();
      logoutMenu = null;
    });
  });
}
