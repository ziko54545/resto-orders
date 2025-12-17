import React, { useState } from 'react';
import Header from './components/Header';
import SizeSelection from './components/SizeSelection';
import CrustSelection from './components/CrustSelection';
import ToppingsSelection from './components/ToppingsSelection';
import ServiceSelection from './components/ServiceSelection';
import OrderSummary from './components/OrderSummary';
import Footer from './components/Footer';

const ZikoPizzaSystem = () => {
  const [size, setSize] = useState('Medium');
  const [crustType, setCrustType] = useState('Regular Crust');
  const [toppings, setToppings] = useState({
    extraCheese: false,
    mushrooms: false,
    tomatoe: false,
    onion: false,
    olives: false,
    greenPeppers: false
  });
  const [whereToEat, setWhereToEat] = useState('Eat In');

  const prices = {
    size: { Small: 30, Medium: 40, Large: 50 },
    crust: { 'Regular Crust': 0, 'Thick Crust': 10 },
    topping: 5,
    whereToEat: { 'Eat In': 0, 'Take Out': 0 }
  };

  // Derived state for total price (replaces useEffect)
  const calculateTotal = () => {
    let price = prices.size[size] + prices.crust[crustType];
    const toppingCount = Object.values(toppings).filter(Boolean).length;
    price += toppingCount * prices.topping;
    return price;
  };

  const totalPrice = calculateTotal();

  const handleToppingChange = (topping) => {
    setToppings(prev => ({ ...prev, [topping]: !prev[topping] }));
  };

  const handleOrderPizza = () => {
    const order = {
      size,
      crustType,
      toppings: Object.keys(toppings).filter(key => toppings[key]),
      whereToEat,
      totalPrice
    };
    alert(`🍕 Order Confirmed!\n\nSize: ${size}\nCrust: ${crustType}\nToppings: ${order.toppings.join(', ') || 'None'}\nService: ${whereToEat}\nTotal: $${totalPrice}\n\nThank you for choosing Ziko Pizza!`);
  };

  const handleResetForm = () => {
    setSize('Medium');
    setCrustType('Regular Crust');
    setToppings({
      extraCheese: false,
      mushrooms: false,
      tomatoe: false,
      onion: false,
      olives: false,
      greenPeppers: false
    });
    setWhereToEat('Eat In');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900 p-4 sm:p-8">
      {/* Brand Header */}
      <Header />

      {/* Main Order Card */}
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Section Header */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 text-white py-6 px-8">
          <h2 className="text-3xl sm:text-4xl font-black text-center tracking-wide">
            BUILD YOUR PERFECT PIZZA
          </h2>
        </div>

        <div className="p-6 sm:p-10 bg-gradient-to-b from-orange-50 to-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <SizeSelection size={size} setSize={setSize} prices={prices.size} />
              <CrustSelection crustType={crustType} setCrustType={setCrustType} prices={prices.crust} />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <ToppingsSelection
                toppings={toppings}
                handleToppingChange={handleToppingChange}
                price={prices.topping}
              />
              <ServiceSelection whereToEat={whereToEat} setWhereToEat={setWhereToEat} />
            </div>
          </div>

          <OrderSummary
            totalPrice={totalPrice}
            handleOrderPizza={handleOrderPizza}
            handleResetForm={handleResetForm}
          />

          <Footer />
        </div>
      </div>
    </div>
  );
};

export default ZikoPizzaSystem;