// Add your real public profile URLs here. Keep accounts you want to show.
const profiles = {
  discord:   { url: "", label: "@yourusername" },
  instagram: { url: "", label: "@yourusername" },
  tiktok:    { url: "", label: "@yourusername" },
  github:    { url: "", label: "github.com/yourusername" },
  youtube:   { url: "", label: "Your channel" },
  steam:     { url: "", label: "Your gaming profile" },
  minecraft: { url: "", label: "Your player profile" },
  website:   { url: "", label: "Your personal website" }
};

document.querySelectorAll("[data-link]").forEach(card => {
  const key = card.dataset.link;
  const profile = profiles[key];
  if (!profile) return;
  const small = card.querySelector("small");
  if (small) small.textContent = profile.label;
  if (profile.url && /^https:\\/\\//i.test(profile.url)) {
    card.href = profile.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
  } else {
    card.addEventListener("click", event => {
      event.preventDefault();
      alert("This link hasn't been added yet. Edit script.js and add your public profile URL.");
    });
  }
});
