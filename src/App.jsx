import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Products from './pages/Products'
import Navbar from './components/Navbar'
import Prod from './pages/Prod'
import Protected from './pages/Protected'
import Admin from './pages/Admin'
import Login from './pages/Login'

function App() {

  const [isAuth, setIsAuth] = useState(false)
  return (
    <>
      <Navbar isAuth={isAuth} setIsAuth={setIsAuth}/>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/produits' element={<Products />}>
          <Route path=':id' element={<Prod />} />
        </Route>
        <Route path='login' element={<Login isAuth={isAuth} setIsAuth={setIsAuth}/>} />
        <Route path='/admin' element={<Protected isAuth={isAuth}>
          <Admin />
        </Protected>} />
      </Routes>
    </>
  )
}

export default App
