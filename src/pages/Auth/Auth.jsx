import { Route, Routes } from 'react-router-dom'
import Register from './Register/Register'
import Login from './Login/Login'

const Auth = () => {
  return (
    <>
    <Routes>
      <Route path='/register' element={<Register/>} />
      <Route path='/login' element={<Login/>} />
    </Routes> 
    </>
  )
}

export default Auth