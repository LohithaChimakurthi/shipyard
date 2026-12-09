import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";
type ProductCardProps={product:Product;index:number};
export default function ProductCard({product,index}:ProductCardProps){
 return <Link className="product-card" href={`/products/${product.id}`} aria-label={`View ${product.name}`} style={{animationDelay:`${index*65}ms`}}>
  <div className={`product-art art-${product.color}`}><Image className="product-image" src={product.image} alt={product.name} width={640} height={500} sizes="(max-width: 390px) 90vw, (max-width: 760px) 44vw, 25vw"/>{product.label&&<span className="product-label">{product.label}</span>}</div>
  <div className="product-info"><div><p className="product-category">{product.category}</p><h2>{product.name}</h2><p className="product-description">{product.description}</p></div>
   <div className="product-card-bottom"><span className="price">${product.price.toFixed(2)}</span><span className="view-link">Explore <span aria-hidden="true">↗</span></span></div>
  </div>
 </Link>;
}
