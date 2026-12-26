document.addEventListener('DOMContentLoaded', () => {
    const accordion = document.querySelector('.js-accordion');
    if (!accordion) return;

    const items = accordion.querySelectorAll('.accordion__item');

    items.forEach((item) => {
        const trigger = item.querySelector('.js-accordion-trigger');
        const panel = item.querySelector('.accordion__panel');

        if (!trigger || !panel) return;

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('accordion__item--open');

            // Закрываем все остальные вопросы
            items.forEach((otherItem) => {
                otherItem.classList.remove('accordion__item--open');
                const otherTrigger = otherItem.querySelector('.js-accordion-trigger');
                const otherPanel = otherItem.querySelector('.accordion__panel');
                if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                if (otherPanel) otherPanel.hidden = true;
            });

            // Если текущий пункт был закрыт — открываем его
            if (!isOpen) {
                item.classList.add('accordion__item--open');
                trigger.setAttribute('aria-expanded', 'true');
                panel.hidden = false;
            }
        });
    });
});

