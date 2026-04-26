import { Route, Routes } from 'react-router-dom'
import Frontend from './Frontend/Frontend'
import Auth from './Auth/Auth'
import Dashboard from './Dashboard/Dashbord'

const Index = () => {
  return (
    <>

      <Routes>
        <Route path='/dashbord/*' element={<Dashboard />} />
        <Route path='/*' element={<Frontend />} />
        <Route path='/auth/*' element={<Auth />} />
      </Routes>

    </>
  )
}

export default Index