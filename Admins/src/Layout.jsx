import { Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
export const Layout = () => {
  return (
    <Routes>
        {/* <Route path='/' element={}/> */}
      <Route path='/register' element={<Register/>}/>
      {/* <Route path='/login' element={<Login/>}/>
      <Route path='/login' element={<Dashboard/>}/> */}
    </Routes>
  )
}