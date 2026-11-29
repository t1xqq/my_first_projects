
import React, { useRef } from 'react';

function ContactFormUncontrolled() {
    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            message: messageRef.current.value
        };

        console.log(formData);
        alert('Сообщение успешно отправлено!');

        nameRef.current.value = '';
        emailRef.current.value = '';
        messageRef.current.value = '';
    };

    return (
        <div>
            <h2>Форма обратной связи</h2>

            <form onSubmit={handleSubmit}>
                <label>Имя:</label>
                <input
                    type="text"
                    ref={nameRef}
                    required
                />

                <br /><br />

                <label>Email:</label>
                <input
                    type="email"
                    ref={emailRef}
                    required
                />

                <br /><br />

                <label>Сообщение:</label>
                <textarea
                    ref={messageRef}
                    required
                />

                <br /><br />

                <button type="submit">
                    Отправить сообщение
                </button>
            </form>
        </div>
    );
}

export default ContactFormUncontrolled;
