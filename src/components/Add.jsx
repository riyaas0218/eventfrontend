import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Add() {
    const [formData, setFormData] = useState({
        id: '',
        title: '',
        description: '',
        status: 'Open',
        priority: 'Medium',
        assignee: ''
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        if (!formData.id || !formData.title || !formData.description) {
            setMessage('❌ Please fill in all required fields');
            setLoading(false);
            return;
        }

        try {
            await axios.post("https://eventbackend-xb5e.onrender.com/tickets", formData);
            setMessage('✅ Ticket created successfully! Redirecting...');
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } catch (error) {
            setMessage('❌ Error: ' + (error.response?.data?.msg || error.message));
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div>
            <h2 style={{ color: '#27ae60', marginBottom: '25px' }}>➕ Create New Ticket</h2>
            
            <form onSubmit={handleSubmit} style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '20px', 
                maxWidth: '600px',
                margin: '0 auto'
            }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#2c3e50' }}>
                        Ticket ID *
                    </label>
                    <input
                        type="number"
                        name="id"
                        value={formData.id}
                        onChange={handleChange}
                        placeholder="Enter unique ticket ID"
                        required
                        style={{ 
                            width: '100%', 
                            padding: '12px', 
                            border: '2px solid #bdc3c7', 
                            borderRadius: '5px',
                            fontSize: '16px',
                            transition: 'border-color 0.3s'
                        }}
                    />
                </div>
                
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#2c3e50' }}>
                        Title *
                    </label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter ticket title"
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
                
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#2c3e50' }}>
                        Description *
                    </label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe the issue or request"
                        required
                        rows="4"
                        style={{ 
                            width: '100%', 
                            padding: '12px', 
                            border: '2px solid #bdc3c7', 
                            borderRadius: '5px',
                            fontSize: '16px',
                            resize: 'vertical'
                        }}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#2c3e50' }}>
                            Status
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            style={{ 
                                width: '100%', 
                                padding: '12px', 
                                border: '2px solid #bdc3c7', 
                                borderRadius: '5px',
                                fontSize: '16px'
                            }}
                        >
                            <option value="Open">Open</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Resolved">Resolved</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#2c3e50' }}>
                            Priority
                        </label>
                        <select
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            style={{ 
                                width: '100%', 
                                padding: '12px', 
                                border: '2px solid #bdc3c7', 
                                borderRadius: '5px',
                                fontSize: '16px'
                            }}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>
                </div>
                
                <div>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#2c3e50' }}>
                        Assignee (Optional)
                    </label>
                    <input
                        type="text"
                        name="assignee"
                        value={formData.assignee}
                        onChange={handleChange}
                        placeholder="Enter assignee name"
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
                        backgroundColor: loading ? '#95a5a6' : '#27ae60', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        transition: 'background-color 0.3s'
                    }}
                >
                    {loading ? '⏳ Creating...' : '🚀 Create Ticket'}
                </button>
            </form>

            {message && (
                <div style={{ 
                    marginTop: '20px', 
                    padding: '15px', 
                    backgroundColor: message.includes('❌') ? '#ffeaa7' : '#d4edda',
                    color: message.includes('❌') ? '#d63031' : '#155724',
                    borderRadius: '5px',
                    border: `1px solid ${message.includes('❌') ? '#fab1a0' : '#c3e6cb'}`
                }}>
                    {message}
                </div>
            )}
        </div>
    );
}

export default Add;