
import React, { useState } from 'react';

function UserRegistrationForm() {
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

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Регистрация успешно отправлена!');
        console.log(formData);
    };

    return (
        <div>
            <h2>Регистрация пользователя</h2>

            <form onSubmit={handleSubmit}>
                <label>Имя:</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <br /><br />

                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <br /><br />

                <label>Пароль:</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <br /><br />

                <label>Подтверждение пароля:</label>
                <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />

                <br /><br />

                <label>Пол:</label>
                <input
                    type="radio"
                    name="gender"
                    value="Мужской"
                    checked={formData.gender === 'Мужской'}
                    onChange={handleChange}
                /> Мужской

                <input
                    type="radio"
                    name="gender"
                    value="Женский"
                    checked={formData.gender === 'Женский'}
                    onChange={handleChange}
                /> Женский

                <br /><br />

                <label>
                    <input
                        type="checkbox"
                        name="newsletter"
                        checked={formData.newsletter}
                        onChange={handleChange}
                    />
                    Подписка на рассылку
                </label>

                <br /><br />

                <label>Возраст:</label>
                <select
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                >
                    <option value="">Выберите возраст</option>
                    <option value="18-25">18-25</option>
                    <option value="26-35">26-35</option>
                    <option value="36-50">36-50</option>
                    <option value="50+">50+</option>
                </select>

                <br /><br />

                <label>О себе:</label>
                <textarea
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">Зарегистрироваться</button>
            </form>
        </div>
    );
}

export default UserRegistrationForm;
