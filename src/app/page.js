import Link from "next/link";
import { ArrowUpRight, Sparkles, ShieldCheck, Layers3 } from "lucide-react";
import { productCards, products } from "@/config/products";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] overflow-hidden">
      <header className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-slate-900 text-white grid place-items-center">
            <Layers3 size={18} />
          </div>
          <span className="font-extrabold tracking-tight text-slate-800">
            FieldSuite{" "}
            <span className="text-slate-400 font-medium">/ Labs</span>
          </span>
        </div>
        <div className="demo-ribbon bg-white text-slate-500 border border-slate-200">
          <Sparkles size={12} /> Interactive product prototypes
        </div>
      </header>
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-slate-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> THREE
            PURPOSE-BUILT WORKSPACES
          </div>
          <h1 className="text-4xl md:text-6xl leading-[1.08] tracking-[-2px] font-extrabold text-slate-900 mt-5">
            Operations software for teams that{" "}
            <span className="text-slate-400">get work done.</span>
          </h1>
          <p className="text-base text-slate-500 leading-7 mt-6 max-w-2xl">
            Explore three focused product concepts designed for service
            businesses and infrastructure teams. Each demo includes realistic
            sample records and interactive frontend workflows.
          </p>
          <div className="flex flex-wrap gap-5 mt-7 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} /> No sign-in required
            </span>
            <span className="flex items-center gap-2">
              <Sparkles size={15} /> Sample data included
            </span>
            <span className="flex items-center gap-2">
              <Layers3 size={15} /> Clickable UI demos
            </span>
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-3 gap-5">
          {productCards.map((c) => {
            const p = products[c.key];
            const Icon = c.icon;
            return (
              <Link
                href={c.href}
                key={c.key}
                className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-[0_5px_25px_rgba(20,34,55,.035)] hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="h-12 w-12 rounded-xl grid place-items-center"
                    style={{ background: p.soft, color: p.color }}
                  >
                    <Icon size={23} />
                  </div>
                  <ArrowUpRight
                    className="text-slate-300 group-hover:text-slate-700 transition"
                    size={20}
                  />
                </div>
                <div
                  className="text-[10px] font-extrabold tracking-[.15em] mt-7"
                  style={{ color: p.color }}
                >
                  {c.tag}
                </div>
                <h2 className="text-2xl font-extrabold text-slate-800 mt-2">
                  {c.title}
                </h2>
                <p className="text-sm text-slate-500 leading-6 mt-3 min-h-18">
                  {c.description}
                </p>
                <div className="border-t border-slate-100 mt-5 pt-5 space-y-3">
                  {c.features.map((f) => (
                    <div
                      className="flex gap-2 items-center text-xs font-medium text-slate-600"
                      key={f}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: p.color }}
                      />
                      {f}
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex items-center justify-between">
                  <span
                    className="text-xs font-bold"
                    style={{ color: p.color }}
                  >
                    Explore product demo
                  </span>
                  <span
                    className="rounded-full h-8 w-8 grid place-items-center"
                    style={{ background: p.soft, color: p.color }}
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-8 rounded-xl border border-slate-200 bg-white/70 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold text-slate-700">
              Prototype environment
            </div>
            <div className="text-[11px] text-slate-400 mt-1">
              All names, metrics and activity records are illustrative. No live
              backend or customer data is connected.
            </div>
          </div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Built for product validation
          </div>
        </div>
      </section>
    </main>
  );
}
