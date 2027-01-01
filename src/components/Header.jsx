import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [['Studio', '/about'], ['What we do', '/services'], ['Our work', '/#work']]
export default function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><Link to="/" className="wordmark" aria-label="Aurevia home">aurevia<span>®</span></Link><nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">{links.map(([label, path]) => <NavLink key={label} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}<Link className="mobile-cta" to="/contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={16}/></Link></nav><Link className="header-cta" to="/contact">Let’s talk <ArrowUpRight size={15}/></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button></header>
}
