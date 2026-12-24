document.addEventListener('DOMContentLoaded', function () {

    // Появление карточек при прокрутке

    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add('visible');
        });

    }


    // Обработка формы заявки

    const form = document.getElementById('contact-form');

    if (form) {

        form.addEventListener('submit', function (event) {

            event.preventDefault();

            const name = document.getElementById('name').value.trim();
            const contact = document.getElementById('contact-info').value.trim();
            const type = document.getElementById('project-type').value;
            const description = document.getElementById('description').value.trim();

            if (!name || !contact || !type || !description) {
                alert('Заполни все поля формы.');
                return;
            }

            const message =
                'НОВАЯ ЗАЯВКА — NOCTIS STUDIO\n\n' +
                'Имя: ' + name + '\n' +
                'Контакт: ' + contact + '\n' +
                'Тип проекта: ' + type + '\n\n' +
                'Описание:\n' + description;

            const telegramUrl =
                'https://t.me/FROSSTYKS?text=' +
                encodeURIComponent(message);

            window.open(telegramUrl, '_blank');

        });

    }


    // Плавное перемещение по якорям

    const anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(function (anchor) {

        anchor.addEventListener('click', function (event) {

            const targetId = anchor.getAttribute('href');

            if (!targetId || targetId === '#') {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }

        });

    });

});