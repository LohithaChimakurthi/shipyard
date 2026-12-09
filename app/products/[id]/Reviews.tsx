"use client";
import {useState} from "react";
type ReviewsProps={productName:string};
const notes=[{name:"Alex M.",detail:"Thoughtful design and excellent everyday quality."},{name:"Jordan R.",detail:"Looks even better in person. Already part of my daily routine."},{name:"Sam K.",detail:"Simple, useful, and made with the details in the right places."}];
export default function Reviews({productName}:ReviewsProps){
 const [expanded,setExpanded]=useState(false);
 return <section className="reviews-panel" aria-labelledby="reviews-title"><div className="reviews-heading"><div><p className="eyebrow">FIELD NOTES / CUSTOMER STORIES</p><h2 id="reviews-title">A few words from the <em>everyday.</em></h2></div><button className="reviews-toggle" type="button" onClick={()=>setExpanded(value=>!value)} aria-expanded={expanded}>{expanded?"Show less −":"Read reviews +"}</button></div><p className="reviews-intro">What customers are saying about {productName}.</p>{expanded&&<div className="review-list">{notes.map(note=><article className="review-note" key={note.name}><span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span><p>“{note.detail}”</p><strong>{note.name}</strong></article>)}</div>}</section>;
}
