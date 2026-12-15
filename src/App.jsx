
import './App.css'
import MainSearch from './components/MainSearch'
import Header from './components/Header'
import { Routes, Route } from 'react-router'
import Preferred from './components/Preferred'

function App() {


  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element = { <MainSearch/>}></Route>
        <Route path='/preferred' element ={<Preferred/>}></Route>
        <Route path='*' element={<h2>Nessuna pagina trovata</h2>}></Route>
      </Routes>
    </>
  )
}

export default App
