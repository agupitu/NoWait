import React, { useState } from 'react';
import { QrCode, Users, Plus } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import '../../styles/TableManager.css';

const TableManager = () => {
    const { activeTable, availableTables, scanTable, diners, addDiner } = useOrder();
    const [newDinerName, setNewDinerName] = useState('');
    const [isAddingDiner, setIsAddingDiner] = useState(false);

    const handleScan = () => {
        // Simulate scanning table 5
        scanTable(5);
    };

    const handleAddDiner = (e) => {
        e.preventDefault();
        if (newDinerName.trim()) {
            addDiner(newDinerName.trim());
            setNewDinerName('');
            setIsAddingDiner(false);
        }
    };

    return (
        <div className="table-manager">
            {!activeTable ? (
                <div className="status-card available">
                    <div className="status-info">
                        <h3>Mesas Disponibles</h3>
                        <p className="count">{availableTables}</p>
                    </div>
                    <button className="scan-btn" onClick={handleScan}>
                        <QrCode size={20} />
                        <span>Escanear Mesa</span>
                    </button>
                </div>
            ) : (
                <div className="active-session">
                    <div className="status-card active">
                        <div className="status-info">
                            <h3>Mesa Activa</h3>
                            <p className="table-name">{activeTable.name}</p>
                        </div>
                        <div className="status-badge">Conectado</div>
                    </div>

                    <div className="diners-section">
                        <div className="section-title">
                            <Users size={16} />
                            <span>Comensales ({diners.length})</span>
                        </div>

                        <div className="diners-list">
                            {diners.map((diner) => (
                                <div key={diner.id} className="diner-chip">
                                    {diner.name}
                                </div>
                            ))}

                            {isAddingDiner ? (
                                <form onSubmit={handleAddDiner} className="add-diner-form">
                                    <input
                                        autoFocus
                                        type="text"
                                        placeholder="Nombre"
                                        value={newDinerName}
                                        onChange={(e) => setNewDinerName(e.target.value)}
                                        onBlur={() => !newDinerName && setIsAddingDiner(false)}
                                    />
                                    <button type="submit"><Plus size={16} /></button>
                                </form>
                            ) : (
                                <button className="add-diner-btn" onClick={() => setIsAddingDiner(true)}>
                                    <Plus size={16} />
                                    <span>Agregar</span>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TableManager;
