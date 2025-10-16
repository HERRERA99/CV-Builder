import '../assets/LaboralExperience.css'
import { useState } from 'react';

// =======================================================
// ESTADO INICIAL PARA EXPERIENCIA LABORAL
// =======================================================
const initialLaboralState = {
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    location: '',
    description: ''
};

// =======================================================
// 1. LaboralEntryDisplay (Estilos eliminados)
// =======================================================
const LaboralEntryDisplay = ({ entry, index, onEdit, onDelete }) => (
    <div
        key={index}
        className="laboral-entry"
    >
        {/* Al hacer clic en el párrafo, se llama a onEdit (para editar) */}
        <p onClick={() => onEdit(index)} className="laboral-entry-summary">
            <strong>{entry.position}</strong> en {entry.company}
        </p>
        <div className="laboral-entry-actions">
            <button type="button" onClick={() => onDelete(index)} className="delete-button">
                Borrar
            </button>
        </div>
    </div>
);

// =======================================================
// 2. LaboralForm (Estilos eliminados)
// =======================================================
const LaboralForm = ({
                         currentLaboral,
                         handleInputChange,
                         handleCancelClick,
                         handleSaveClick,
                         isEditing
                     }) => (
    <form className="laboral-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
            <label htmlFor="company">Company Name</label>
            <input
                type="text"
                id="company"
                name="company"
                value={currentLaboral.company}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="position">Position Title</label>
            <input
                type="text"
                id="position"
                name="position"
                value={currentLaboral.position}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
                type="month"
                id="startDate"
                name="startDate"
                value={currentLaboral.startDate}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input
                type="month"
                id="endDate"
                name="endDate"
                value={currentLaboral.endDate}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
                type="text"
                id="location"
                name="location"
                value={currentLaboral.location}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
                id="description"
                name="description"
                value={currentLaboral.description}
                onChange={handleInputChange}
                rows="4"
                className="description-textarea"
            />
        </div>
        <div className="form-actions">
            <button
                type="button"
                onClick={handleCancelClick}
                className="cancel-button"
            >
                Cancel
            </button>
            <button type="button" onClick={handleSaveClick} className="save-button">
                {isEditing ? 'Update' : 'Save'}
            </button>
        </div>
    </form>
);


// =======================================================
// 3. ExpandedContent (Sin cambios)
// =======================================================
const ExpandedContent = ({
                             isAdding,
                             isEditingIndex,
                             laboralEntries,
                             currentLaboral,
                             handleInputChange,
                             handleCancelClick,
                             handleSaveClick,
                             handleAddClick,
                             handleEditClick,
                             handleDeleteClick
                         }) => {
    // Si está añadiendo o editando, muestra el formulario
    if (isAdding || isEditingIndex !== null) {
        return (
            <LaboralForm
                currentLaboral={currentLaboral}
                handleInputChange={handleInputChange}
                handleCancelClick={handleCancelClick}
                handleSaveClick={handleSaveClick}
                isEditing={isEditingIndex !== null}
            />
        );
    }

    // Muestra la lista de entradas y el botón de añadir
    return (
        <>
            {laboralEntries.map((entry, index) => (
                <LaboralEntryDisplay
                    key={index}
                    index={index}
                    entry={entry}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                />
            ))}
            <button type="button" onClick={handleAddClick} className="add-button">
                Add
            </button>
        </>
    );
};

// =======================================================
// 4. COMPONENTE PRINCIPAL LaboralInfo (Estilos eliminados)
// =======================================================
export function LaboralExperience({ onLaboralChange }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [laboralEntries, setLaboralEntries] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [isEditingIndex, setIsEditingIndex] = useState(null);
    const [currentLaboral, setCurrentLaboral] = useState(initialLaboralState);

    // Funciones de manejo
    const toggleExpansion = () => {
        setIsExpanded(!isExpanded);
        // Resetea el estado al contraerse
        setIsAdding(false);
        setIsEditingIndex(null);
        setCurrentLaboral(initialLaboralState);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentLaboral((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddClick = () => {
        setIsAdding(true);
        setIsEditingIndex(null);
        setCurrentLaboral(initialLaboralState);
    };

    const handleCancelClick = () => {
        setIsAdding(false);
        setIsEditingIndex(null);
        setCurrentLaboral(initialLaboralState);
    };

    const handleEditClick = (index) => {
        setIsEditingIndex(index);
        setIsAdding(false);
        setCurrentLaboral(laboralEntries[index]);
    };

    const handleSaveClick = () => {
        let newEntries;
        if (isEditingIndex !== null) {
            // Lógica para ACTUALIZAR
            newEntries = laboralEntries.map((entry, index) =>
                index === isEditingIndex ? currentLaboral : entry
            );
            setIsEditingIndex(null);
        } else {
            // Lógica para GUARDAR nuevo
            newEntries = [...laboralEntries, currentLaboral];
        }

        setLaboralEntries(newEntries);
        if (onLaboralChange) {
            onLaboralChange(newEntries);
        }

        setIsAdding(false);
        setCurrentLaboral(initialLaboralState);
    };

    const handleDeleteClick = (indexToDelete) => {
        const newEntries = laboralEntries.filter((_, index) => index !== indexToDelete);

        setLaboralEntries(newEntries);
        if (onLaboralChange) {
            onLaboralChange(newEntries);
        }

        if (isEditingIndex === indexToDelete) {
            setIsEditingIndex(null);
            setCurrentLaboral(initialLaboralState);
        }
    };


    return (
        <div className="Laboral">
            <div
                className="header laboral-header-toggle"
                onClick={toggleExpansion}
            >
                <h2>Laboral Experience</h2>
                <span>{isExpanded ? '▼' : '▶'}</span>
            </div>

            {isExpanded && (
                <div className="content laboral-content">
                    <ExpandedContent
                        isAdding={isAdding}
                        isEditingIndex={isEditingIndex}
                        laboralEntries={laboralEntries}
                        currentLaboral={currentLaboral}
                        handleInputChange={handleInputChange}
                        handleCancelClick={handleCancelClick}
                        handleSaveClick={handleSaveClick}
                        handleAddClick={handleAddClick}
                        handleEditClick={handleEditClick}
                        handleDeleteClick={handleDeleteClick}
                    />
                </div>
            )}
        </div>
    );
}