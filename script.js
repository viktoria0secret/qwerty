// script.js

// Объект состояния формы
const formState = {
    values: {
        name: '',
        email: '',
        password: '',
        agree: false
    },
    errors: {
        name: '',
        email: '',
        password: '',
        agree: ''
    },
    isValid: false
};
// Объект с правилами валидации
const validationRules = {
    name: (value) => {
        if (!value.trim()) {
            return 'Имя обязательно для заполнения';
        }
        if (value.trim().length < 2) {
            return 'Имя должно содержать минимум 2 символа';
        }
        if (!/^[a-zA-Zа-яА-ЯёЁ\s]+$/.test(value.trim())) {
            return 'Имя может содержать только буквы и пробелы';
        }
        return '';
    },
    
    email: (value) => {
        if (!value.trim()) {
            return 'Email обязателен для заполнения';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value.trim())) {
            return 'Введите корректный email адрес';
        }
        return '';
    },
    
    password: (value) => {
        if (!value) {
            return 'Пароль обязателен для заполнения';
        }
        if (value.length < 6) {
            return 'Пароль должен содержать минимум 6 символов';
        }
        return '';
    },
    
    agree: (value) => {
        if (!value) {
            return 'Необходимо принять условия использования';
        }
        return '';
    }
};
// Функция для валидации конкретного поля
function validateField(fieldName, value) {
    // Обновляем значение в состоянии
    if (fieldName === 'agree') {
        formState.values[fieldName] = value;
    } else {
        formState.values[fieldName] = value.trim();
    }
    
    // Валидируем поле
    const error = validationRules[fieldName](value);
    formState.errors[fieldName] = error;
    
    // Обновляем UI
    updateFieldError(fieldName, error);
    updateFormValidity();
}

// Функция обновления ошибки поля в UI
function updateFieldError(fieldName, error) {
    const input = document.getElementById(fieldName);
    const errorElement = document.querySelector(`[data-error-for="${fieldName}"]`);
    
    if (error) {
        // Показываем ошибку
        input.classList.add('error');
        errorElement.textContent = error;
    } else {
        // Скрываем ошибку
        input.classList.remove('error');
        errorElement.textContent = '';
    }
}

// Функция проверки валидности всей формы
function updateFormValidity() {
    // Проверяем, есть ли ошибки
    const hasErrors = Object.values(formState.errors).some(error => error !== '');
    
    // Проверяем, все ли поля заполнены
    const isAllFieldsValid = !hasErrors;
    
    // Обновляем состояние
    formState.isValid = isAllFieldsValid;
    
    // Обновляем кнопку
    const submitBtn = document.getElementById('submitBtn');
    if (formState.isValid) {
        submitBtn.classList.add('active');
        submitBtn.disabled = false;
    } else {
        submitBtn.classList.remove('active');
        submitBtn.disabled = true;
    }
}
// Функция инициализации обработчиков событий
function initializeEventListeners() {
    // Получаем все элементы формы
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const agreeCheckbox = document.getElementById('agree');
    const form = document.getElementById('registrationForm');
    
    // Живая валидация для текстовых полей
    nameInput.addEventListener('input', (e) => {
        validateField('name', e.target.value);
    });
    
    emailInput.addEventListener('input', (e) => {
        validateField('email', e.target.value);
    });
    
    passwordInput.addEventListener('input', (e) => {
        validateField('password', e.target.value);
    });
    
    // Валидация для чекбокса
    agreeCheckbox.addEventListener('change', (e) => {
        validateField('agree', e.target.checked);
    });
    
    // Обработка отправки формы
    form.addEventListener('submit', handleFormSubmit);
    
    // Валидация при загрузке страницы (для уже заполненных полей)
    validateField('name', nameInput.value);
    validateField('email', emailInput.value);
    validateField('password', passwordInput.value);
    validateField('agree', agreeCheckbox.checked);
}
// Функция обработки отправки формы
function handleFormSubmit(e) {
    e.preventDefault(); // Предотвращаем стандартную отправку
    
    // Проверяем валидность формы
    if (!formState.isValid) {
        showFormMessage('Пожалуйста, исправьте ошибки в форме', 'error');
        return;
    }
    
    // Имитация отправки данных на сервер
    showFormMessage('Регистрация успешно завершена!', 'success');
    
    // В реальном приложении здесь был бы AJAX-запрос
    console.log('Данные для отправки:', formState.values);
    
    // Сброс формы через 2 секунды
    setTimeout(() => {
        resetForm();
        showFormMessage('', 'success'); // Скрываем сообщение
    }, 2000);
}

// Функция показа сообщения формы
function showFormMessage(message, type = 'success') {
    const messageElement = document.getElementById('formMessage');
    
    if (message) {
        messageElement.textContent = message;
        messageElement.className = `form-message ${type}`;
        messageElement.style.display = 'block';
    } else {
        messageElement.style.display = 'none';
    }
}

// Функция сброса формы
function resetForm() {
    const form = document.getElementById('registrationForm');
    form.reset();
    
    // Сбрасываем состояние
    Object.keys(formState.values).forEach(key => {
        if (key === 'agree') {
            formState.values[key] = false;
        } else {
            formState.values[key] = '';
        }
        formState.errors[key] = '';
    });
    
    // Обновляем UI
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    document.querySelectorAll('input').forEach(input => {
        input.classList.remove('error');
    });
    
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.classList.remove('active');
    submitBtn.disabled = true;
    
    formState.isValid = false;
}
// Основная функция инициализации
function init() {
    console.log('Форма регистрации инициализирована');
    initializeEventListeners();
    
    // Опционально: добавляем валидацию при потере фокуса
    document.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]').forEach(input => {
        input.addEventListener('blur', (e) => {
            const fieldName = e.target.id;
            validateField(fieldName, e.target.value);
        });
    });
}

// Запускаем при полной загрузке DOM
document.addEventListener('DOMContentLoaded', init);
password: (value) => {
    if (!value) {
        return 'Пароль обязателен для заполнения';
    }
    if (value.length < 6) {
        return 'Пароль должен содержать минимум 6 символов';
    }
    if (!/\d/.test(value)) {
        return 'Пароль должен содержать хотя бы одну цифру';
    }
    if (!/[A-Z]/.test(value)) {
        return 'Пароль должен содержать хотя бы одну заглавную букву';
    }
    return '';
}