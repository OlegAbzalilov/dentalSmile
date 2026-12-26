document.addEventListener('DOMContentLoaded', () => {
    const sliders = document.querySelectorAll('.js-compare-slider');

    if (!sliders.length) return;

    sliders.forEach((slider) => {
        const beforeWrap = slider.querySelector('.js-compare-before');
        const beforeImg = slider.querySelector('.compare-slider__img--before');
        const rangeInput = slider.querySelector('.js-compare-range');
        const divider = slider.querySelector('.js-compare-divider');

        if (!beforeWrap || !beforeImg || !rangeInput || !divider) return;

        // Фиксируем ширину фото «До» равной ширине всего контейнера, чтобы оно обрезалось, а не сжималось
        const syncImageWidth = () => {
            beforeImg.style.width = `${slider.offsetWidth}px`;
        };

        const updateSlider = (value) => {
            beforeWrap.style.width = `${value}%`;
            divider.style.left = `${value}%`;
        };

        syncImageWidth();
        updateSlider(rangeInput.value);

        rangeInput.addEventListener('input', (event) => {
            updateSlider(event.target.value);
        });

        window.addEventListener('resize', syncImageWidth);
    });
});
