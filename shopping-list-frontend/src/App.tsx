import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import ShoppingListPage from './components/ShoppingListPage';
import ShoppingListDetailPage from './components/ShoppingListDetailPage';
import ShppingArtikelpage from './components/ShppingArtikelpage';
import './App.css'; // Import der CSS-Datei

const App: React.FC = () => {
    return (
        <Router>
            <div className="app">
                {/* Sidebar oder Header */}
                <div className="header">
                    <div className="logo">Meine App</div>
                    <nav>
                        <Link to="/" className="btn-primary">Einkaufslisten</Link><br/><br/><br/>
                        <Link to="/artikel" className="btn-secondary">Artikel verwalten</Link>
                    </nav>
                </div>


                {/* Routen */}
                <div className="content">
                    <Routes>
                        <Route path="/" element={<ShoppingListPage/>}/>
                        <Route path="/list/:id" element={<ShoppingListDetailPage />} />
                        <Route path="/artikel" element={<ShppingArtikelpage />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
};

export default App;

