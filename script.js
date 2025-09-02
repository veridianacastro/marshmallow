// Aguarda a página inteira (incluindo imagens) ser totalmente carregada
window.onload = function() {

  // --- CÓDIGO DE ATIVAÇÃO DO CARROSSEL SWIPER.JS ---
  var swiper = new Swiper(".mySwiper", {
    // Efeito padrão 'slide'
    slidesPerView: 1, 
    spaceBetween: 20,
    loop: true,
    grabCursor: true,
    centeredSlides: true,

    // CORREÇÃO: Força a mesma altura para todos os slides
    autoHeight: false,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    
    // Breakpoints para responsividade
    breakpoints: {
      // Quando a largura da tela for 640px ou mais
      640: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      // Quando a largura da tela for 1024px ou mais
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

}; // Fim do window.onload


// --- CÓDIGO DO MENU HAMBÚRGUER ---
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Alterna a classe para mostrar/esconder o menu
        nav.classList.toggle('nav-active');
        // Animação do ícone do hambúrguer
        burger.classList.toggle('toggle');
    });

    // Adiciona a funcionalidade de fechar o menu ao clicar em um link (para mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
            }
        });
    });
};

navSlide(); // Executa a função do menu