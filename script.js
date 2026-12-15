// Effet "machine à écrire" sur le slogan de l'accueil
const slogan = document.getElementById("slogan");

if (slogan && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const texte = slogan.textContent;
  slogan.setAttribute("aria-label", texte);
  slogan.textContent = "";

  const lettres = document.createElement("span");
  const curseur = document.createElement("span");
  curseur.className = "cursor";
  curseur.setAttribute("aria-hidden", "true");
  slogan.append(lettres, curseur);

  let i = 0;
  const ecrire = () => {
    lettres.textContent = texte.slice(0, ++i);
    if (i < texte.length) setTimeout(ecrire, 70);
  };
  setTimeout(ecrire, 400);
}
