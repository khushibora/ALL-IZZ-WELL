import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layout/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/AdminDashboard'
import FAQs from './pages/FAQs'

function App() {
  return (
      <Routes>
        <Route path='/' element={<Layout><Register/></Layout>}/>
        <Route path='/login' element={<Layout><Login/></Layout>}/>
        <Route path='/admin-dashboard' element={<Layout><Dashboard/></Layout>}/>
        <Route path='/faqs' element= {<Layout><FAQs/></Layout>}/>
      </Routes>
  )
}

export default App