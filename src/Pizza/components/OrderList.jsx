import React from 'react';
import { Clock, ShoppingBag } from 'lucide-react';

const OrderList = ({ orders }) => {
    if (!orders || orders.length === 0) {
        return (
            <div className="max-w-6xl mx-auto mt-12 bg-white rounded-3xl shadow-xl p-8 text-center">
                <div className="inline-flex items-center justify-center bg-orange-100 rounded-full p-4 mb-4">
                    <ShoppingBag className="text-orange-600" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">No Orders Yet</h3>
                <p className="text-gray-500 mt-2">Be the first to place an order today!</p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto mt-12 bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="bg-gray-800 px-8 py-6 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Clock className="text-orange-500" />
                    Today's Orders
                </h3>
                <span className="bg-orange-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    {orders.length} Orders
                </span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-bold text-gray-600">ID</th>
                            <th className="px-6 py-4 font-bold text-gray-600">Time</th>
                            <th className="px-6 py-4 font-bold text-gray-600">Size</th>
                            <th className="px-6 py-4 font-bold text-gray-600">Crust</th>
                            <th className="px-6 py-4 font-bold text-gray-600">Toppings</th>
                            <th className="px-6 py-4 font-bold text-gray-600">Service</th>
                            <th className="px-6 py-4 font-bold text-gray-600 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {orders.map((order, index) => (
                            <tr key={index} className="hover:bg-orange-50 transition-colors">
                                <td className="px-6 py-4 text-gray-500 font-mono text-sm">#{order.id || index + 1}</td>
                                <td className="px-6 py-4 font-medium text-gray-800">
                                    {new Date(order.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </td>
                                <td className="px-6 py-4 text-gray-600">{order.size}</td>
                                <td className="px-6 py-4 text-gray-600">{order.crustType}</td>
                                <td className="px-6 py-4 text-gray-600 max-w-xs truncate" title={order.toppings.join(', ')}>
                                    {order.toppings.length > 0 ? order.toppings.join(', ') : <span className="text-gray-400 italic">None</span>}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.whereToEat === 'Eat In'
                                            ? 'bg-blue-100 text-blue-800'
                                            : 'bg-green-100 text-green-800'
                                        }`}>
                                        {order.whereToEat}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-bold text-orange-600 text-right">${order.totalPrice}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrderList;
