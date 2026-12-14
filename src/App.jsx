import SneakerPage from './components/SneakerPage';
import Header from './components/Header'
import SneakerForm from './components/SneakerForm';
import { Routes, Route } from 'react-router';
//import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/home" element={<SneakerPage />} />
        <Route path="/add" element={<SneakerForm />} />
      </Routes>
    </div>
  );
}

export default App
