import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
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

const Products = ({ cartCount }) => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All')
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [hovered, setHovered] = useState(null)

  const filtered = products.filter(p => {
    const matchCategory = selectedCategory === 'All' || p.category === selectedCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar cartCount={cartCount} />

      <div style={{ padding: '40px 32px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: '800',
            color: '#fff',
            marginBottom: '8px',
          }}>
            Our <span style={{
              background: 'linear-gradient(135deg, #7c3aed, #d4af37)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Collection</span>
          </h1>
          <p style={{ color: '#666', fontSize: '15px' }}>
            {filtered.length} premium products found
          </p>
        </div>

        {/* Search + Filter */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '40px',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ position: 'relative' }}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Search products..."
              style={{
                padding: '12px 20px',
                background: '#ffffff08',
                border: '1px solid #ffffff20',
                borderRadius: '12px',
                color: '#fff',
                fontSize: '14px',
                outline: 'none',
                width: '280px',
              }}
            />
          </div>
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat.name)}
              style={{
                padding: '12px 20px',
                background: selectedCategory === cat.name
                  ? 'linear-gradient(135deg, #7c3aed, #9f5aff)'
                  : '#ffffff06',
                border: selectedCategory === cat.name ? 'none' : '1px solid #ffffff15',
                borderRadius: '12px',
                color: selectedCategory === cat.name ? '#fff' : '#888',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: selectedCategory === cat.name ? '0 4px 20px #7c3aed40' : 'none',
                fontWeight: selectedCategory === cat.name ? '600' : '400',
              }}>
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px',
        }}>
          {filtered.map((product, i) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: hovered === i ? 'linear-gradient(135deg, #1a0a2e, #0a0a1a)' : '#ffffff06',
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
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  background: '#000000aa',
                  color: '#d4af37',
                  fontSize: '10px',
                  padding: '4px 10px',
                  borderRadius: '99px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}>
                  {product.category}
                </div>
              </div>
              <div style={{ padding: '16px' }}>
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

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px', color: '#666' }}>
            <p style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</p>
            <p style={{ fontSize: '18px' }}>No products found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products