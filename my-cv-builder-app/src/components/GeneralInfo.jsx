import '../assets/GeneralInfo.css'
import { useState } from 'react';

export function GeneralInfo({ onGeneralInfoChange }) {
    const [generalInfo, setGeneralInfo] = useState({
        name: '',
        email: '',
        phone: '',
        location: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Actualiza el estado local del componente
        const updatedInfo = {
            ...generalInfo,
            [name]: value
        };
        setGeneralInfo(updatedInfo);

        // Llama a la prop para enviar los datos al componente padre
        if (onGeneralInfoChange) {
            onGeneralInfoChange(updatedInfo);
        }
    };

    return (
        <div className="GeneralInfo">
            <form>
                <h2>Personal Details</h2>
                <div className="form-group">
                    <label htmlFor="name">Full name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={generalInfo.name}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={generalInfo.email}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="phone">Phone number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={generalInfo.phone}
                        onChange={handleInputChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="location">Address</label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        value={generalInfo.location}
                        onChange={handleInputChange}
                    />
                </div>
            </form>
        </div>
    );
}