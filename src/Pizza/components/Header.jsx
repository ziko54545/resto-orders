import React from 'react';
import { Pizza } from 'lucide-react';

const Header = () => (
    <div className="max-w-6xl mx-auto mb-8">
        <div className="text-center">
            <div className="inline-flex items-center justify-center bg-white rounded-full p-4 shadow-2xl mb-4">
                <Pizza className="text-orange-600" size={48} />
            </div>
            <h1 className="text-6xl sm:text-7xl font-black text-white mb-2 tracking-tight">
                ZIKO PIZZA
            </h1>
            <p className="text-orange-400 text-xl font-semibold tracking-widest">AUTHENTIC • FRESH • DELICIOUS</p>
        </div>
    </div>
);

export default Header;
