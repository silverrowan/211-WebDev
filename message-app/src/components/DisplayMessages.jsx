// import { useState } from "react"; // nope b/c stateless
import Message from "./Message"; // but do need this!
// import {List} from '@mui/material/List';
import { useContext } from 'react';
import MessagesContext from '../MessagesContext'

const DisplayMessages = ({ searchMessage }) => {

    const { messages, editMessage, deleteMessage } = useContext( MessagesContext );

    const messagesToShow = searchMessage
        ? messages.filter( message => 
        message.text.toLowerCase().includes(searchMessage) )
        : messages

        // <List sx = {{ ml: 1}}>
    return (
        <ul>
        { messagesToShow.map( message =>
            <Message 
                key={message.id}
                id={message.id}
                messageText={message.text} 
                // editMessage={editMessage}
                // deleteMessage={deleteMessage}
            />
        )}
        {/* </List> */}
        </ul>
    );
};

export default DisplayMessages;
