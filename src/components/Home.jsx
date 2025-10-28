import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchTickets = async () => {
        try {
            setLoading(true);
            const response = await axios.get("https://eventbackend-xb5e.onrender.com/tickets");
            setTickets(response.data);
            setError('');
        } catch (err) {
            setError('Failed to fetch tickets. Make sure backend is running on port 3000.');
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Open': return '#27ae60';
            case 'In Progress': return '#f39c12';
            case 'Resolved': return '#3498db';
            case 'Closed': return '#7f8c8d';
            default: return '#95a5a6';
        }
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return '#e74c3c';
            case 'Medium': return '#f39c12';
            case 'Low': return '#27ae60';
            default: return '#95a5a6';
        }
    };

    return (
        <div>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '20px',
                flexWrap: 'wrap',
                gap: '15px'
            }}>
                <h2 style={{ margin: 0, color: '#2c3e50' }}>
                    📋 All Tickets ({tickets.length})
                </h2>
                <button 
                    onClick={fetchTickets} 
                    style={{ 
                        padding: '10px 20px', 
                        backgroundColor: '#3498db', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    🔄 Refresh
                </button>
            </div>
            
            {error && (
                <div style={{ 
                    padding: '15px', 
                    backgroundColor: '#ffeaa7', 
                    color: '#d63031',
                    borderRadius: '5px',
                    marginBottom: '20px',
                    border: '1px solid #fab1a0'
                }}>
                    ⚠️ {error}
                </div>
            )}
            
            {loading ? (
                <div style={{ 
                    textAlign: 'center', 
                    padding: '40px',
                    color: '#7f8c8d'
                }}>
                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⏳</div>
                    <p>Loading tickets from server...</p>
                </div>
            ) : tickets.length === 0 ? (
                <div style={{ 
                    textAlign: 'center', 
                    padding: '40px', 
                    color: '#7f8c8d',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '8px'
                }}>
                    <div style={{ fontSize: '3rem', marginBottom: '15px' }}>📭</div>
                    <h3 style={{ color: '#95a5a6' }}>No tickets found</h3>
                    <p>Create your first ticket using the "Create Ticket" link above!</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '15px' }}>
                    {tickets.map((ticket) => (
                        <div key={ticket.id} style={{
                            border: '1px solid #ddd',
                            padding: '20px',
                            borderRadius: '8px',
                            backgroundColor: 'white',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                            transition: 'transform 0.2s, box-shadow 0.2s'
                        }}>
                            <div style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'flex-start',
                                marginBottom: '15px',
                                flexWrap: 'wrap',
                                gap: '10px'
                            }}>
                                <h3 style={{ 
                                    margin: 0, 
                                    color: '#2c3e50',
                                    fontSize: '1.3rem'
                                }}>
                                    #{ticket.id} - {ticket.title}
                                </h3>
                                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                    <span style={{
                                        backgroundColor: getStatusColor(ticket.status),
                                        color: 'white',
                                        padding: '6px 12px',
                                        borderRadius: '20px',
                                        fontSize: '12px',
                                        fontWeight: 'bold'
                                    }}>
                                        {ticket.status}
                                    </span>
                                    <span style={{
                                        backgroundColor: getPriorityColor(ticket.priority),
                                        color: 'white',
                                        padding: '6px 12px',
                                        borderRadius: '20px',
                                        fontSize: '12px',
                                        fontWeight: 'bold'
                                    }}>
                                        {ticket.priority} Priority
                                    </span>
                                </div>
                            </div>
                            
                            <p style={{ 
                                margin: '10px 0', 
                                color: '#34495e',
                                lineHeight: '1.5'
                            }}>
                                {ticket.description}
                            </p>
                            
                            <div style={{ 
                                display: 'flex', 
                                justifyContent: 'space-between', 
                                alignItems: 'center',
                                marginTop: '15px',
                                paddingTop: '15px',
                                borderTop: '1px solid #ecf0f1',
                                flexWrap: 'wrap',
                                gap: '10px'
                            }}>
                                {ticket.assignee && (
                                    <span style={{
                                        color: '#7f8c8d',
                                        fontSize: '14px'
                                    }}>
                                        👤 Assignee: {ticket.assignee}
                                    </span>
                                )}
                                <span style={{
                                    color: '#95a5a6',
                                    fontSize: '12px'
                                }}>
                                    📅 Created: {new Date(ticket.createdDate).toLocaleString()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;