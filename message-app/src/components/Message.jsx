import { useState, useContext } from 'react';
import EditMessageForm from './EditMessageForm';
import MessagesContext from '../MessagesContext';

const Message = ({ id, messageText }) => {

    
    const [ isEditable, setIsEditable ] = useState(false);

    const modifyMessage = modifiedText => {
        //event handler, eventually pass onto editmessage form
        //wrapper function, to keep call to set inside same component that has state hook
        editMessage( id, modifiedText );
        setIsEditable(false);
    }

    return (
        //when double click calls this function and causes re-render
        <li onDoubleClick={ () => setIsEditable(true) }>
        { isEditable 
            ? <EditMessageForm 
                messageText={messageText}
                modifyMessage={modifyMessage}
                />
            : messageText
        }
        <button onClick={ () => deleteMessage(id) }>delete</button>
        </li>
    )
};

export default Message;