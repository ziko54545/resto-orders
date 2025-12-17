import React from 'react';

const ServiceSelection = ({ whereToEat, setWhereToEat }) => {
    const serviceOptions = [
        { name: 'Eat In', desc: 'Dine with us', icon: '🍽️' },
        { name: 'Take Out', desc: 'Grab & go', icon: '🛍️' }
    ];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 hover:border-orange-400 transition-all">
            <div className="flex items-center mb-5">
                <div className="w-2 h-8 bg-orange-600 rounded-full mr-3"></div>
                <h3 className="font-black text-2xl text-gray-800">Service Type</h3>
            </div>
            <div className="space-y-3">
                {serviceOptions.map(w => (
                    <label key={w.name} className={`flex items-center space-x-4 cursor-pointer p-4 rounded-xl transition-all ${whereToEat === w.name
                            ? 'bg-orange-100 border-2 border-orange-600 shadow-md'
                            : 'bg-gray-50 border-2 border-transparent hover:bg-orange-50'
                        }`}>
                        <input
                            type="radio"
                            checked={whereToEat === w.name}
                            onChange={() => setWhereToEat(w.name)}
                            className="w-5 h-5 text-orange-600 focus:ring-2 focus:ring-orange-500"
                        />
                        <span className="text-2xl">{w.icon}</span>
                        <div>
                            <span className="text-lg font-bold text-gray-800 block">{w.name}</span>
                            <span className="text-sm text-gray-500">{w.desc}</span>
                        </div>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default ServiceSelection;
