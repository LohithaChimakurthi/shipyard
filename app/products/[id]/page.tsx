import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { getProduct,products } from "../../data/products";
type ProductPageProps={params:Promise<{id:string}>};
const Reviews=dynamic(()=>import("./Reviews"),{loading:()=> <div className="reviews-loading" aria-live="polite">Loading customer notes…</div>});
export function generateStaticParams(){return products.map(product=>({id:product.id}));}
export async function generateMetadata({params}:ProductPageProps):Promise<Metadata>{
 const {id}=await params;const product=getProduct(id);
 if(!product)return {title:"Product not found",description:"This ShipYard product could not be found."};
 return {title:product.name,description:product.description};
}
export default async function ProductDetailPage({params}:ProductPageProps){
 const {id}=await params;const product=getProduct(id);if(!product)notFound();
 const number=String(products.findIndex(item=>item.id===id)+1).padStart(2,"0");
 return <main className="site-shell detail-shell"><header className="topbar"><Link className="wordmark" href="/">shipyard<span>®</span></Link><Link className="topbar-link" href="/#catalog">← BACK TO COLLECTION</Link></header>
 <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#catalog">Collection</Link><span>/</span><span>{product.name}</span></nav>
 <section className="detail-layout"><div className={`detail-art product-art art-${product.color}`}><Image src={product.image} alt={product.name} width={1200} height={1200} priority sizes="(max-width: 760px) 90vw, 48vw"/><span className="detail-art-number">OBJECT Nº {number}</span></div>
 <div className="detail-copy"><p className="eyebrow"><span className="eyebrow-dot"/> {product.category.toUpperCase()}</p><h1>{product.name}<em>.</em></h1><p className="detail-description">{product.description}</p><p className="detail-long-description">{product.details}</p><div className="detail-price-row"><span>YOUR EVERYDAY, UPGRADED</span><strong>${product.price.toFixed(2)}</strong></div><div className="stock-note"><span className="stock-dot"/>{product.stock>10?"In stock and ready to ship":`Only ${product.stock} left in stock`}</div><Link className="hero-cta detail-back" href="/#catalog">Continue exploring <span aria-hidden="true">↗</span></Link></div></section>
 <Reviews productName={product.name}/><footer className="site-footer detail-footer"><Link className="wordmark" href="/">shipyard<span>®</span></Link><p>Thoughtful goods for wherever the day takes you.</p><span>© 2026 SHIPYARD STUDIO</span></footer></main>;
}
