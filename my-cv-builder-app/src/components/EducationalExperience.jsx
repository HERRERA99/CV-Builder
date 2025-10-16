import '../assets/EducationalExperience.css'
import { useState } from 'react';

// Estado inicial
const initialEducationState = {
    school: '',
    degree: '',
    startDate: '',
    endDate: '',
    location: ''
};

// =======================================================
// EducationEntryDisplay (Estilos eliminados)
// =======================================================
const EducationEntryDisplay = ({ entry, index, onEdit, onDelete }) => (
    <div
        key={index}
        className="education-entry"
    >
        {/* Al hacer clic en el párrafo, se llama a onEdit */}
        <p className="education-entry-summary" onClick={() => onEdit(index)}>
            <strong>{entry.degree}</strong> ({entry.school})
        </p>
        <div className="education-entry-actions">
            <button type="button" onClick={() => onDelete(index)} className="delete-button">
                Borrar
            </button>
        </div>
    </div>
);

// =======================================================
// COMPONENTE EducationForm (Estilos eliminados)
// =======================================================
const EducationForm = ({
                           currentEducation,
                           handleInputChange,
                           handleCancelClick,
                           handleSaveClick,
                           isEditing
                       }) => (
    <form className="education-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
            <label htmlFor="school">School</label>
            <input
                type="text"
                id="school"
                name="school"
                value={currentEducation.school}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="degree">Degree</label>
            <input
                type="text"
                id="degree"
                name="degree"
                value={currentEducation.degree}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="startDate">Start Date</label>
            <input
                type="month"
                id="startDate"
                name="startDate"
                value={currentEducation.startDate}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="endDate">End Date</label>
            <input
                type="month"
                id="endDate"
                name="endDate"
                value={currentEducation.endDate}
                onChange={handleInputChange}
            />
        </div>
        <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
                type="text"
                id="location"
                name="location"
                value={currentEducation.location}
                onChange={handleInputChange}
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
// COMPONENTE ExpandedContent (Sin cambios)
// =======================================================
const ExpandedContent = ({
                             isAdding,
                             isEditingIndex,
                             educationEntries,
                             currentEducation,
                             handleInputChange,
                             handleCancelClick,
                             handleSaveClick,
                             handleAddClick,
                             handleEditClick,
                             handleDeleteClick
                         }) => {
    if (isAdding || isEditingIndex !== null) {
        return (
            <EducationForm
                currentEducation={currentEducation}
                handleInputChange={handleInputChange}
                handleCancelClick={handleCancelClick}
                handleSaveClick={handleSaveClick}
                isEditing={isEditingIndex !== null}
            />
        );
    }

    return (
        <>
            {educationEntries.map((entry, index) => (
                <EducationEntryDisplay
                    key={index}
                    index={index}
                    entry={entry}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                />
            ))}
            <button type="button" onClick={handleAddClick} className="add-button">
                Añadir
            </button>
        </>
    );
};

// =======================================================
// COMPONENTE PRINCIPAL EducationalExperience (Estilos eliminados)
// =======================================================
export function EducationalExperience({ onEducationChange }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [educationEntries, setEducationEntries] = useState([]);
    const [isAdding, setIsAdding] = useState(false);
    const [isEditingIndex, setIsEditingIndex] = useState(null);
    const [currentEducation, setCurrentEducation] = useState(initialEducationState);

    // Funciones de manejo
    const toggleExpansion = () => {
        setIsExpanded(!isExpanded);
        setIsAdding(false);
        setIsEditingIndex(null);
        setCurrentEducation(initialEducationState);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCurrentEducation((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddClick = () => {
        setIsAdding(true);
        setIsEditingIndex(null);
        setCurrentEducation(initialEducationState);
    };

    const handleCancelClick = () => {
        setIsAdding(false);
        setIsEditingIndex(null);
        setCurrentEducation(initialEducationState);
    };

    const handleEditClick = (index) => {
        setIsEditingIndex(index);
        setIsAdding(false);
        setCurrentEducation(educationEntries[index]);
    };

    const handleSaveClick = () => {
        let newEntries;
        if (isEditingIndex !== null) {
            newEntries = educationEntries.map((entry, index) =>
                index === isEditingIndex ? currentEducation : entry
            );
            setIsEditingIndex(null);
        } else {
            newEntries = [...educationEntries, currentEducation];
        }

        setEducationEntries(newEntries);
        if (onEducationChange) {
            onEducationChange(newEntries);
        }

        setIsAdding(false);
        setCurrentEducation(initialEducationState);
    };

    const handleDeleteClick = (indexToDelete) => {
        const newEntries = educationEntries.filter((_, index) => index !== indexToDelete);

        setEducationEntries(newEntries);
        if (onEducationChange) {
            onEducationChange(newEntries);
        }

        if (isEditingIndex === indexToDelete) {
            setIsEditingIndex(null);
            setCurrentEducation(initialEducationState);
        }
    };


    return (
        <div className="Education">
            <div
                className="header education-header-toggle"
                onClick={toggleExpansion}
            >
                <h2>Education</h2>
                <span>{isExpanded ? '▼' : '▶'}</span>
            </div>

            {isExpanded && (
                <div className="content education-content">
                    <ExpandedContent
                        isAdding={isAdding}
                        isEditingIndex={isEditingIndex}
                        educationEntries={educationEntries}
                        currentEducation={currentEducation}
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