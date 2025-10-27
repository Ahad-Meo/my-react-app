
import './App.css'



import Main from './components/Main'
import { Routes,Route } from 'react-router-dom'
import Contact from './pages/Contact'
import About from './pages/About'


function App() {
 

  return (
    <>
    <Routes>
      <Route path='/' element={<Main/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/about' element={<About/>}/>
    </Routes>
   
    </>
  )
}

export default App
