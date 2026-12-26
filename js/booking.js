document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('booking-form');
    if (!form) return;

    const serviceSelect = document.getElementById('booking-service');
    const doctorRadios = form.querySelectorAll('input[name="doctor"]');
    const dateInput = document.getElementById('booking-date');
    const timeSlots = form.querySelectorAll('.time-slot');
    const timeHiddenInput = document.getElementById('booking-time');
    const nameInput = document.getElementById('booking-name');
    const phoneInput = document.getElementById('booking-phone');

    // Элементы правого талона (Summary)
    const summaryService = document.getElementById('summary-service');
    const summaryDoctor = document.getElementById('summary-doctor');
    const summaryDate = document.getElementById('summary-date');
    const summaryTime = document.getElementById('summary-time');

    // Ошибки и экран успеха
    const errorName = document.getElementById('error-name');
    const errorPhone = document.getElementById('error-phone');
    const bookingLayout = document.querySelector('.booking-layout');
    const successBlock = document.getElementById('booking-success');
    const successText = document.getElementById('booking-success-text');

    // 1. Ограничиваем выбор даты (минимум — сегодня)
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;

    const formatDateRu = (isoDate) => {
        if (!isoDate) return 'Не выбрана';
        const [year, month, day] = isoDate.split('-');
        return `${day}.${month}.${year}`;
    };

    summaryDate.textContent = formatDateRu(today);

    // 2. Автовыбор врача из URL (?doctor=volkov)
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedDoctor = urlParams.get('doctor');
    if (preselectedDoctor) {
        doctorRadios.forEach((radio) => {
            if (radio.value === preselectedDoctor) {
                radio.checked = true;
                summaryDoctor.textContent = radio.dataset.name;
            }
        });
    }

    // 3. Обновление талона при изменении услуги, врача, даты и времени
    serviceSelect.addEventListener('change', () => {
        summaryService.textContent = serviceSelect.value;
    });

    doctorRadios.forEach((radio) => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                summaryDoctor.textContent = radio.dataset.name;
            }
        });
    });

    dateInput.addEventListener('change', () => {
        summaryDate.textContent = formatDateRu(dateInput.value);
    });

    timeSlots.forEach((slot) => {
        slot.addEventListener('click', () => {
            if (slot.disabled) return;

            timeSlots.forEach((btn) => btn.classList.remove('time-slot--active'));
            slot.classList.add('time-slot--active');

            const chosenTime = slot.dataset.time;
            timeHiddenInput.value = chosenTime;
            summaryTime.textContent = chosenTime;
        });
    });

    // 4. Лёгкая маска ввода для телефона (+7 ...)
    phoneInput.addEventListener('input', () => {
        let digits = phoneInput.value.replace(/\D/g, '');
        if (digits.startsWith('8')) digits = '7' + digits.slice(1);
        if (digits.length > 0 && !digits.startsWith('7')) digits = '7' + digits;
        digits = digits.slice(0, 11);

        let formatted = '';
        if (digits.length > 0) formatted = '+7';
        if (digits.length > 1) formatted += ` (${digits.slice(1, 4)}`;
        if (digits.length >= 4) formatted += ')';
        if (digits.length > 4) formatted += ` ${digits.slice(4, 7)}`;
        if (digits.length > 7) formatted += `-${digits.slice(7, 9)}`;
        if (digits.length > 9) formatted += `-${digits.slice(9, 11)}`;

        phoneInput.value = formatted;
    });

    // 5. Валидация и отправка формы
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        let isValid = true;

        // Проверка имени
        if (nameInput.value.trim().length < 2) {
            errorName.textContent = 'Пожалуйста, введите ваше имя';
            nameInput.classList.add('form-input--error');
            isValid = false;
        } else {
            errorName.textContent = '';
            nameInput.classList.remove('form-input--error');
        }

        // Проверка телефона (должно быть 11 цифр)
        const phoneDigits = phoneInput.value.replace(/\D/g, '');
        if (phoneDigits.length < 11) {
            errorPhone.textContent = 'Введите корректный номер телефона';
            phoneInput.classList.add('form-input--error');
            isValid = false;
        } else {
            errorPhone.textContent = '';
            phoneInput.classList.remove('form-input--error');
        }

        if (!isValid) return;

        // Показываем подтверждение записи
        const patientName = nameInput.value.trim();
        const chosenDoctor = summaryDoctor.textContent;
        const chosenDate = summaryDate.textContent;
        const chosenTime = summaryTime.textContent;

        successText.textContent = `${patientName}, вы записаны к специалисту: ${chosenDoctor}. Ждём вас ${chosenDate} в ${chosenTime} по адресу: г. Москва, ул. Сретенка, д. 24/2.`;

        bookingLayout.hidden = true;
        successBlock.hidden = false;
        successBlock.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
});

