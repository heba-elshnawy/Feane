function toggleMenu() {
    const nav = document.querySelector('nav ul');
    const hamburger = document.getElementById('hamburger');
    nav.classList.toggle('open');
    hamburger.classList.toggle('active');
  }
  document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('nav ul').classList.remove('open');
      document.getElementById('hamburger').classList.remove('active');
    });
  });
