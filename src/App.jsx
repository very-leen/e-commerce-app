import { useState } from 'react'
import SneakerPage from './components/SneakerPage';
import Header from './components/Header'
import { Routes, Route } from 'react-router';
//import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route>
        </Route>
      </Routes>
      <SneakerPage />
    </div>
  );
}

export default App
