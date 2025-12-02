import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { QrCode, ArrowRight } from 'lucide-react';
import '../styles/QRScanner.css';

const QRScanner = () => {
    const navigate = useNavigate();
    const { scanTable } = useOrder();
    const [manualCode, setManualCode] = useState('');
    const [error, setError] = useState('');

    const handleSimulateScan = () => {
        // Simulate scanning Table 5
        scanTable(5);
        navigate('/restaurant/1');
    };

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (manualCode === '1234') {
            // Code 1234 enables Table 10 (example)
            scanTable(10);
            navigate('/restaurant/1');
        } else {
            setError('Código inválido. Intenta con 1234');
        }
    };

    return (
        <div className="qr-scanner-page">
            <div className="scanner-overlay">
                <div className="scan-area">
                    <div className="scan-line"></div>
                </div>
                <p className="scan-instruction">Apunta la cámara al código QR de la mesa</p>

                <form onSubmit={handleManualSubmit} className="manual-entry-form">
                    <p className="manual-label">¿No funciona el QR? Ingresa el código:</p>
                    <div className="input-group">
                        <input
                            type="text"
                            value={manualCode}
                            onChange={(e) => {
                                setManualCode(e.target.value);
                                setError('');
                            }}
                            placeholder="Ej: 1234"
                            maxLength={4}
                        />
                        <button type="submit" disabled={!manualCode}>
                            <ArrowRight size={20} />
                        </button>
                    </div>
                    {error && <p className="error-msg">{error}</p>}
                </form>
            </div>

            <div className="simulation-controls">
                <button className="simulate-btn" onClick={handleSimulateScan}>
                    <QrCode size={20} />
                    <span>Simular Escaneo (Mesa 5)</span>
                </button>
            </div>
        </div>
    );
};

export default QRScanner;
