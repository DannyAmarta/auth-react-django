import { Navigate, Route, Routes, useLocation } from 'react-router';
import './App.css'
import ClippedDrawer from './component/Drawer';
import Home from './component/Home';
import RegisterPage from './component/RegisterPage';
import LoginPage from './component/Login';
import { useEffect, useState } from 'react';
import ProtectorWrapper from './component/ProtectorWrapper';
import ResetRequest from './component/PasswordRequest';
import PasswordReset from './component/PasswordReset';
function App() {
  const location = useLocation()
  const noNavbar = location.pathname === '/' || location.pathname === '/register/' || location.pathname === '/reset-request/' || location.pathname.includes('/password-reset/')
//1234
//mewing
  return (
    <>
    {
      noNavbar ?
      <Routes>
        <Route path="/" element={<LoginPage/>}></Route>
        <Route path="register/" element={<RegisterPage/>}></Route>
        <Route path="reset-request/" element={<ResetRequest/>}></Route>
        <Route path="password-reset/:id" element={<PasswordReset/>}></Route>
      </Routes>
      :
      location.pathname === '/home/' ?
      <ClippedDrawer
      content={
        <Routes>
          <Route element={<ProtectorWrapper/>}>
            <Route path="home/" element={<Home/>}></Route>
          </Route>
        </Routes>
        }/>
      :<Navigate to='/'/>
      }
      

    </>
  )
}

export default App
