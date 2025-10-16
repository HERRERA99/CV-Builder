import './App.css'
import {GeneralInfo} from "./components/GeneralInfo.jsx";
import {useState} from "react";
import {EducationalExperience} from "./components/EducationalExperience.jsx";
import {LaboralExperience} from "./components/LaboralExperience.jsx";
import {CV} from "./components/CV.jsx";

function App() {
    const [generalInfo, setGeneralInfo] = useState({
        name: '',
        email: '',
        phone: '',
        location: ''
    });

    const [educationEntries, setEducationEntries] = useState([]);

    const [laboralEntries, setLaboralEntries] = useState([]);


    return (
        <div className="app-container">

            {/* ==================================== */}
            {/* PANEL IZQUIERDO: FORMULARIOS (EDITOR)*/}
            {/* ==================================== */}
            <div className="editor-panel">
                <h1>CV Builder</h1>
                <GeneralInfo onGeneralInfoChange={setGeneralInfo} />

                {/* ✅ Pasar la función de actualización de estado al componente */}
                <EducationalExperience onEducationChange={setEducationEntries} />

                {/* ✅ Pasar la función de actualización de estado al componente */}
                <LaboralExperience onLaboralChange={setLaboralEntries} />
            </div>

            {/* ==================================== */}
            {/* PANEL DERECHO: VISTA PREVIA (CV)     */}
            {/* ==================================== */}
            <div className="cv-panel">
                <h2>Live Preview CV</h2>
                <CV
                    generalInfo={generalInfo}
                    educationEntries={educationEntries}
                    laboralEntries={laboralEntries}
                />
            </div>
        </div>
    )
}

export default App;