import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Nav from './components/nav'
import Signin from './pages/signin'
import Register from './pages/register'
import Home from './pages/home'
import Bookmarkuser from './pages/bookmarkuser'
function App() {
  return (
    <>
    <Nav></Nav>
    <Routes>
      <Route path='/signin' element={<Signin/>} />
      <Route path='/signup' element={<Register/>}></Route>
      <Route path='/' element={<Home/>}/>
      <Route path='/bookmarks/user/:id' element={<Bookmarkuser/>}/>
      <Route path='*' element={<>
        404
        </>}/>
    </Routes>
    </>
  )
}

export default App