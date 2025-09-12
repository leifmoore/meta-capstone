import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/cart-context.jsx';
import ItemCard from '@/components/ItemCard';

export default function CheckoutFormFlow() {
  const navigate = useNavigate();
  const { items, subtotalPence, clear } = useCart();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    deliveryInstructions: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const deliveryFeePence = 250; // £2.50

  const subtotal = useMemo(() => (subtotalPence ?? 0) / 100, [subtotalPence]);
  const delivery = useMemo(() => deliveryFeePence / 100, []);
  const total = useMemo(() => subtotal + delivery, [subtotal, delivery]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (!items.length) return;
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsProcessing(false);
    setStep(4);
    // clear cart on success after a short delay to let user read success
    setTimeout(() => clear(), 0);
  };

  const OrderSummary = () => (
    <div className="backdrop-blur-lg bg-black/5 border border-white/10 shadow-2xl rounded-3xl p-6">
      <h2 className="text-xl font-black text-[#ffe8b2] mb-4">Order Summary</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-white/75">
            <span>{item.quantity}x {item.title}</span>
            <span>£{((item.pricePence * item.quantity) / 100).toFixed(2)}</span>
          </div>
        ))}
        <div className="border-t border-white/20 pt-3">
          <div className="flex justify-between text-white/75">
            <span>Subtotal</span>
            <span>£{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-white/75">
            <span>Delivery</span>
            <span>£{delivery.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xl font-black text-[#ffe8b2] mt-2">
            <span>Total</span>
            <span>£{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen p-6 pb-32 lg:pb-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => (step === 1 ? navigate(-1) : setStep(step - 1))} className="text-white/75 hover:text-white" aria-label="Go back">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-3xl font-black text-[#ffe8b2]">Checkout</h1>
        </div>
        <p className="text-center text-white/70 mb-6">{step === 1 ? 'Step 1 of 3' : step === 2 ? 'Step 2 of 3' : step === 3 ? 'Step 3 of 3' : 'Success'}</p>

        {items.length === 0 && step !== 4 ? (
          <div className="backdrop-blur-lg bg-black/5 border border-white/10 shadow-2xl rounded-3xl p-6 text-white/75">
            Your cart is empty. Add some dishes from the menu to proceed.
          </div>
        ) : (
          <>
            {step === 1 && (
              <>
                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <ItemCard key={item.id} item={item} />
                  ))}
                </div>
                <OrderSummary />
                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="bg-gradient-to-r from-[#ffe8b2]/80 to-[#ffe8b2]/60 backdrop-blur-sm border border-[#ffe8b2]/30 rounded-3xl px-8 py-4 text-black font-black transition-all duration-300 hover:from-[#ffe8b2] hover:to-[#ffe8b2]/80 hover:shadow-lg hover:shadow-[#ffe8b2]/20 w-full"
                  >
                    Proceed to checkout
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <OrderSummary />
                <div className="backdrop-blur-lg bg-black/5 border border-white/10 shadow-2xl rounded-3xl p-6">
                  <h2 className="text-xl font-black text-[#ffe8b2] mb-4">Contact Information</h2>
                  <div className="space-y-4">
                    <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300" required />
                    <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300" required />
                    <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300" required />
                  </div>
                </div>
                <div className="backdrop-blur-lg bg-black/5 border border-white/10 shadow-2xl rounded-3xl p-6">
                  <h2 className="text-xl font-black text-[#ffe8b2] mb-4">Delivery Address</h2>
                  <div className="space-y-4">
                    <textarea name="address" placeholder="Full Address" value={formData.address} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300 min-h-[100px] resize-none" required />
                    <textarea name="deliveryInstructions" placeholder="Delivery Instructions (Optional)" value={formData.deliveryInstructions} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300 min-h-[80px] resize-none" />
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="rounded-3xl px-8 py-4 border border-white/20 text-white/80 hover:bg-white/5 w-full">Back</button>
                  <button type="button" onClick={() => setStep(3)} className="bg-gradient-to-r from-[#ffe8b2]/80 to-[#ffe8b2]/60 backdrop-blur-sm border border-[#ffe8b2]/30 rounded-3xl px-8 py-4 text-black font-black transition-all duration-300 hover:from-[#ffe8b2] hover:to-[#ffe8b2]/80 hover:shadow-lg hover:shadow-[#ffe8b2]/20 w-full">Continue to payment</button>
                </div>
              </>
            )}

            {step === 3 && (
              <form onSubmit={handlePay} className="space-y-6">
                <OrderSummary />
                <div className="backdrop-blur-lg bg-black/5 border border-white/10 shadow-2xl rounded-3xl p-6">
                  <h2 className="text-xl font-black text-[#ffe8b2] mb-4">Payment Information</h2>
                  <div className="space-y-4">
                    <input type="text" name="cardNumber" placeholder="Card Number" value={formData.cardNumber} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300" required />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" name="expiryDate" placeholder="MM/YY" value={formData.expiryDate} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300" required />
                      <input type="text" name="cvv" placeholder="CVV" value={formData.cvv} onChange={handleInputChange} className="w-full px-4 py-3 rounded-2xl backdrop-blur-sm bg-white/5 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#ffe8b2]/50 focus:bg-white/10 transition-all duration-300" required />
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex gap-3">
                  <button type="button" onClick={() => setStep(2)} className="rounded-3xl px-8 py-4 border border-white/20 text-white/80 hover:bg-white/5 w-full">Back</button>
                  <button type="submit" disabled={isProcessing} className="bg-gradient-to-r from-[#ffe8b2]/80 to-[#ffe8b2]/60 backdrop-blur-sm border border-[#ffe8b2]/30 rounded-3xl px-8 py-4 text-black font-black transition-all duration-300 hover:from-[#ffe8b2] hover:to-[#ffe8b2]/80 hover:shadow-lg hover:shadow-[#ffe8b2]/20 w-full disabled:opacity-50 disabled:cursor-not-allowed">
                    {isProcessing ? 'Processing Payment...' : `Pay £${total.toFixed(2)}`}
                  </button>
                </div>
              </form>
            )}

            {step === 4 && (
              <div className="backdrop-blur-lg bg-black/5 border border-white/10 shadow-2xl rounded-3xl p-6 text-white/90 space-y-2">
                <h2 className="text-2xl font-black text-[#ffe8b2]">Order Confirmed</h2>
                <p>Thanks, {formData.name || 'Guest'}! Your order is on its way.</p>
                <div>
                  <div className="font-semibold">Delivery to:</div>
                  <div className="text-white/75 whitespace-pre-line">{formData.address || 'Address not provided'}</div>
                </div>
                <div>
                  <div className="font-semibold">Summary:</div>
                  <div className="text-white/75">Total paid: £{total.toFixed(2)}</div>
                </div>
                <div className="mt-4">
                  <button onClick={() => navigate('/')} className="rounded-3xl px-6 py-3 border border-white/20 text-white/80 hover:bg-white/5">Back to home</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
