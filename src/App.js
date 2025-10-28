import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import Home from "./components/Home";
import Add from "./components/Add";
import Update from "./components/Update";
import Delete from "./components/Delete";

function App() {
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      maxWidth: '1200px',
      margin: '0 auto',
      minHeight: '100vh',
      backgroundColor: 'white'
    }}>
      {/* Header */}
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#2c3e50',
        color: 'white',
        borderRadius: '8px'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>🎫 Ticket Management System</h1>
        <p style={{ margin: '10px 0 0 0', fontSize: '1.1rem', opacity: 0.9 }}>
          Simple Ticket Management with In-Memory Storage
        </p>
      </div>

      {/* Navigation */}
      <nav style={{
        display: "flex",
        gap: "15px",
        marginBottom: "30px",
        justifyContent: "center",
        padding: "15px",
        backgroundColor: "#ecf0f1",
        borderRadius: "8px",
        flexWrap: 'wrap'
      }}>
        <Link to="/" style={{ 
          textDecoration: 'none', 
          color: '#3498db', 
          fontWeight: 'bold',
          padding: '10px 20px',
          backgroundColor: 'white',
          borderRadius: '5px',
          border: '2px solid #3498db',
          transition: 'all 0.3s'
        }}>📋 All Tickets</Link>
        
        <Link to="/add" style={{ 
          textDecoration: 'none', 
          color: '#27ae60', 
          fontWeight: 'bold',
          padding: '10px 20px',
          backgroundColor: 'white',
          borderRadius: '5px',
          border: '2px solid #27ae60',
          transition: 'all 0.3s'
        }}>➕ Create Ticket</Link>
        
        <Link to="/update" style={{ 
          textDecoration: 'none', 
          color: '#f39c12', 
          fontWeight: 'bold',
          padding: '10px 20px',
          backgroundColor: 'white',
          borderRadius: '5px',
          border: '2px solid #f39c12',
          transition: 'all 0.3s'
        }}>✏️ Update Ticket</Link>
        
        <Link to="/delete" style={{ 
          textDecoration: 'none', 
          color: '#e74c3c', 
          fontWeight: 'bold',
          padding: '10px 20px',
          backgroundColor: 'white',
          borderRadius: '5px',
          border: '2px solid #e74c3c',
          transition: 'all 0.3s'
        }}>🗑️ Delete Ticket</Link>
      </nav>

      {/* Main Content */}
      <div style={{
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        minHeight: '400px'
      }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<Add />} />
          <Route path="/update" element={<Update />} />
          <Route path="/delete" element={<Delete />} />
        </Routes>
      </div>

      {/* Footer */}
      <div style={{ 
        textAlign: 'center', 
        marginTop: '40px',
        padding: '20px',
        color: '#7f8c8d',
        fontSize: '0.9rem'
      }}>
        <p>Ticket Management System • In-Memory Storage • No Database Required</p>
      </div>
    </div>
  );
}

export default App;