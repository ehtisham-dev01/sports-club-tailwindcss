import { useState } from 'react'
import { Link } from 'react-router-dom'

interface CartItem {
  id: string
  category: string
  badgeClass: string
  name: string
  desc: string
  size: string
  color: string
  img: string
  price: number
  qty: number
}

const SHIPPING = 8.99
const TAX_RATE = 0.08
const PROMO_CODE = 'LUXURY10'

const initialItems: CartItem[] = [
  { id: 'item-1', category: 'Football', badgeClass: 'bg-zinc-800 text-zinc-300', name: 'Professional Football Kit', desc: 'Premium quality jersey, shorts, and socks set for competitive play.', size: 'Size: Medium', color: 'Color: Gold/Black', img: '/images/image1.png', price: 145.99, qty: 1 },
  { id: 'item-2', category: 'Tennis', badgeClass: 'bg-zinc-800 text-zinc-300', name: 'Tennis Racket Pro Elite', desc: 'Carbon fiber frame, perfect balance for advanced players at all court types.', size: 'Grip: 4¼', color: 'Weight: 285g', img: '/images/image2.png', price: 289.99, qty: 2 },
  { id: 'item-3', category: 'Gym', badgeClass: 'bg-zinc-800 text-zinc-300', name: 'Premium Training Gloves', desc: 'Anti-slip grip, wrist support, breathable material for intense workouts.', size: 'Size: Large', color: 'Color: Black/Gold', img: '/images/image3.png', price: 54.99, qty: 1 },
]

const recItems = [
  { name: 'Elite Cricket Bat', price: 165.00, img: '/images/image1.png', badge: 'bg-zinc-800 text-zinc-300', category: 'Cricket' },
  { name: 'Luxury Leather Duffel', price: 139.99, img: '/images/image2.png', badge: 'bg-zinc-800 text-zinc-300', category: 'Accessories' },
  { name: 'Signature Basketball', price: 82.99, img: '/images/image3.png', badge: 'bg-zinc-800 text-zinc-300', category: 'Basketball' },
]

function Cart() {
  const [items, setItems] = useState<CartItem[]>(initialItems)
  const [promoInput, setPromoInput] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoMsg, setPromoMsg] = useState({ text: '', type: '' })

  const changeQty = (id: string, delta: number) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ))
  }

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id))
  }

  const clearCart = () => setItems([])

  const addToCart = (name: string, price: number, img: string, category: string, badge: string) => {
    const id = 'item-rec-' + Date.now()
    setItems(prev => [...prev, { id, category, badgeClass: badge, name, desc: 'Premium sports equipment.', size: '', color: '', img, price, qty: 1 }])
  }

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === PROMO_CODE) {
      setPromoApplied(true)
      setPromoMsg({ text: '✅ 10% discount applied!', type: 'success' })
    } else {
      setPromoMsg({ text: '❌ Invalid promo code.', type: 'error' })
    }
  }

  const checkout = () => {
    if (items.length === 0) { alert('Your cart is empty!'); return }
    alert('🎉 Order placed successfully! Thank you for shopping with Luxury Sports Club.')
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = promoApplied ? subtotal * 0.10 : 0
  const afterDiscount = subtotal - discount
  const tax = afterDiscount * TAX_RATE
  const grandTotal = items.length > 0 ? afterDiscount + SHIPPING + tax : 0

  return (
    <div className="bg-zinc-950 min-h-[calc(100vh-200px)] text-zinc-100 pb-20">
      {/* PAGE HEADER */}
      <div className="bg-zinc-900 border-b border-zinc-800 py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <nav className="text-sm text-zinc-400 mb-4 flex gap-2 font-semibold uppercase tracking-wider">
              <Link to="/" className="hover:text-yellow-500 transition-colors">Home</Link><span>›</span>
              <Link to="/services" className="hover:text-yellow-500 transition-colors">Shop</Link><span>›</span>
              <span className="text-yellow-500">Cart</span>
            </nav>
            <h1 className="text-3xl md:text-5xl font-bold">Your <span className="text-yellow-500">Shopping Cart</span></h1>
            <p className="text-zinc-400 mt-2">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
          </div>
          <div className="text-5xl text-yellow-500 opacity-20 hidden md:block">🛒</div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row gap-12">
        {/* CART ITEMS */}
        <section className="flex-grow">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-zinc-800">
            <h2 className="text-2xl font-bold">Cart Items</h2>
            <button className="text-sm text-zinc-400 hover:text-red-500 transition-colors font-semibold uppercase tracking-wider" onClick={clearCart}>🗑 Clear All</button>
          </div>

          {items.length === 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center shadow-lg">
              <div className="text-6xl mb-6 opacity-50">🛒</div>
              <h3 className="text-2xl font-bold mb-4">Your cart is empty</h3>
              <p className="text-zinc-400 mb-8">Browse our elite sports equipment and add items to your cart.</p>
              <Link to="/services" className="inline-block px-8 py-3 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-bold rounded transition-colors uppercase tracking-widest shadow-lg">Continue Shopping</Link>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map(item => (
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-stretch shadow-lg" key={item.id}>
                  <div className="w-32 h-32 flex-shrink-0 bg-zinc-800 rounded-lg overflow-hidden border border-zinc-700/50">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover mix-blend-overlay" />
                  </div>
                  <div className="flex-grow flex flex-col justify-center text-center sm:text-left">
                    <span className={`inline-block px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider mb-2 w-max mx-auto sm:mx-0 ${item.badgeClass}`}>{item.category}</span>
                    <h3 className="text-lg font-bold text-zinc-100 mb-1">{item.name}</h3>
                    <p className="text-sm text-zinc-400 mb-3">{item.desc}</p>
                    <div className="text-xs text-zinc-500 font-semibold flex gap-4 justify-center sm:justify-start">
                      {item.size && <span>{item.size}</span>}
                      {item.color && <span>{item.color}</span>}
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end justify-between gap-4 w-full sm:w-auto">
                    <button className="text-zinc-500 hover:text-red-500 self-end text-xl hidden sm:block transition-colors" onClick={() => removeItem(item.id)}>✕</button>
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full">
                      <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-sm">
                        <button className="px-4 py-2 text-zinc-400 hover:text-yellow-500 hover:bg-zinc-800 transition-colors" onClick={() => changeQty(item.id, -1)}>−</button>
                        <span className="px-4 py-2 font-bold min-w-[3rem] text-center">{item.qty}</span>
                        <button className="px-4 py-2 text-zinc-400 hover:text-yellow-500 hover:bg-zinc-800 transition-colors" onClick={() => changeQty(item.id, 1)}>+</button>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-zinc-500 line-through">${item.price.toFixed(2)}</div>
                        <div className="text-xl font-black text-yellow-500">${(item.price * item.qty).toFixed(2)}</div>
                      </div>
                    </div>
                    <button className="text-zinc-500 hover:text-red-500 text-sm sm:hidden mt-2 border border-zinc-800 py-2 rounded uppercase font-bold" onClick={() => removeItem(item.id)}>Remove Item</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8">
            <Link to="/services" className="text-zinc-400 hover:text-yellow-500 font-bold uppercase tracking-wider text-sm transition-colors">← Continue Shopping</Link>
          </div>
        </section>

        {/* ORDER SUMMARY */}
        <aside className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-xl sticky top-28">
            <h2 className="text-2xl font-bold mb-8 border-b border-zinc-800 pb-4">Order Summary</h2>
            
            <div className="mb-8">
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Promo Code</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="LUXURY10" 
                  className="flex-grow bg-zinc-950 border border-zinc-800 rounded-sm px-4 py-3 text-zinc-100 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 uppercase transition-all"
                  value={promoInput} 
                  onChange={e => setPromoInput(e.target.value)} 
                />
                <button 
                  className="bg-zinc-800 hover:bg-yellow-600 text-zinc-300 hover:text-zinc-950 font-bold px-6 rounded-sm uppercase text-sm tracking-wider transition-colors border border-zinc-700 hover:border-yellow-600"
                  onClick={applyPromo}
                >
                  Apply
                </button>
              </div>
              {promoMsg.text && (
                <div className={`mt-3 text-sm font-semibold ${promoMsg.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                  {promoMsg.text}
                </div>
              )}
            </div>
            
            <div className="space-y-4 mb-8 text-sm font-semibold text-zinc-300">
              <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              {promoApplied && (
                <div className="flex justify-between text-green-500">
                  <span>Discount (10%)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between"><span>Shipping</span><span>${items.length > 0 ? SHIPPING.toFixed(2) : '0.00'}</span></div>
              <div className="flex justify-between"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            </div>
            
            <div className="flex justify-between items-center border-t border-zinc-800 pt-6 mb-8">
              <span className="text-lg font-bold">Grand Total</span>
              <span className="text-3xl font-black text-yellow-500">${grandTotal.toFixed(2)}</span>
            </div>
            
            <button 
              className="w-full py-4 bg-yellow-600 hover:bg-yellow-500 text-zinc-950 font-black rounded-sm transition-colors uppercase tracking-widest text-lg shadow-lg hover:shadow-yellow-600/20 mb-4"
              onClick={checkout}
            >
              🔒 Proceed to Checkout
            </button>
            <p className="text-center text-xs text-zinc-500 font-semibold mb-6">🛡️ Secure checkout — SSL encrypted</p>
            
            <div className="flex flex-col items-center border-t border-zinc-800 pt-6">
              <div className="flex gap-4 text-2xl mb-2 opacity-70">
                <span>💳</span><span>🏦</span><span>📱</span>
              </div>
              <small className="text-zinc-500 font-medium">We accept all major payment methods</small>
            </div>
          </div>
        </aside>
      </main>

      {/* RECOMMENDED */}
      <section className="bg-zinc-900 border-t border-zinc-800 py-20 px-6 md:px-12 mt-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center md:text-left">You May Also <span className="text-yellow-500">Like</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {recItems.map((r, i) => (
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform shadow-lg" key={i}>
                <div className="h-48 bg-zinc-800 relative">
                  <img src={r.img} alt={r.name} className="w-full h-full object-cover mix-blend-overlay" />
                  <span className={`absolute top-4 left-4 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm ${r.badge}`}>{r.category}</span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-lg font-bold mb-4 flex-grow">{r.name}</h4>
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xl font-black text-yellow-500">${r.price.toFixed(2)}</span>
                    <button 
                      className="text-xs font-bold uppercase tracking-widest bg-zinc-800 hover:bg-yellow-600 text-zinc-300 hover:text-zinc-950 px-4 py-2 rounded-sm transition-colors border border-zinc-700 hover:border-yellow-600"
                      onClick={() => addToCart(r.name, r.price, r.img, r.category, r.badge)}
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Cart
