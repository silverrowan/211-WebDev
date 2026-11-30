// import { useState } from "react"; // nope b/c stateless
import Message from "./Message"; // but do need this!
import List from '@mui/material/List';
import { useContext } from 'react';
import MessagesContext from '../MessagesContext'

const DisplayMessages = ({ searchMessage, editMessage, deleteMessage }) => {

    const { messages } = useContext( MessagesContext );

    const messagesToShow = searchMessage
        ? messages.filter( message => 
        message.text.toLowerCase().includes(searchMessage) )
        : messages

  return (
    <List sx={{ ml: 1 }}>
      {messagesToShow.map(message =>
        <Message
          key={message.id}
          id={message.id}
          messageText={message.text}
        />
      )}
    </List>
  );
}

export default DisplayMessages;
