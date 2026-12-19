// Public profile links for SMUTIII.
const profiles = {
  discord:   { url: "", label: "2mpm_ — username only" },
  instagram: { url: "", label: "Not added" },
  tiktok:    { url: "https://www.tiktok.com/@2mpm__", label: "@2mpm__" },
  github:    { url: "", label: "Not added" },
  youtube:   { url: "https://www.youtube.com/@Smoothieishere-y2y", label: "@Smoothieishere-y2y" },
  steam:     { url: "", label: "Not added" },
  minecraft: { url: "https://namemc.com/minecraft-names/", label: "2mpm — search NameMC" },
  website:   { url: "", label: "Not added" }
};

document.querySelectorAll("[data-link]").forEach(card => {
  const key = card.dataset.link;
  const profile = profiles[key];
  if (!profile) return;
  const small = card.querySelector("small");
  if (small) small.textContent = profile.label;
  if (profile.url) {
    card.href = profile.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  } else {
    card.removeAttribute("href");
    card.setAttribute("aria-disabled", "true");
    card.style.cursor = "default";
    card.addEventListener("click", event => event.preventDefault());
  }
});
