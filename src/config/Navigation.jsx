import React from 'react'
import { Route, Routes } from 'react-router'
import Page404 from '../Pages/Page404'
import User from '../Pages/User'
import TurbexPage from '../Pages/TurbexPage'
import AdminPanel from '../Pages/AdminPanel'


const Navigation = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<User />}></Route>
            <Route path='*' element={<Page404 />}></Route>
            <Route path='/Admin' element={<AdminPanel />}></Route>
            <Route path='/TurbexSystems' element={<TurbexPage />}></Route>
            
        </Routes>
    </div>
  )
}

export default Navigation