import React from 'react';

const SizeSelection = ({ size, setSize, prices }) => {
    const sizes = [
        { name: 'Small', key: 'Small', desc: '8" Personal' },
        { name: 'Medium', key: 'Medium', desc: '12" Family' },
        { name: 'Large', key: 'Large', desc: '16" Party' }
    ];

    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-orange-200 hover:border-orange-400 transition-all">
            <div className="flex items-center mb-5">
                <div className="w-2 h-8 bg-orange-600 rounded-full mr-3"></div>
                <h3 className="font-black text-2xl text-gray-800">Choose Size</h3>
            </div>
            <div className="space-y-3">
                {sizes.map(s => (
                    <label key={s.name} className={`flex items-center justify-between cursor-pointer p-4 rounded-xl transition-all ${size === s.name
                            ? 'bg-orange-100 border-2 border-orange-600 shadow-md'
                            : 'bg-gray-50 border-2 border-transparent hover:bg-orange-50'
                        }`}>
                        <div className="flex items-center space-x-4">
                            <input
                                type="radio"
                                checked={size === s.name}
                                onChange={() => setSize(s.name)}
                                className="w-5 h-5 text-orange-600 focus:ring-2 focus:ring-orange-500"
                            />
                            <div>
                                <span className="text-lg font-bold text-gray-800 block">{s.name}</span>
                                <span className="text-sm text-gray-500">{s.desc}</span>
                            </div>
                        </div>
                        <span className="text-orange-600 font-black text-lg">${prices[s.key]}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

export default SizeSelection;
