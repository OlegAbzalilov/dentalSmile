document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('doctor-modal');
    const openButtons = document.querySelectorAll('.js-open-modal');

    if (!modal || !openButtons.length) return;

    const doctorsData = {
        sokolov: {
            name: 'Артём Соколов',
            role: 'Главный врач, стоматолог-хирург, имплантолог',
            exp: 'Стаж 14 лет',
            img: 'assets/images/doctor-1.jpg',
            edu: 'Первый МГМУ им. И.М. Сеченова (2012), ординатура по челюстно-лицевой хирургии. Стажировки по имплантологии в Цюрихе (Швейцария) и Сеуле.',
            skills: [
                'Одномоментная имплантация с немедленной нагрузкой',
                'Работа с системами Straumann и Osstem',
                'Синус-лифтинг и костная пластика любой сложности',
                'Атравматичное удаление ретинированных зубов мудрости'
            ]
        },
        morozova: {
            name: 'Елена Морозова',
            role: 'Стоматолог-терапевт, эндодонтист',
            exp: 'Стаж 9 лет',
            img: 'assets/images/doctor-2.jpg',
            edu: 'МГМСУ им. А.И. Евдокимова (2017), сертификационный курс по работе с операционным микроскопом Carl Zeiss.',
            skills: [
                'Лечение глубокого кариеса с 25-кратным увеличением',
                'Перелечивание сложных и искривлённых корневых каналов',
                'Извлечение сломанных инструментов из каналов',
                'Эстетическая художественная реставрация передних зубов'
            ]
        },
        volkov: {
            name: 'Дмитрий Волков',
            role: 'Стоматолог-ортопед, эстетист',
            exp: 'Стаж 11 лет',
            img: 'assets/images/doctor-3.jpg',
            edu: 'РНИМУ им. Н.И. Пирогова (2015), углублённый курс по цифровому дизайну улыбки (DSD) и керамическим реставрациям в Милане.',
            skills: [
                'Установка ультратонких керамических виниров E-max',
                'Протезирование на имплантах по 3D-скану без слепков',
                'Безметалловые коронки из диоксида циркония',
                'Тотальная реабилитация при стираемости зубов'
            ]
        },
        lebedeva: {
            name: 'Анна Лебедева',
            role: 'Врач-ортодонт, специалист по гигиене',
            exp: 'Стаж 7 лет',
            img: 'assets/images/doctor-4.jpg',
            edu: 'РУДН, медицинский институт (2019), сертифицированный специалист по элайнерам Invisalign и брекет-системам Damon.',
            skills: [
                'Исправление прикуса на прозрачных элайнерах',
                'Установка металлических и керамических брекетов',
                'Бережная профгигиена по швейцарскому протоколу GBT',
                'Клиническое фотоотбеливание эмали Zoom&nbsp;4'
            ]
        }
    };

    const modalImg = document.getElementById('modal-doctor-img');
    const modalExp = document.getElementById('modal-doctor-exp');
    const modalName = document.getElementById('modal-doctor-name');
    const modalRole = document.getElementById('modal-doctor-role');
    const modalEdu = document.getElementById('modal-doctor-edu');
    const modalSkills = document.getElementById('modal-doctor-skills');
    const modalBookBtn = document.getElementById('modal-doctor-book');

    const openModal = (doctorKey) => {
        const data = doctorsData[doctorKey];
        if (!data) return;

        modalImg.src = data.img;
        modalImg.alt = data.name;
        modalExp.textContent = data.exp;
        modalName.textContent = data.name;
        modalRole.textContent = data.role;
        modalEdu.textContent = data.edu;
        modalBookBtn.href = `booking.html?doctor=${doctorKey}`;

        modalSkills.innerHTML = data.skills
            .map((skill) => `<li class="checklist__item">${skill}</li>`)
            .join('');

        modal.hidden = false;
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.hidden = true;
        document.body.style.overflow = '';
    };

    openButtons.forEach((btn) => {
        btn.addEventListener('click', () => openModal(btn.dataset.doctor));
    });

    modal.querySelectorAll('.js-close-modal').forEach((el) => {
        el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
});
