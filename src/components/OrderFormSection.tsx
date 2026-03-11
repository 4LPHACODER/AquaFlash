import React, { useState, Component } from 'react';
import { motion } from 'framer-motion';
import { CheckIcon, MinusIcon, PlusIcon, SendIcon } from 'lucide-react';
export function OrderFormSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [address, setAddress] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const unitPrice = 2999;
  const total = quantity * unitPrice;
  const formatPrice = (num: number) => {
    return num.toLocaleString('en-PH');
  };
  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `AquaFlash Order - ${fullName || 'New Customer'}`;
    const body = `=== AquaFlash Order ===

Name: ${fullName}
Email: ${email}
Contact: ${contactNumber}
Delivery Address: ${address}

Product: AquaFlash Complete Kit
Quantity: ${quantity}
Unit Price: ₱2,999
Total: ₱${formatPrice(total)}

Notes: ${notes || 'None'}
`;
    const mailtoLink = `mailto:michaela122307@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };
  const inputClasses =
  'w-full bg-deep-navy/50 border border-cyan-accent/20 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-accent focus:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all duration-300';
  const labelClasses = 'block text-sm text-gray-400 font-medium mb-2';
  return (
    <section className="py-24 relative bg-navy overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[600px] bg-cyan-accent/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}>

          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Place Your Order</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Fill in your details and we'll process your AquaFlash order
          </p>
        </motion.div>

        <motion.div
          className="max-w-5xl mx-auto glass-strong rounded-3xl overflow-hidden"
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.6
          }}>

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* LEFT COLUMN - Product Summary */}
            <div className="p-8 md:p-10 bg-navy-light/30 border-b lg:border-b-0 lg:border-r border-cyan-accent/10">
              <div className="rounded-2xl overflow-hidden border border-cyan-accent/20 mb-8 aspect-video relative group">
                <div className="absolute inset-0 bg-cyan-accent/10 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                <img
                  src="/IoT_AquaSure.jpg"
                  alt="AquaFlash Complete Kit"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />

              </div>

              <h3 className="font-heading text-2xl font-bold text-white mb-2">
                AquaFlash Complete Kit
              </h3>
              <div className="mb-6">
                <span className="font-heading text-3xl font-black gradient-text">
                  ₱2,999
                </span>
                <span className="text-gray-400 ml-2">/ unit</span>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4">
                  Includes:
                </p>
                {[
                'Smart watering device',
                'Water pump module',
                'Moisture sensor',
                'Tubing & accessories'].
                map((item, i) =>
                <div
                  key={i}
                  className="flex items-center gap-3 text-gray-300">

                    <div className="shrink-0 w-5 h-5 rounded-full bg-green-accent/20 flex items-center justify-center">
                      <CheckIcon className="w-3 h-3 text-green-accent" />
                    </div>
                    <span className="text-sm">{item}</span>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN - Form */}
            <div className="p-8 md:p-10">
              <form onSubmit={handleOrder} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className={labelClasses}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Juan Dela Cruz"
                      className={inputClasses}
                      required />

                  </div>
                  <div>
                    <label htmlFor="contactNumber" className={labelClasses}>
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      id="contactNumber"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="+63 912 345 6789"
                      className={inputClasses}
                      required />

                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClasses}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className={inputClasses}
                    required />

                </div>

                <div>
                  <label htmlFor="address" className={labelClasses}>
                    Delivery Address
                  </label>
                  <textarea
                    id="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Complete delivery address"
                    rows={3}
                    className={`${inputClasses} resize-none`}
                    required />

                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <label className={labelClasses}>Quantity</label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-lg glass flex items-center justify-center text-cyan-accent hover:bg-cyan-accent/20 transition-colors"
                        aria-label="Decrease quantity">

                        <MinusIcon className="w-5 h-5" />
                      </button>
                      <div className="w-16 text-center font-heading text-xl text-white font-bold">
                        {quantity}
                      </div>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-lg glass flex items-center justify-center text-cyan-accent hover:bg-cyan-accent/20 transition-colors"
                        aria-label="Increase quantity">

                        <PlusIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className={labelClasses}>
                    Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special instructions"
                    rows={2}
                    className={`${inputClasses} resize-none`} />

                </div>

                <div className="border-t border-cyan-accent/20 my-6 pt-6">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-gray-300">
                      AquaFlash × {quantity}
                    </span>
                    <span className="font-heading text-2xl font-bold gradient-text">
                      ₱{formatPrice(total)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-cyan-accent to-green-accent text-deep-navy font-heading font-bold text-lg hover:scale-[1.02] transition-transform duration-300 glow-cyan">

                    <SendIcon className="w-5 h-5" />
                    Send Order
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}