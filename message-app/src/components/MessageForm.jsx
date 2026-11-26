import { useState } from "react"; // what is meant by 'named import'
import { Box, Button, FormControl, TextField } from '@mui/material'

const MessageForm = ({ addMessage }) => {
    const [message, setMessage] = useState('');

    const addNewMessage = event => {
        event.preventDefault();
        //console.log(`The message entered was: ${message}.`);
        addMessage(message);
        setMessage('');
    }

    return (
        //Box sx -> way to add custom variables
        <Box sx={{ height: 150, width: 365, m: 2, p: 2, border: '2px solid grey' }} > 
        <form onSubmit={addNewMessage}>
            <FormControl
            component="fieldset"
            sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column', gap: '1em' }}>
            <TextField
                label="Enter a Message:" value={message} onChange={event => setMessage(event.target.value)}
            />
            <Button
                variant="contained" color="primary" type="submit" disabled={!message}>Add Message</Button>
            </FormControl>
        </form>
        </Box>
    );
}

export default MessageForm;