import '../assets/CV.css'
import { Phone, Mail, MapPin } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from "jspdf";

export function CV({ generalInfo, educationEntries, laboralEntries }) {

    const formatEndDate = (endDate) => {
        // Si la cadena de endDate está vacía o es nula, retorna 'Present'
        // De lo contrario, retorna la fecha tal cual (la fecha ya es 'YYYY-MM' por el input 'month')
        return endDate.trim() ? endDate : 'Present';
    };

    // 2. Función de manejo de descarga
    const handleDownload = () => {
        // Obtenemos el elemento que representa el documento A4 (cv-document)
        const input = document.querySelector('.cv-document');

        // Ocultar el botón temporalmente para que no aparezca en el PDF
        const downloadButton = document.querySelector('.download-button');
        if (downloadButton) {
            downloadButton.style.display = 'none';
        }

        // 3. Convertir el HTML a Canvas
        html2canvas(input, { scale: 2 }).then((canvas) => {
            const imgData = canvas.toDataURL('image/jpeg');

            // Dimensiones para el formato A4 (en milímetros: 210mm x 297mm)
            const pdf = new jsPDF('p', 'mm', 'a4');
            const imgWidth = 210;
            const pageHeight = 297;
            const imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;
            let position = 0; // Posición vertical inicial

            // 4. Añadir la imagen al PDF (manejo de múltiples páginas)
            pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            // Lógica para añadir páginas si el CV es más largo que un A4
            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            // 5. Descargar el archivo
            const name = generalInfo.name.replace(/\s+/g, '_') || 'CV';
            pdf.save(`${name}_Curriculum.pdf`);

            // Mostrar el botón de nuevo
            if (downloadButton) {
                downloadButton.style.display = 'block';
            }
        });
    };

    return (
        // CORREGIDO: Usamos la clase 'cv-document' (definida en App.css) como contenedor principal
        <>
            {/* Botón de Descarga */}
            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                <button
                    onClick={handleDownload}
                    className="download-button"
                    style={{
                        padding: '10px 20px',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px'
                    }}
                >
                    ⬇️ Descargar CV (PDF)
                </button>
            </div>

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
                                            {entry.startDate} - {formatEndDate(entry.endDate)}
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
                                            {entry.startDate} - {formatEndDate(entry.endDate)}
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
        </>
    );
}
