import React, { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useNavigate } from 'react-router-dom';
import { validateTableCode } from '../services/TableService';
import { useOrder } from '../context/OrderContext';
import { ArrowLeft, ScanLine, Keyboard } from 'lucide-react';
import '../styles/QRScanner.css';

const QRScanner = () => {
    const [manualCode, setManualCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [viewMode, setViewMode] = useState('camera'); // 'camera' or 'manual'
    const navigate = useNavigate();
    const { scanTable } = useOrder();

    useEffect(() => {
        let scanner;
        if (viewMode === 'camera') {
            // Small delay to ensure DOM element exists
            const timer = setTimeout(() => {
                scanner = new Html5QrcodeScanner(
                    "reader",
                    { fps: 10, qrbox: { width: 250, height: 250 } },
                    false
                );
                scanner.render(onScanSuccess, onScanFailure);
            }, 100);

            return () => clearTimeout(timer);
        }

        function onScanSuccess(decodedText) {
            if (scanner) {
                scanner.clear().catch(console.error);
            }
            handleValidation(decodedText);
        }

        function onScanFailure(error) {
            // console.warn(error);
        }

        return () => {
            if (scanner) {
                scanner.clear().catch(console.error);
            }
        };
    }, [viewMode]);

    const handleValidation = async (code) => {
        setLoading(true);
        setError('');
        try {
            const result = await validateTableCode(code);
            // Update context
            scanTable(result.data.tableId);
            // Navigate to restaurant profile (using mock ID 1 for now to match profile data)
            navigate('/restaurant/1');
        } catch (err) {
            setError(err.message || 'Error al validar el código');
            // If error, we might want to re-enable scanner if in camera mode
            // But for now, user can just try again or switch modes
        } finally {
            setLoading(false);
        }
    };

    const handleManualSubmit = (e) => {
        e.preventDefault();
        if (manualCode.trim()) {
            handleValidation(manualCode);
        }
    };

    return (
        <div className="qr-scanner-page">
            <div className="scanner-header">
                <button className="back-button" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <h1>Escanear Mesa</h1>
            </div>

            <div className="scanner-content">
                {loading ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Validando código...</p>
                    </div>
                ) : (
                    <>
                        {viewMode === 'camera' ? (
                            <div className="camera-container">
                                <div id="reader"></div>
                                <p className="scanner-instruction">Apunta la cámara al código QR de la mesa</p>
                            </div>
                        ) : (
                            <div className="manual-input-container">
                                <form onSubmit={handleManualSubmit}>
                                    <label>Código de Mesa</label>
                                    <input
                                        type="text"
                                        value={manualCode}
                                        onChange={(e) => setManualCode(e.target.value)}
                                        placeholder="Ej: TABLE1"
                                        autoFocus
                                    />
                                    <button type="submit" className="primary-button" disabled={!manualCode.trim()}>
                                        Ingresar Mesa
                                    </button>
                                </form>
                            </div>
                        )}

                        {error && <div className="error-message">{error}</div>}

                        <div className="mode-toggle">
                            <button
                                className={viewMode === 'camera' ? 'active' : ''}
                                onClick={() => setViewMode('camera')}
                            >
                                <ScanLine size={20} />
                                Escanear
                            </button>
                            <button
                                className={viewMode === 'manual' ? 'active' : ''}
                                onClick={() => setViewMode('manual')}
                            >
                                <Keyboard size={20} />
                                Manual
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default QRScanner;
