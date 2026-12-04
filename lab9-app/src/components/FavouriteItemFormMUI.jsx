import styled from 'styled-components'
import { useState } from 'react'
import { Box,
        Button,
        FormControl,
        TextField
    } from '@mui/material';


const FavouriteItemFormMUI = ({ addTea }) => {

    const handleSubmit = event => {
        console.log(name, link) 
        event.preventDefault();
        addTea( name, link );
        }

    const[ name, setName ] = useState( '' );
    const[ link, setLink ] = useState( '' );

    return (          
    <Box sx={{ width: 'stretch', m:2, p:2, border: '2px solid grey' }}>

        <form onSubmit={handleSubmit}>
            <FormControl
                component="fieldset"
                sx={{ display: 'flex' , alignItems: 'center', flexDirection: 'column', gap: '1em', width: 'stretch'}}>
                <TextField sx={{ width: 'stretch'}}
                    label='Tea:' value={name} onChange={ event => setName( event.target.value )}
                />
                <TextField sx={{ width: 'stretch'}}
                    label='Link:' value={link} onChange={ event => setLink( event.target.value ) }
                />
                <Button 
                    type="submit"  disabled={ ( !name ) } variant="contained" color="primary">Add Tea
                </Button>

            </FormControl>
        </form>

    </Box>
    );
};


const StyledLegend = styled.legend`
    color: navy;
    font-weight: 900;
    padding: 0.5em; 
`
const StyledLabel = styled.label`
    font-weight: 900;
    margin: 0.1em; 
`
const StyledButton = styled.button`
    color: white;
    padding: 0.8em;
    font-size: 10pt;
    border: 1px solid rgba(0,0,0, 0.1);
    border-radius: 0.2em;
    background: #58a linear-gradient(hsla(0, 0%, 100%, 0.2), transparent);
    box-shadow: 0 0.05em 0.25em rgba(0,0,0, 0.5);
    opacity: ${props=>props.disabled ? 0.5 : 1 }
`

export default FavouriteItemFormMUI
