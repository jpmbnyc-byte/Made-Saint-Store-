import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader, SiteFooter } from "@/components/house/site-chrome";
import { HOUSE_PRODUCTS, houseProductById, catalogueHref } from "@/lib/house-catalogue";
import { ProductPresentation } from "@/components/house/product-presentation";
type Props={params:Promise<{id:string}>};
export function generateStaticParams(){return HOUSE_PRODUCTS.filter(p=>!p.href).map(p=>({id:p.id}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const p=houseProductById((await params).id);return p?{title:p.name,description:p.description}:{};}
export default async function ProductPage({params}:Props){const p=houseProductById((await params).id);if(!p||p.href)notFound();return <div className="min-h-screen bg-[#f5f0e8] text-[#1c1a17]"><SiteHeader active="collection"/><main className="mx-auto max-w-[1440px] px-5 py-8 md:px-10 md:py-12"><nav aria-label="Breadcrumb" className="mb-8 text-xs"><Link href="/collection" className="underline underline-offset-4">Collection</Link> / {p.category} / {p.name}</nav><ProductPresentation product={p}/><section className="mt-16 border-t border-black/10 py-12"><p className="text-xs uppercase tracking-[.2em]">Once sinner. Made Saint.</p><h2 className="mt-4 font-serif text-4xl">Considered together.</h2><div className="mt-6 flex flex-wrap gap-6">{HOUSE_PRODUCTS.filter(q=>q.id!==p.id&&q.category===p.category).slice(0,3).map(q=><Link key={q.id} href={catalogueHref(q.id)} className="border-b pb-1">{q.name}</Link>)}</div></section></main><SiteFooter/></div>}
