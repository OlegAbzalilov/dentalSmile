document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');

    if (!burgerBtn || !navMenu) return;

    const toggleMenu = (forceClose = false) => {
        const isOpen = forceClose ? false : !navMenu.classList.contains('nav--open');

        navMenu.classList.toggle('nav--open', isOpen);
        burgerBtn.classList.toggle('burger--active', isOpen);
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    burgerBtn.addEventListener('click', () => toggleMenu());

    // Закрываем меню при клике по ссылке навигации
    navMenu.querySelectorAll('.nav__link').forEach((link) => {
        link.addEventListener('click', () => toggleMenu(true));
    });

    // Закрываем меню при клике вне шапки
    document.addEventListener('click', (event) => {
        if (!navMenu.classList.contains('nav--open')) return;
        if (!event.target.closest('.header')) {
            toggleMenu(true);
        }
    });

    // Закрываем меню по клавише Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('nav--open')) {
            toggleMenu(true);
        }
    });

    // Автоматическое обновление года в футере
    const currentYear = new Date().getFullYear();
    document.querySelectorAll('.js-current-year').forEach((el) => {
        el.textContent = currentYear;
    });

});
