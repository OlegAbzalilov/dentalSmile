document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tabs__btn');
    const tabPanels = document.querySelectorAll('.tabs__panel');

    if (!tabButtons.length || !tabPanels.length) return;

    tabButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab;
            const targetPanel = document.getElementById(`tab-${targetTab}`);

            if (!targetPanel) return;

            // Сбрасываем активное состояние со всех кнопок
            tabButtons.forEach((btn) => {
                btn.classList.remove('tabs__btn--active');
                btn.setAttribute('aria-selected', 'false');
            });

            // Скрываем все панели
            tabPanels.forEach((panel) => {
                panel.classList.remove('tabs__panel--active');
                panel.hidden = true;
            });

            // Активируем выбранную кнопку и панель
            button.classList.add('tabs__btn--active');
            button.setAttribute('aria-selected', 'true');
            targetPanel.classList.add('tabs__panel--active');
            targetPanel.hidden = false;
        });
    });
});
