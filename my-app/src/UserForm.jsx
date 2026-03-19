import { useState } from 'react';

function UserForm() {
    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        groupCode: '',
        email: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div style={{ maxWidth: '400px', margin: '20px auto', fontFamily: 'Arial' }}>
            <h2>Форма користувача</h2>

            <input name="name" placeholder="Ім'я" onChange={handleChange} style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '5px' }} />
            <input name="surname" placeholder="Прізвище" onChange={handleChange} style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '5px' }} />
            <input name="groupCode" placeholder="Код групи" onChange={handleChange} style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '5px' }} />
            <input name="email" placeholder="Email" onChange={handleChange} style={{ display: 'block', marginBottom: '10px', width: '100%', padding: '5px' }} />

            <h3>Введені дані:</h3>
            <ul>
                <li>Ім'я: {formData.name}</li>
                <li>Прізвище: {formData.surname}</li>
                <li>Код групи: {formData.groupCode}</li>
                <li>Email: {formData.email}</li>
            </ul>
        </div>
    );
}

export default UserForm;    