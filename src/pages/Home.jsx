import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import products from '../data/products'

const categories = [
  { name: 'All', icon: '✨' },
  { name: 'Electronics', icon: '⚡' },
  { name: 'Fashion', icon: '👗' },
  { name: 'Beauty', icon: '💄' },
  { name: 'Sports', icon: '🏆' },
  { name: 'Home', icon: '🏠' },
]

const Home = ({ cartCount }) => {
  const navigate = useNavigate()
  const [hovered, setHovered] = useState(null)
  const [catHovered, setCatHovered] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setVisible(true), 100)
  }, [])

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', overflow: 'hidden' }}>
      <Navbar cartCount={cartCount} />

      {/* Hero */}
      <div style={{
        position: 'relative',
        textAlign: 'center',
        padding: '100px 32px 80px',
        background: 'radial-gradient(ellipse at 50% 0%, #2d1b6930 0%, transparent 70%)',
        overflow: 'hidden',
      }}>
        {/* Floating orbs */}
        <div style={{
          position: 'absolute', top: '10%', left: '10%',
          width: '300px', height: '300px',
          background: 'radial-gradient(circle, #7c3aed15, transparent)',
          borderRadius: '50%',
          animation: 'float 6s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: '20%', right: '10%',
          width: '200px', height: '200px',
          background: 'radial-gradient(circle, #d4af3715, transparent)',
          borderRadius: '50%',
          animation: 'float 8s ease-in-out infinite reverse',
          pointerEvents: 'none',
        }} />

        <div style={{
          display: 'inline-block',
          padding: '6px 20px',
          background: 'linear-gradient(135deg, #7c3aed20, #d4af3720)',
          border: '1px solid #d4af3750',
          borderRadius: '99px',
          color: '#d4af37',
          fontSize: '13px',
          marginBottom: '24px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease',
        }}>
          ✨ Premium AI Shopping Experience
        </div>

        <h1 style={{
          fontSize: '64px',
          fontWeight: '800',
          color: '#fff',
          lineHeight: '1.1',
          marginBottom: '24px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.2s',
        }}>
          Shop Smarter<br />
          with <span style={{
            background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>AI Power</span>
        </h1>

        <p style={{
          color: '#888',
          fontSize: '18px',
          maxWidth: '500px',
          margin: '0 auto 40px',
          lineHeight: '1.7',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.4s',
        }}>
          Discover luxury products curated just for you — powered by cutting-edge AI
        </p>

        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease 0.6s',
        }}>
          <button
            onClick={() => navigate('/products')}
            onMouseEnter={e => {
              e.target.style.transform = 'translateY(-3px) scale(1.05)'
              e.target.style.boxShadow = '0 20px 40px #7c3aed50'
            }}
            onMouseLeave={e => {
              e.target.style.transform = 'translateY(0) scale(1)'
              e.target.style.boxShadow = '0 8px 20px #7c3aed30'
            }}
            style={{
              padding: '16px 40px',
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
            Shop Now →
          </button>
          <button
            onClick={() => navigate('/products')}
            onMouseEnter={e => {
              e.target.style.borderColor = '#d4af37'
              e.target.style.color = '#d4af37'
              e.target.style.transform = 'translateY(-3px)'
            }}
            onMouseLeave={e => {
              e.target.style.borderColor = '#ffffff30'
              e.target.style.color = '#fff'
              e.target.style.transform = 'translateY(0)'
            }}
            style={{
              padding: '16px 40px',
              background: 'transparent',
              color: '#fff',
              border: '1px solid #ffffff30',
              borderRadius: '12px',
              fontSize: '16px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s ease',
            }}>
            View Collection
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '60px',
        padding: '40px 32px',
        borderTop: '1px solid #ffffff08',
        borderBottom: '1px solid #ffffff08',
        background: '#ffffff03',
      }}>
        {[
          { val: '50K+', label: 'Happy Customers' },
          { val: '1000+', label: 'Premium Products' },
          { val: '4.9★', label: 'Average Rating' },
          { val: '24/7', label: 'AI Support' },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <p style={{
              fontSize: '28px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: '0 0 4px',
            }}>{stat.val}</p>
            <p style={{ fontSize: '13px', color: '#666' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div style={{ padding: '60px 32px' }}>
        <h2 style={{
          fontSize: '32px',
          fontWeight: '700',
          color: '#fff',
          marginBottom: '8px',
          textAlign: 'center',
        }}>
          Shop by <span style={{
            background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Category</span>
        </h2>
        <p style={{ color: '#666', textAlign: 'center', marginBottom: '40px' }}>Find exactly what you're looking for</p>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => navigate(cat.name === 'All' ? '/products' : `/products?category=${cat.name}`)}
              onMouseEnter={() => setCatHovered(i)}
              onMouseLeave={() => setCatHovered(null)}
              style={{
                padding: '14px 28px',
                background: catHovered === i ? 'linear-gradient(135deg, #7c3aed20, #d4af3720)' : '#ffffff06',
                border: catHovered === i ? '1px solid #d4af37' : '1px solid #ffffff15',
                borderRadius: '12px',
                color: catHovered === i ? '#d4af37' : '#ccc',
                fontSize: '15px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: catHovered === i ? 'translateY(-4px)' : 'translateY(0)',
                boxShadow: catHovered === i ? '0 8px 20px #d4af3720' : 'none',
              }}>
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ padding: '0 32px 80px' }}>
        <h2 style={{
          fontSize: '32px',
          fontWeight: '700',
          color: '#fff',
          marginBottom: '8px',
          textAlign: 'center',
        }}>
          Featured <span style={{
            background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Products</span>
        </h2>
        <p style={{ color: '#666', textAlign: 'center', marginBottom: '40px' }}>Handpicked premium collection just for you</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
          {products.slice(0, 8).map((product, i) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === i
                  ? 'linear-gradient(135deg, #1a0a2e, #0a0a1a)'
                  : '#ffffff06',
                border: hovered === i ? '1px solid #d4af37' : '1px solid #ffffff10',
                borderRadius: '16px',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.4s ease',
                transform: hovered === i ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                boxShadow: hovered === i ? '0 20px 60px #7c3aed30, 0 0 0 1px #d4af3720' : 'none',
              }}>
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                    transform: hovered === i ? 'scale(1.1)' : 'scale(1)',
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
                  color: '#fff',
                  fontSize: '11px',
                  padding: '4px 10px',
                  borderRadius: '99px',
                  fontWeight: '600',
                }}>
                  ⭐ {product.rating}
                </div>
              </div>
              <div style={{ padding: '16px' }}>
                <p style={{ fontSize: '11px', color: '#d4af37', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  {product.category}
                </p>
                <p style={{ fontSize: '15px', color: '#fff', fontWeight: '600', marginBottom: '10px' }}>
                  {product.name}
                </p>
                <p style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  ₹{product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button
            onClick={() => navigate('/products')}
            onMouseEnter={e => {
              e.target.style.background = 'linear-gradient(135deg, #7c3aed, #d4af37)'
              e.target.style.color = '#fff'
              e.target.style.borderColor = 'transparent'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'transparent'
              e.target.style.color = '#d4af37'
              e.target.style.borderColor = '#d4af37'
            }}
            style={{
              padding: '14px 40px',
              background: 'transparent',
              color: '#d4af37',
              border: '1px solid #d4af37',
              borderRadius: '12px',
              fontSize: '15px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s ease',
            }}>
            View All Products →
          </button>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center',
        padding: '32px',
        borderTop: '1px solid #ffffff08',
        color: '#444',
        fontSize: '13px',
        background: '#ffffff03',
      }}>
        <span style={{
          background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: '600',
        }}>ShopMind AI</span> © 2025 — All rights reserved
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  )
}

export default Home