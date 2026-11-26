import { useState } from "react";

const EditTeaForm = ({ itemName, modifyTea }) => {
    const [ modifiedTea, setModifiedTea] = useState(itemName);

    const handleFormSubmit = event => {
        event.preventDefault(); //do not do for ANYTHING other than form submission, but ALWAYS do for form submit
        modifyTea(modifiedTea);
    }

    return (
        <form onSubmit={handleFormSubmit}>
        <input
        value={modifiedTea}
        onChange={ event => setModifiedTea(event.target.value) } 
        />
        </form>
    );
}

export default EditTeaForm;