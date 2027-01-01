import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import products from '../data/product'
import ProductCard from './ProductCard'
export default function Products({ compact = false }) { return <section className="section work-section" id="work"><div className="section-heading"><div><span className="eyebrow">A FEW THINGS WE’VE MADE</span><h2>Work with<br/><em>a pulse.</em></h2></div><p>Different people, different puzzles. The thread between them? A little extra care in every detail.</p></div><div className="product-grid">{products.slice(0, compact ? 2 : 3).map((product, index) => <ProductCard key={product.id} product={product} index={index}/>)}</div><Link to="/contact" className="outline-button">Have a project in mind? <ArrowUpRight size={16}/></Link></section> }
