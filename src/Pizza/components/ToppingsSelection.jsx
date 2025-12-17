import React from 'react';

const ToppingsSelection = ({ toppings, handleToppingChange, price }) => {
    const toppingOptions = [
        { key: 'extraCheese', label: 'Extra Cheese', icon: '🧀' },
        { key: 'onion', label: 'Onion', icon: '🧅' },
        { key: 'mushrooms', label: 'Mushrooms', icon: '🍄' },
        { key: 'olives', label: 'Olives', icon: '🫒' },
        { key: 'tomatoe', label: 'Tomatoes', icon: '🍅' },
        { key: 'greenPeppers', label: 'Green Peppers', icon: '🫑' }
    ];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 hover:border-orange-400 transition-all">
            <div className="flex items-center mb-5">
                <div className="w-2 h-8 bg-orange-600 rounded-full mr-3"></div>
                <h3 className="font-black text-2xl text-gray-800">Add Toppings</h3>
                <span className="ml-auto text-sm font-bold text-orange-600">${price} each</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {toppingOptions.map(t => (
                    <label key={t.key} className={`flex items-center space-x-3 cursor-pointer p-3 rounded-xl transition-all ${toppings[t.key]
                            ? 'bg-orange-100 border-2 border-orange-600 shadow-md'
                            : 'bg-gray-50 border-2 border-transparent hover:bg-orange-50'
                        }`}>
                        <input
                            type="checkbox"
                            checked={toppings[t.key]}
                            onChange={() => handleToppingChange(t.key)}
                            className="w-5 h-5 text-orange-600 rounded focus:ring-2 focus:ring-orange-500"
                        />
                        <span className="text-2xl">{t.icon}</span>
                        <span className="text-base font-bold text-gray-700">{t.label}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default ToppingsSelection;
