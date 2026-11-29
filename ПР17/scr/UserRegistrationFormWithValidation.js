
import React, { useState } from 'react';

function UserRegistrationFormWithValidation() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        gender: '',
        newsletter: false,
        age: '',
        about: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Введите имя';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Введите Email';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Некорректный Email';
        }

        if (formData.password.length < 8) {
            newErrors.password = 'Пароль должен содержать минимум 8 символов';
        }

        if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword = 'Пароли не совпадают';
        }

        if (!formData.gender) {
            newErrors.gender = 'Выберите пол';
        }

        if (!formData.age) {
            newErrors.age = 'Выберите возраст';
        }

        if (!formData.about.trim()) {
            newErrors.about = 'Заполните поле О себе';
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            alert('Форма успешно отправлена!');
            console.log(formData);
        }
    };

    return (
        <div>
            <h2>Регистрация с валидацией</h2>

            <form onSubmit={handleSubmit}>
                <label>Имя:</label>
                <input name="name" value={formData.name}
                    onChange={handleChange} />
                <p>{errors.name}</p>

                <br />

                <label>Email:</label>
                <input type="email" name="email"
                    value={formData.email} onChange={handleChange} />
                <p>{errors.email}</p>

                <br />

                <label>Пароль:</label>
                <input type="password" name="password"
                    value={formData.password} onChange={handleChange} />
                <p>{errors.password}</p>

                <br />

                <label>Подтверждение пароля:</label>
                <input type="password" name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange} />
                <p>{errors.confirmPassword}</p>

                <br />

                <label>Пол:</label>
                <input type="radio" name="gender" value="Мужской"
                    checked={formData.gender === 'Мужской'}
                    onChange={handleChange} /> Мужской

                <input type="radio" name="gender" value="Женский"
                    checked={formData.gender === 'Женский'}
                    onChange={handleChange} /> Женский
                <p>{errors.gender}</p>

                <br />

                <label>
                    <input type="checkbox" name="newsletter"
                        checked={formData.newsletter}
                        onChange={handleChange} />
                    Подписка на рассылку
                </label>

                <br /><br />

                <label>Возраст:</label>
                <select name="age" value={formData.age}
                    onChange={handleChange}>
                    <option value="">Выберите возраст</option>
                    <option value="18-25">18-25</option>
                    <option value="26-35">26-35</option>
                    <option value="36-50">36-50</option>
                    <option value="50+">50+</option>
                </select>
                <p>{errors.age}</p>

                <br />

                <label>О себе:</label>
                <textarea name="about" value={formData.about}
                    onChange={handleChange} />
                <p>{errors.about}</p>

                <br />

                <button type="submit">Зарегистрироваться</button>
            </form>
        </div>
    );
}

export default UserRegistrationFormWithValidation;
