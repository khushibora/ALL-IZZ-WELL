import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  return (
      <Routes>
        <Route path='/' element={<Layout><Register/></Layout>}/>
        <Route path='/login' element={<Layout><Login/></Layout>}/>
      </Routes>
  )
}

export default App
