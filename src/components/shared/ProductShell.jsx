"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, Menu, Search, X, Sparkles, Home } from "lucide-react";
import { products } from "@/config/products";

export default function ProductShell({ productKey, children }) {
  const product = products[productKey];
  const pathname = usePathname();
  const [mobileOpen,setMobileOpen]=useState(false);
  const [notifications,setNotifications]=useState(false);
  return <div className="app-shell" style={{"--brand":product.color,"--brand-soft":product.soft,"--brand-ink":product.ink}}>
    <aside className={`sidebar ${mobileOpen?"open":""}`}>
      <div className="sidebar-brand"><div className="brand-mark" style={{background:product.color}}><span className="font-black text-sm">{product.short}</span></div><div className="min-w-0"><div className="font-extrabold text-[15px] tracking-tight text-slate-800">{product.name}</div><div className="text-[10px] text-slate-400 mt-0.5">{product.descriptor}</div></div><button className="ml-auto md:hidden text-slate-400" onClick={()=>setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
      <div className="sidebar-scroll"><div className="rounded-xl p-3 mb-5" style={{background:product.soft}}><div className="text-[10px] font-extrabold tracking-widest mb-1" style={{color:product.ink}}>DEMO WORKSPACE</div><div className="text-xs font-semibold text-slate-700">Jaipur Operations</div><div className="text-[10px] text-slate-500 mt-1">Sample business account</div></div>
        {product.nav.map((item,i)=>item.href?<Link key={item.href} href={item.href} onClick={()=>setMobileOpen(false)} className={`nav-link ${pathname===item.href||(item.href!==`/${productKey}`&&pathname.startsWith(item.href+"/"))?"active":""}`} style={(pathname===item.href||(item.href!==`/${productKey}`&&pathname.startsWith(item.href+"/")))?{background:product.soft,color:product.ink}:undefined}><item.icon size={17}/><span>{item.label}</span></Link>:<div className="nav-label" key={i}>{item.label}</div>)}
      </div>
      <div className="p-4 border-t border-slate-100"><div className="flex items-center gap-2.5"><div className="avatar bg-slate-900 text-white">AK</div><div className="min-w-0 flex-1"><div className="text-xs font-bold text-slate-700">Admin User</div><div className="text-[10px] text-slate-400">Demo administrator</div></div><ChevronDown size={14} className="text-slate-400"/></div></div>
    </aside>
    {mobileOpen&&<button aria-label="Close menu overlay" onClick={()=>setMobileOpen(false)} className="fixed inset-0 bg-slate-900/20 z-20 md:hidden"/>}
    <main className="main-area"><header className="topbar"><div className="flex items-center gap-3 min-w-0"><button className="mobile-menu text-slate-500" onClick={()=>setMobileOpen(true)} aria-label="Open menu"><Menu size={21}/></button><div className="hidden sm:block"><div className="text-[11px] text-slate-400">Workspace <span className="mx-1">/</span> <span className="font-semibold text-slate-600">{product.name}</span></div><div className="text-xs font-bold text-slate-700 mt-1">{product.tagline}</div></div></div>
      <div className="flex items-center gap-3"><div className="hidden md:flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 w-[210px]"><Search size={14} className="text-slate-400"/><span className="text-[11px] text-slate-400">Search anything...</span></div><div className="relative"><button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500" onClick={()=>setNotifications(!notifications)} aria-label="Notifications"><Bell size={18}/><span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-white"/></button>{notifications&&<div className="absolute right-0 top-11 z-50 bg-white border border-slate-200 shadow-xl rounded-xl p-4 w-64"><div className="font-bold text-sm mb-2">Notifications</div><div className="text-xs text-slate-500 py-2 border-t">2 items need attention in this demo.</div><div className="text-xs text-slate-500 py-2 border-t">Your demo workspace is ready.</div></div>}</div><div className="h-8 w-px bg-slate-200"/><div className="avatar" style={{background:product.soft,color:product.ink}}>AK</div></div></header>
      <div className="content-wrap"><div className="flex items-center justify-between mb-6 gap-3"><div className="demo-ribbon" style={{background:product.soft,color:product.ink}}><Sparkles size={12}/> Interactive prototype · Sample data</div><Link href="/" className="text-[11px] font-semibold text-slate-400 hover:text-slate-700 flex items-center gap-1"><Home size={12}/> All products</Link></div>{children}<footer className="mt-10 pt-5 border-t border-slate-200 flex flex-wrap justify-between gap-2 text-[10px] text-slate-400"><span>© 2026 {product.name} · Product demonstration</span><span>Prototype environment · No live customer data</span></footer></div>
    </main>
  </div>;
}
