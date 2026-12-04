import { useState } from "react";
import StyledFavoriteItemFilter from "./components/FavoriteItemFilter";
import FavoriteItemList from "./components/FavoriteItemList";
// import Box from @mui/material/Box
import { Box, Link } from '@mui/material'
// import { Link } from 'react-router'

const TeaBoard = ( {changePage} ) => {

    const[ filterTea, setFilterTea ] = useState([]);

    return (
        <>
            {/* <FavoriteItemForm addTea={addTea} /> */}
            <h3>Filter:</h3>
            <StyledFavoriteItemFilter 
                filterTea={filterTea} 
                handleFilterTeaChg={event => setFilterTea(event.target.value)} />
            <Box sx={{ ml: 2, mt: 2, width: 265, display: 'flex', justifyContent: 'flex-end'}}>
                <Link href='#' onClick={changePage}>Show Tea List</Link>
            </Box>
            <FavoriteItemList 
                // teas={teas} 
                filterTea={filterTea} 
                // editTeaName={editTeaName} 
                // deleteTea={deleteTea} 
            />            
        </>
    )
}

export default TeaBoard