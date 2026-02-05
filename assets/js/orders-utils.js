export const ORDERS_KEY = 'order_history';

/**
 * Get all orders from localStorage
 * @returns {Array} List of orders
 */
export function getAllOrders() {
    try {
        const orders = localStorage.getItem(ORDERS_KEY);
        return orders ? JSON.parse(orders) : [];
    } catch (error) {
        console.error('Error getting orders:', error);
        return [];
    }
}

/**
 * Get a specific order by ID
 * @param {string} id 
 * @returns {Object|null}
 */
export function getOrderById(id) {
    const orders = getAllOrders();
    return orders.find(o => o.id === id) || null;
}

/**
 * Save a new order
 * @param {Object} order 
 * @returns {boolean} success
 */
export function saveOrder(order) {
    try {
        const orders = getAllOrders();
        orders.push(order);
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        return true;
    } catch (error) {
        console.error('Error saving order:', error);
        return false;
    }
}

/**
 * Update the status of an order
 * @param {string} id 
 * @param {string} newStatus 
 * @returns {boolean} success
 */
export function updateOrderStatus(id, newStatus) {
    const orders = getAllOrders();
    const index = orders.findIndex(o => o.id === id);

    if (index !== -1) {
        orders[index].status = newStatus;
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        return true;
    }
    return false;
}

/**
 * Delete an order
 * @param {string} id 
 * @returns {boolean} success
 */
export function deleteOrder(id) {
    let orders = getAllOrders();
    const initialLength = orders.length;
    orders = orders.filter(o => o.id !== id);

    if (orders.length !== initialLength) {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        return true;
    }
    return false;
}
