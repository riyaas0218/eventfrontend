import React, { useState } from "react";
import axios from "axios";

function Delete() {
    const [ticketId, setTicketId] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleDelete = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        if (!ticketId) {
            setMessage('❌ Please enter Ticket ID');
            setLoading(false);
            return;
        }

        try {
            await axios.delete(`https://eventbackend-xb5e.onrender.com/tickets/${ticketId}`);
            setMessage('✅ Ticket deleted successfully!');
            setTicketId('');
        } catch (error) {
            setMessage('❌ Error: ' + (error.response?.data?.msg || error.response?.data?.err || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 style={{ color: '#e74c3c', marginBottom: '25px' }}>🗑️ Delete Ticket</h2>
            
            <form onSubmit={handleDelete} style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '20px', 
                maxWidth: '500px',
                margin: '0 auto'
            }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#2c3e50' }}>
                        Ticket ID to Delete *
                    </label>
                    <input
                        type="number"
                        value={ticketId}
                        onChange={(e) => setTicketId(e.target.value)}
                        placeholder="Enter ticket ID to delete"
                        required
                        style={{ 
                            width: '100%', 
                            padding: '12px', 
                            border: '2px solid #bdc3c7', 
                            borderRadius: '5px',
                            fontSize: '16px'
                        }}
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    style={{ 
                        padding: '15px', 
                        backgroundColor: loading ? '#95a5a6' : '#e74c3c', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {loading ? '⏳ Deleting...' : '🗑️ Delete Ticket'}
                </button>
            </form>

            {message && (
                <div style={{ 
                    marginTop: '20px', 
                    padding: '15px', 
                    backgroundColor: message.includes('❌') ? '#ffeaa7' : '#d4edda',
                    color: message.includes('❌') ? '#d63031' : '#155724',
                    borderRadius: '5px'
                }}>
                    {message}
                </div>
            )}

            <div style={{ 
                marginTop: '30px', 
                padding: '15px', 
                backgroundColor: '#fff3cd',
                border: '1px solid #ffeaa7',
                borderRadius: '5px',
                color: '#856404'
            }}>
                <strong>⚠️ Warning:</strong> This action cannot be undone. The ticket will be permanently deleted.
            </div>
        </div>
    );
}

export default Delete;