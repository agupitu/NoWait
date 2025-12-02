// Simulation of a backend service
const VALID_TABLE_CODES = [
    'TABLE1', 'TABLE2', 'VIP1', 'BAR5', '1234'
];

export const validateTableCode = async (code) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const normalizedCode = code.toUpperCase().trim();
            if (VALID_TABLE_CODES.includes(normalizedCode)) {
                resolve({
                    success: true,
                    data: {
                        tableId: normalizedCode,
                        restaurantName: "La Parrilla de Don Julio",
                        restaurantId: "rest_123",
                        status: "active"
                    }
                });
            } else {
                reject({
                    success: false,
                    message: "Código de mesa inválido. Por favor intente nuevamente."
                });
            }
        }, 1500); // Simulate network delay
    });
};
