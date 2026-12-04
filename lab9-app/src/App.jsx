import { useState, useEffect, useContext } from 'react'
import styled from 'styled-components'
import Header from './components/Header'
import FavoriteItemList from './components/FavoriteItemList'
import FavouriteItemFormMUI from './components/FavouriteItemFormMUI'
import StyledFavoriteItemFilter from './components/FavoriteItemFilter'
import { Axis3DIcon, MessagesCircle } from 'lucide-react'
import axios from 'axios';
import messageService from './services/teaListService'
import teaListService from './services/teaListService'
import TeaContext from './TeaContext'
import TeaBoard from './TeaBoard'
import { Routes, Route, useNavigate } from 'react-router'


const App = ({className}) => {
  
  const [ teas, setTeas ] = useState([]);

  const navigate = useNavigate();
//   const [ showForm, setShowForm ] = useState(false);

//   const changePage = () => setShowForm(!showForm);

  useEffect( () => {
    ( async () => {
      try {
        const response = await axios.get('http://10.21.74.26:3000/teas');
        const { data } = response;
        setTeas( data );
        console.log('async Syntax data' + data)
      }
      catch ( error ) {
        console.log( error );
      }
    })()
      console.log('useEffect was executed!');
    }, [] );

    const addTea = async ( teaName, tealink ) => {
        if( teas.some( tea => tea.itemName.toLowerCase() === teaName.toLowerCase() )) {
        alert(`${teaName} tea is already in list of teas!`);
        return;
        }
        else {
            try {
                // const response = await axios.post('http://10.21.74.26:3000/teas') // handled by teaListService
                const newTeaObject = 
                    await teaListService.create({ 'itemName': teaName, 'itemLink':tealink, 'color':getRandomColor() });
                setTeas(teas.concat(newTeaObject));
                navigate('/');
            } catch (error) {
                console.log('API Error: ' + error);
            }
        }
    }

    const editTeaName = async ( modifiedTeaId, modifiedTeaName ) => {
        try {
            const newTeaObject = 
                await teaListService.updatePiece( modifiedTeaId, {'itemName': modifiedTeaName });
            const newTeas = teas.map( tea => 
                tea.id === modifiedTeaId 
                    ? { ...tea, itemName: modifiedTeaName }
                    : tea
            );
            setTeas( newTeas );
        } catch (error) {
            console.log('API Error: ' + error);
        }
    }

    const deleteTea = async teaId => {
        try {
            const delTeas = 
                await teaListService.deleteOne( teaId )
            setTeas( teas.filter( tea => tea.id !== teaId ) );
        }
        catch (error) {
            console.log( 'API Error: ' + error);
        }
    }

  const getRandomColor = () => {
    // yes its chat-gpt code
    // Blue page background has a hue around 207°
    // Generate colors across a complementary palette.
    const palette = [
      [100, 145], // Green
      [145, 175], // Mint
      [180, 207], // Teal / blue
      [207, 230], // Blue
      [255, 285], // Purple / lavender
      [290, 320], // Magenta
      [330, 355], // Rose / pink
      [5, 25],    // Coral / peach
      [35, 55]    // Gold
    ];

    const range = palette[Math.floor(Math.random() * palette.length)];

    const hue = Math.floor(
      Math.random() * (range[1] - range[0]) + range[0]
    );

    const saturation = Math.floor(Math.random() * 21) + 45;
    const lightness = Math.floor(Math.random() * 16) + 48;

    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };

  return (
    <div className={className}>
        <TeaContext value = { {teas, editTeaName, deleteTea} } >
            <Header />
            <Routes>
                <Route path="/" element={<TeaBoard/> } />
                <Route path="/addTea" element={<FavouriteItemFormMUI addTea={addTea}/>} /> 
            </Routes>
            {/* {showForm ? <FavoriteItemForm addTea={addTea} /> : <TeaBoard changePage={changePage} /> } */}
            {/* <FavoriteItemForm addTea={addTea} />
            <TeaBoard /> */}
        </TeaContext>
    </div>
  )
}

const StyledApp = styled(App)`
  width: 650px;
  background-color: #a3d4ff;
  border: 3px solid;
  padding: 25px;
  padding-top: 0px;
  margin-top: 25px;
  margin-left: 25px;
  `;

  export default StyledApp