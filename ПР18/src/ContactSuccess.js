
import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const ContactSuccess = () => {
    const location = useLocation();
    const name = location.state?.name || 'Гость';

    return (
        <div>
            <h2>Сообщение успешно отправлено!</h2>
            <p>Спасибо за обращение, {name}!</p>
            <Link to="/">Вернуться на главную</Link>
        </div>
    );
};

export default ContactSuccess;
