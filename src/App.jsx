import { Route, Routes } from 'react-router-dom';
import './App.css';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';


function App() {
  return (
    <>
      <div className='container'>
        <Routes>
          <Route path='/'element={<ContactForm/> }></Route>
          <Route path='/guestbook' element={<ContactList/> } ></Route>
        </Routes>
       
        
      </div>
      
    </>
  )
}

export default App
