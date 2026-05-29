import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ cartCount = 0 }) => {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/products?search=${search}`)
    }
  }

  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 32px',
      background: '#0f0f0f',
      borderBottom: '1px solid #ffffff15',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <span style={{ fontSize: '22px', fontWeight: '700', color: '#fff' }}>
          🛍️ ShopMind<span style={{ color: '#7c3aed' }}>AI</span>
        </span>
      </Link>

      {/* Search */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleSearch}
        placeholder="Search products..."
        style={{
          width: '35%',
          padding: '10px 16px',
          background: '#ffffff10',
          border: '1px solid #ffffff20',
          borderRadius: '8px',
          color: '#fff',
          fontSize: '14px',
          outline: 'none',
        }}
      />

      {/* Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <Link to="/products" style={{ color: '#aaa', textDecoration: 'none', fontSize: '14px' }}>Products</Link>
        <Link to="/cart" style={{ color: '#aaa', textDecoration: 'none', fontSize: '14px', position: 'relative' }}>
          🛒 Cart
          {cartCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-10px',
              background: '#7c3aed',
              color: '#fff',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  )
}

export default Navbar