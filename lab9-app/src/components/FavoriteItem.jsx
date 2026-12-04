import { useState } from 'react';
import styled from 'styled-components';
import EditTeaForm from './EditTeaForm';
import { Trash } from 'lucide-react';
import { useContext } from 'react';
import TeaContext from '../TeaContext';

const FavoriteItem = ({id, itemName, itemLink, color}) => {

    const {editTeaName, deleteTea} = useContext(TeaContext);
    
    const [isEditable, setIsEditable] = useState(false);
    
    const modifyTea = modifiedTea => {
        editTeaName( id, modifiedTea );
        setIsEditable( false );
    }

    return (
        <StyledListItem key={id} color={color} >
            <b onDoubleClick={ () => setIsEditable(true) } >
                { isEditable
                    ? <EditTeaForm
                        itemName={itemName}
                        modifyTea={modifyTea}
                        />
                    : itemName
                }: </b>  
            <a href={itemLink}>{itemLink}</a>
            <Trash style={{marginBottom:'-3px', height: '1em'}} color='red' onClick={ () => deleteTea(id) } />
        </StyledListItem>
    )
}
const StyledListItem = styled.li`
    background-color: #ffffff88;
    margin: 10px 2px;
    padding: 5px;
    border-radius:5px;
    font-family: sans-serif;
    list-style: none;
    color: ${props=>props.color};
`;
export default FavoriteItem;