import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft } from 'lucide-react';

const RegisterBusiness = () => {
    const navigate = useNavigate();
    const { register, loginWithGoogle } = useAuth();
    const [formData, setFormData] = useState({ name: '', email: '', password: '', category: '' });
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        try {
            register('business', formData);
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    const handleGoogleLogin = () => {
        try {
            loginWithGoogle('business');
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div style={{ padding: '20px', paddingTop: 'calc(20px + var(--safe-area-top))' }}>
            <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', marginBottom: '20px', cursor: 'pointer' }}>
                <ArrowLeft size={24} color="var(--text-primary)" />
            </button>

            <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Crear Cuenta</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Registra tu Local Gastronómico</p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <input
                    type="text"
                    placeholder="Nombre del Local"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid var(--divider)',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        fontSize: '16px'
                    }}
                />
                <input
                    type="text"
                    placeholder="Categoría (ej. Restaurante, Café)"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                    style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid var(--divider)',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        fontSize: '16px'
                    }}
                />
                <input
                    type="email"
                    placeholder="Correo Electrónico"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid var(--divider)',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        fontSize: '16px'
                    }}
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: '1px solid var(--divider)',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        fontSize: '16px'
                    }}
                />

                {error && <p style={{ color: 'var(--danger-color)', fontSize: '14px' }}>{error}</p>}

                <button type="submit" style={{
                    padding: '16px',
                    borderRadius: '16px',
                    backgroundColor: 'var(--accent-color)',
                    color: 'white',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '16px',
                    marginTop: '8px'
                }}>
                    Registrar Local
                </button>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', margin: '24px 0' }}>
                <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--divider)' }}></div>
                <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>O continúa con</span>
                <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--divider)' }}></div>
            </div>

            <button onClick={handleGoogleLogin} style={{
                width: '100%',
                padding: '16px',
                borderRadius: '16px',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--divider)',
                fontWeight: '600',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
            }}>
                <span role="img" aria-label="google">🇬</span> Google
            </button>
        </div>
    );
};

export default RegisterBusiness;
