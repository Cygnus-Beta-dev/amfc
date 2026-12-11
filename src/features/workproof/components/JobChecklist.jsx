"use client";
export default function JobChecklist({items=["Work area inspected","Issue diagnosed","Work completed","Customer informed"]}){return <div className="space-y-3">{items.map(item=><label key={item} className="flex items-center gap-2 text-xs text-slate-600"><input type="checkbox" className="accent-blue-600"/>{item}</label>)}</div>}
