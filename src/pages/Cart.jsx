import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

const Cart = ({ cart, setCart, cartCount }) => {
  const navigate = useNavigate()

  const updateQty = (id, change) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, qty: item.qty + change } : item
    ).filter(item => item.qty > 0))
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar cartCount={cartCount} />

      <div style={{ padding: '40px 32px', maxWidth: '900px', margin: '0 auto' }}>

        <h1 style={{
          fontSize: '42px',
          fontWeight: '800',
          color: '#fff',
          marginBottom: '8px',
        }}>
          Your <span style={{
            background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Cart</span>
        </h1>
        <p style={{ color: '#666', marginBottom: '40px', fontSize: '15px' }}>
          {totalItems} items in your cart
        </p>

        {cart.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px',
            background: '#ffffff06',
            border: '1px solid #ffffff10',
            borderRadius: '24px',
          }}>
            <p style={{ fontSize: '64px', marginBottom: '16px' }}>🛒</p>
            <p style={{ fontSize: '24px', color: '#fff', fontWeight: '600', marginBottom: '8px' }}>
              Your cart is empty!
            </p>
            <p style={{ color: '#666', marginBottom: '32px' }}>
              Discover our premium collection
            </p>
            <button
              onClick={() => navigate('/products')}
              onMouseEnter={e => e.target.style.boxShadow = '0 20px 40px #7c3aed50'}
              onMouseLeave={e => e.target.style.boxShadow = '0 8px 20px #7c3aed30'}
              style={{
                padding: '14px 36px',
                background: 'linear-gradient(135deg, #7c3aed, #9f5aff)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: '600',
                boxShadow: '0 8px 20px #7c3aed30',
                transition: 'all 0.3s ease',
              }}>
              Start Shopping →
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>

            {/* Cart Items */}
            <div style={{ flex: 1 }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  background: '#ffffff06',
                  border: '1px solid #ffffff10',
                  borderRadius: '16px',
                  padding: '20px',
                  marginBottom: '16px',
                  transition: 'all 0.3s ease',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.border = '1px solid #d4af3750'
                    e.currentTarget.style.background = '#1a0a2e'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.border = '1px solid #ffffff10'
                    e.currentTarget.style.background = '#ffffff06'
                  }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '90px',
                      height: '90px',
                      objectFit: 'cover',
                      borderRadius: '12px',
                      border: '1px solid #ffffff15',
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '16px', color: '#fff', fontWeight: '600', marginBottom: '4px' }}>
                      {item.name}
                    </p>
                    <p style={{ fontSize: '12px', color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {item.category}
                    </p>
                  </div>

                  {/* Qty controls */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    background: '#ffffff08',
                    borderRadius: '10px',
                    padding: '4px',
                  }}>
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      style={{
                        width: '36px', height: '36px',
                        background: '#ffffff10',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '20px',
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.background = '#ff444420'}
                      onMouseLeave={e => e.target.style.background = '#ffffff10'}>
                      −
                    </button>
                    <span style={{
                      color: '#fff',
                      fontSize: '18px',
                      minWidth: '24px',
                      textAlign: 'center',
                      fontWeight: '600',
                    }}>
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      style={{
                        width: '36px', height: '36px',
                        background: '#ffffff10',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff',
                        fontSize: '20px',
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.background = '#7c3aed40'}
                      onMouseLeave={e => e.target.style.background = '#ffffff10'}>
                      +
                    </button>
                  </div>

                  <p style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    minWidth: '90px',
                    textAlign: 'right',
                  }}>
                    ₹{item.price * item.qty}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{
              width: '320px',
              background: '#ffffff06',
              border: '1px solid #ffffff10',
              borderRadius: '20px',
              padding: '28px',
              position: 'sticky',
              top: '100px',
            }}>
              <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#fff', marginBottom: '24px' }}>
                Order Summary
              </h2>

              <div style={{ borderBottom: '1px solid #ffffff10', paddingBottom: '16px', marginBottom: '16px' }}>
                {cart.map(item => (
                  <div key={item.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}>
                    <span style={{ color: '#888', fontSize: '14px' }}>{item.name} x{item.qty}</span>
                    <span style={{ color: '#fff', fontSize: '14px' }}>₹{item.price * item.qty}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#888' }}>Subtotal</span>
                <span style={{ color: '#fff' }}>₹{total}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: '#888' }}>Delivery</span>
                <span style={{ color: '#22c55e' }}>Free</span>
              </div>

              <div style={{
                borderTop: '1px solid #ffffff10',
                paddingTop: '16px',
                marginTop: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '24px',
              }}>
                <span style={{ color: '#fff', fontSize: '18px', fontWeight: '700' }}>Total</span>
                <span style={{
                  fontSize: '24px',
                  fontWeight: '800',
                  background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>₹{total}</span>
              </div>

              <button
                onMouseEnter={e => e.target.style.boxShadow = '0 20px 40px #7c3aed50'}
                onMouseLeave={e => e.target.style.boxShadow = '0 8px 20px #7c3aed30'}
                style={{
                  width: '100%',
                  padding: '16px',
                  background: 'linear-gradient(135deg, #7c3aed, #9f5aff)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '700',
                  boxShadow: '0 8px 20px #7c3aed30',
                  transition: 'all 0.3s ease',
                  marginBottom: '12px',
                }}>
                Proceed to Checkout →
              </button>

              <button
                onClick={() => navigate('/products')}
                onMouseEnter={e => { e.target.style.borderColor = '#d4af37'; e.target.style.color = '#d4af37' }}
                onMouseLeave={e => { e.target.style.borderColor = '#ffffff20'; e.target.style.color = '#888' }}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: 'transparent',
                  color: '#888',
                  border: '1px solid #ffffff20',
                  borderRadius: '12px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}>
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart