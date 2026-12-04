import styled from 'styled-components';
import FavoriteItem from './FavoriteItem';
import { useContext } from 'react';
import TeaContext from '../TeaContext';

const FavoriteItemList = ({ filterTea }) => {

    const {teas} = useContext(TeaContext);

    const teasToShow = filterTea 
        ? teas.filter( tea => tea.itemName.toLowerCase().includes(filterTea))
        : teas;

    return (
        <>
            <h3>List:</h3>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                {teasToShow.map( tea =>
                    <FavoriteItem 
                            key={tea.id} 
                            id={tea.id} 
                            itemName={tea.itemName} 
                            itemLink={tea.itemLink} 
                            color={tea.color}
                            // editTeaName={editTeaName} 
                            // deleteTea={deleteTea}
                            />
                )}
            </ol>
        </>
    )
}

export default FavoriteItemList;