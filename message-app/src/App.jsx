import { useEffect, useState } from 'react';

import MessageForm from './components/MessageForm';

import messageService from './services/messageService';
import MessagesContext from './MessagesContext';
import MessageBoard from './components/MessageBoard';
import { Routes, Route, useNavigate } from 'react-router'; 

// DONT import grandchild components ( Message, EditMessageForm )

const App = () => {

    const [messages, setMessages] = useState([]);
    const navigate = useNavigate(); //this is a hook, looks diff from the statehooks
    
    // const [ showForm, setShowForm ] = useState(false);
    // const changePage = () => setShowForm(!showForm);

    // read/get messages to use for statehook
    useEffect(() => {
        console.log('useEffect was executed!');
        (async () => {
            try {
                const serverMessages = await messageService.getAll();
                setMessages(serverMessages);
            } catch (error) {
                console.log('API Error: ' + error);
            }
        })();
    },[]);    

    // const id = useRef(0); // initialize the ref to 0

    const addMessage = async newMessageText => {
        if (messages.some(message =>
            message.text.toLowerCase() === newMessageText.toLowerCase())) {
            alert(`${newMessageText.toLowerCase()} message is already in list of messages!`);
            useNavigate('/')
        } else {
            try {
                const newMessageObject =
                await messageService.create({ text: newMessageText });
                setMessages(messages.concat(newMessageObject));
                changePage();
            } catch (error) {
                console.log('API Error: ' + error);
            }
    //         // create object and add to list of messages
    //         const newMessageObject = {
    //             id: id.current,
    //             text: newMessageText
    //         }
    //         setMessages(messages.concat(newMessageObject));
    //         id.current += 1
        }
    }

    const editMessage = async (modifiedMessageId, modifiedMessageText) => {
        // build new array with modified object and assign to State Hook
        const newMessages = messages.map(message =>
            message.id === modifiedMessageId
                ? { ...message, text: modifiedMessageText }
                : message
        );
        try {
            await messageService.update( modifiedMessageId,
                    { text: modifiedMessageText });
            setMessages(newMessages);
        } catch (error) {
            console.log('API Error: ' + error);
        }     
    }

    const deleteMessage = async messageId => {
        try {
            await messageService.deleteOne( messageId );
            setMessages(messages.filter(message => message.id !== messageId)); //client side part of data in sync
        } catch (error) {
            console.log('API error: ' + error)
        }
    }

    return (
        <MessagesContext value = { {messages, editMessage, deleteMessage} }>
            {/* { showForm
                ? <MessageForm addMessage={addMessage} />
                : <MessageBoard changePage={changePage} />
                } */}
            <Routes>
            <Route path="/" element={<MessageBoard />} />
            <Route path="/addmessage" element=
                {<MessageForm addMessage={addMessage} />} />
            </Routes>                
            {/* <MessageForm addMessage={addMessage} />
            <MessageBoard changePage={changePage}/> */}
        </MessagesContext>
    );
}

export default App