import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UsersList from './components/UsersList'
import EditUser from './components/EditUser'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>GoRest Users Manager</h1>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<UsersList />} />
            <Route path="/edit/:id" element={<EditUser />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

