import React from 'react';

const CrustSelection = ({ crustType, setCrustType, prices }) => {
    const crusts = [
        { name: 'Regular Crust', price: prices['Regular Crust'], desc: 'Classic & Crispy' },
        { name: 'Thick Crust', price: prices['Thick Crust'], desc: 'Extra Fluffy' }
    ];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 hover:border-orange-400 transition-all">
            <div className="flex items-center mb-5">
                <div className="w-2 h-8 bg-orange-600 rounded-full mr-3"></div>
                <h3 className="font-black text-2xl text-gray-800">Select Crust</h3>
            </div>
            <div className="space-y-3">
                {crusts.map(c => (
                    <label key={c.name} className={`flex items-center justify-between cursor-pointer p-4 rounded-xl transition-all ${crustType === c.name
                            ? 'bg-orange-100 border-2 border-orange-600 shadow-md'
                            : 'bg-gray-50 border-2 border-transparent hover:bg-orange-50'
                        }`}>
                        <div className="flex items-center space-x-4">
                            <input
                                type="radio"
                                checked={crustType === c.name}
                                onChange={() => setCrustType(c.name)}
                                className="w-5 h-5 text-orange-600 focus:ring-2 focus:ring-orange-500"
                            />
                            <div>
                                <span className="text-lg font-bold text-gray-800 block">{c.name}</span>
                                <span className="text-sm text-gray-500">{c.desc}</span>
                            </div>
                        </div>
                        <span className="text-orange-600 font-black text-lg">
                            {c.price === 0 ? 'Free' : `+$${c.price}`}
                        </span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default CrustSelection;
