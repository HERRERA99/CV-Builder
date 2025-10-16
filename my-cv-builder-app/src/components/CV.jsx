import '../assets/CV.css'
import { Phone, Mail, MapPin } from 'lucide-react';

export function CV({ generalInfo, educationEntries, laboralEntries }) {
    return (
        // CORREGIDO: Usamos la clase 'cv-document' (definida en App.css) como contenedor principal
        <div className="cv-document">
            {/* La clase CV-preview ahora envuelve el contenido, aplicando los estilos internos */}
            <div className="CV-preview">

                {/* Cabecera / Información General */}
                <div className="cv-header">
                    <h1 className="cv-name">{generalInfo.name || 'Full name'}</h1>
                    <div className="cv-contact-info">
                        <span className="cv-phone">
                            <Phone size={12} className="inline-icon" /> {generalInfo.phone  || 'Phone Number'}
                        </span>
                        <span className="cv-email">
                            <Mail size={12} className="inline-icon" /> {generalInfo.email  || 'Email Address'}
                        </span>
                        <span className="cv-location">
                            <MapPin size={12} className="inline-icon" /> {generalInfo.location  || 'City, Country'}
                        </span>
                    </div>
                </div>

                {/* Sección de Experiencia Laboral */}
                {laboralEntries.length > 0 && (
                    <div className="cv-section cv-laboral-section">
                        <h3 className="cv-section-title">Laboral Experience</h3>
                        {laboralEntries.map((entry, index) => (
                            <div key={index} className="cv-laboral-entry">
                                {/* Primera línea: Título y Fechas */}
                                <div className="cv-entry-main-row">
                                    <span className="cv-entry-position">{entry.position}</span>
                                    <span className="cv-entry-dates">
                                        {entry.startDate} - {entry.endDate}
                                    </span>
                                </div>
                                {/* Segunda línea: Compañía y Ubicación */}
                                <div className="cv-entry-sub-row">
                                    <span className="cv-entry-company">{entry.company}</span>
                                    <span className="cv-entry-location">{entry.location}</span>
                                </div>
                                {/* Descripción */}
                                {entry.description && <p className="cv-entry-description">{entry.description}</p>}
                            </div>
                        ))}
                    </div>
                )}

                {/* Sección de Educación */}
                {educationEntries.length > 0 && (
                    <div className="cv-section cv-education-section">
                        <h3 className="cv-section-title">Education</h3>
                        {educationEntries.map((entry, index) => (
                            <div key={index} className="cv-education-entry">
                                {/* Primera línea: Grado y Fechas */}
                                <div className="cv-entry-main-row">
                                    <span className="cv-entry-degree">{entry.degree}</span>
                                    <span className="cv-entry-dates">
                                        {entry.startDate} - {entry.endDate}
                                    </span>
                                </div>
                                {/* Segunda línea: Escuela y Ubicación */}
                                <div className="cv-entry-sub-row">
                                    <span className="cv-entry-school">{entry.school}</span>
                                    <span className="cv-entry-location">{entry.location}</span>
                                </div>
                                {/* Nota: El componente EducationalExperience no tenía campo de descripción, por lo que no se incluye aquí. */}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
