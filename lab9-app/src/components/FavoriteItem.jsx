import { useState } from 'react';
import styled from 'styled-components';
import EditTeaForm from './EditTeaForm';
import { Trash } from 'lucide-react';
import { useContext } from 'react';
import TeaContext from '../TeaContext';

const FavoriteItem = ({}) => {

    const teas = useContext(TeaContext);

    const [isEditable, setIsEditable] = useState(false);

    const modifyTea = modifiedTea => {
        editTeaName( teas.id, modifiedTea );
        setIsEditable( false );
    }

    return (
        <StyledListItem key={teas.id} color={teas.color} >
            <b onDoubleClick={ () => setIsEditable(true) } >
                { isEditable
                    ? <EditTeaForm
                        itemName={teas.itemName}
                        modifyTea={modifyTea}
                        />
                    : teas.itemName
                }: </b>  
            <a href={teas.itemLink}>{teas.itemLink}</a>
            <Trash style={{marginBottom:'-3px', height: '1em'}} color='red' onClick={ () => deleteTea(teas.id) } />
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