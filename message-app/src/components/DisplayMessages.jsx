// import { useState } from "react"; // nope b/c stateless
import Message from "./Message"; // but do need this!
import {List} from '@mui/material/list';
import { useContect } from 'react';
import { MessagesContext} from '../MessagesContext'

const DisplayMessages = ({ messages, searchMessage, editMessage, deleteMessage }) => {

    const messages = useContect( MessagesContext );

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
                editMessage={editMessage}
                deleteMessage={deleteMessage}
            />
        )}
        {/* </List> */}
        </ul>
    );
};

export default DisplayMessages;
