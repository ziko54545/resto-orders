import React from 'react';
import { CheckCircle, RefreshCw } from 'lucide-react';

const OrderSummary = ({ totalPrice, handleOrderPizza, handleResetForm }) => (
    <>

        <div className="mt-10">
            <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-8 text-center shadow-2xl border-4 border-orange-300">
                <p className="text-white text-2xl font-bold mb-3 tracking-wide uppercase">Total Amount</p>
                <div className="bg-white rounded-xl p-6 inline-block">
                    <p className="text-7xl sm:text-8xl font-black text-orange-600 drop-shadow-lg">${totalPrice}</p>
                </div>
            </div>
        </div>


        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
            <button
                onClick={handleOrderPizza}
                className="group bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white font-black text-xl py-5 px-12 rounded-2xl flex items-center justify-center space-x-3 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
                <CheckCircle size={28} className="group-hover:rotate-12 transition-transform" />
                <span>PLACE ORDER</span>
            </button>
            <button
                onClick={handleResetForm}
                className="group bg-gradient-to-r from-gray-600 to-gray-500 hover:from-gray-700 hover:to-gray-600 text-white font-black text-xl py-5 px-12 rounded-2xl flex items-center justify-center space-x-3 transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
                <RefreshCw size={28} className="group-hover:rotate-180 transition-transform duration-500" />
                <span>START OVER</span>
            </button>
        </div>
    </>
);

export default OrderSummary;
