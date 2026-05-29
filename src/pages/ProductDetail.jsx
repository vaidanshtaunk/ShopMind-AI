import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import products from '../data/products'

const ProductDetail = ({ addToCart, cartCount }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => p.id === parseInt(id))
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)

  if (!product) return (
    <div style={{ color: '#fff', padding: '50px', textAlign: 'center', background: '#0a0a0a', minHeight: '100vh' }}>
      Product not found!
    </div>
  )

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar cartCount={cartCount} />

      <div style={{ padding: '40px 32px', maxWidth: '1000px', margin: '0 auto' }}>

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          onMouseEnter={e => { e.target.style.borderColor = '#d4af37'; e.target.style.color = '#d4af37' }}
          onMouseLeave={e => { e.target.style.borderColor = '#ffffff20'; e.target.style.color = '#aaa' }}
          style={{
            background: 'transparent',
            border: '1px solid #ffffff20',
            color: '#aaa',
            padding: '10px 20px',
            borderRadius: '10px',
            cursor: 'pointer',
            marginBottom: '40px',
            fontSize: '14px',
            transition: 'all 0.3s ease',
          }}>
          ← Back
        </button>

        <div style={{ display: 'flex', gap: '48px' }}>

          {/* Image */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              inset: '-2px',
              background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
              borderRadius: '18px',
              zIndex: 0,
            }} />
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '420px',
                height: '420px',
                objectFit: 'cover',
                borderRadius: '16px',
                position: 'relative',
                zIndex: 1,
              }}
            />
          </div>

          {/* Details */}
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <span style={{
                fontSize: '11px',
                padding: '4px 14px',
                background: '#7c3aed20',
                border: '1px solid #7c3aed50',
                borderRadius: '99px',
                color: '#a78bfa',
                textTransform: 'uppercase',
                letterSpacing: '1px',
              }}>
                {product.category}
              </span>
              <span style={{
                fontSize: '11px',
                padding: '4px 14px',
                background: '#d4af3720',
                border: '1px solid #d4af3750',
                borderRadius: '99px',
                color: '#d4af37',
              }}>
                ⭐ {product.rating} / 5.0
              </span>
            </div>

            <h1 style={{
              fontSize: '36px',
              fontWeight: '800',
              color: '#fff',
              marginBottom: '16px',
              lineHeight: '1.2',
            }}>
              {product.name}
            </h1>

            <p style={{
              fontSize: '42px',
              fontWeight: '800',
              background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '24px',
            }}>
              ₹{product.price * qty}
            </p>

            <p style={{ color: '#666', fontSize: '15px', lineHeight: '1.8', marginBottom: '32px' }}>
              Premium quality {product.name.toLowerCase()} — crafted for everyday use.
              Experience the perfect blend of style and functionality. Every detail
              has been carefully considered to bring you the best experience.
            </p>

            {/* Quantity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <span style={{ color: '#888', fontSize: '14px' }}>Quantity:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#ffffff08', borderRadius: '10px', padding: '4px' }}>
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  style={{
                    width: '36px', height: '36px',
                    background: '#ffffff10',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '20px',
                    cursor: 'pointer',
                  }}>−</button>
                <span style={{ color: '#fff', fontSize: '18px', minWidth: '24px', textAlign: 'center', fontWeight: '600' }}>{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  style={{
                    width: '36px', height: '36px',
                    background: '#ffffff10',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '20px',
                    cursor: 'pointer',
                  }}>+</button>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleAddToCart}
                onMouseEnter={e => !added && (e.target.style.boxShadow = '0 20px 40px #7c3aed50')}
                onMouseLeave={e => e.target.style.boxShadow = '0 8px 20px #7c3aed30'}
                style={{
                  padding: '16px 36px',
                  background: added
                    ? 'linear-gradient(135deg, #16a34a, #22c55e)'
                    : 'linear-gradient(135deg, #7c3aed, #9f5aff)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  boxShadow: '0 8px 20px #7c3aed30',
                  transition: 'all 0.3s ease',
                }}>
                {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
              </button>

              <button
                onClick={() => navigate('/products')}
                onMouseEnter={e => { e.target.style.borderColor = '#d4af37'; e.target.style.color = '#d4af37' }}
                onMouseLeave={e => { e.target.style.borderColor = '#ffffff30'; e.target.style.color = '#fff' }}
                style={{
                  padding: '16px 36px',
                  background: 'transparent',
                  color: '#fff',
                  border: '1px solid #ffffff30',
                  borderRadius: '12px',
                  fontSize: '16px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                }}>
                Continue Shopping
              </button>
            </div>

            {/* Features */}
            <div style={{ display: 'flex', gap: '20px', marginTop: '32px' }}>
              {['Free Delivery', 'Easy Returns', '1 Year Warranty'].map((f, i) => (
                <div key={i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#666',
                  fontSize: '13px',
                }}>
                  <span style={{ color: '#d4af37' }}>✓</span> {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ marginTop: '80px' }}>
            <h2 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#fff',
              marginBottom: '24px',
            }}>
              Related <span style={{
                background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>Products</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
              {related.map((p, i) => (
                <div
                  key={p.id}
                  onClick={() => navigate(`/product/${p.id}`)}
                  style={{
                    background: '#ffffff06',
                    border: '1px solid #ffffff10',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.border = '1px solid #d4af37'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.border = '1px solid #ffffff10'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                  <div style={{ padding: '12px' }}>
                    <p style={{ fontSize: '14px', color: '#fff', fontWeight: '500', marginBottom: '6px' }}>{p.name}</p>
                    <p style={{
                      fontSize: '16px', fontWeight: '700',
                      background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>₹{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetail