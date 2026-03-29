const profileLinks = document.querySelectorAll('.profiles a');

profileLinks.forEach(link => {
  link.addEventListener('click', event => {
    const profileLink = event.currentTarget;
    const name = profileLink.dataset.name;
    const image = profileLink.dataset.image;

    if (name) {
      localStorage.setItem('perfilAtivoNome', name);
    }
    if (image) {
      localStorage.setItem('perfilAtivoImagem', image);
    }
  });
});