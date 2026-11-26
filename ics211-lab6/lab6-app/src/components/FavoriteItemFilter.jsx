import styled from 'styled-components'

const FavoriteItemFilter = ({filterTea, handleFilterTeaChg, className}) => {

    return (
        <div className={className}>
            <StyledFilterLabel htmlFor="filterIn">Show only teas containing: </StyledFilterLabel>
            <StyledFilterInput id="filterIn" value={filterTea} onChange={handleFilterTeaChg}></ StyledFilterInput>
        </div>
    )
}

const StyledFilterLabel = styled.label`
    font-weight: 900;
    margin: 0.1em;
    min-width: 15em;
`
const StyledFilterInput = styled.input`
    width: 100%;
`
const StyledFavoriteItemFilter = styled( FavoriteItemFilter )`
    background-color: #ffffff88;
    border: 1px solid hsl(200, 53%, 53%);
    color: hsl(345, 61%, 60%);
    margin: 10px 2px;
    padding: 15px;
    border-radius:5px;
    font-family: sans-serif;
    display: flex;
    gap: 0.25em;
    `;

export default StyledFavoriteItemFilter;