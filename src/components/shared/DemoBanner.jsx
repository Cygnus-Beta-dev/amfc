import { Sparkles } from "lucide-react";
export default function DemoBanner({product}) { return <div className="demo-ribbon" style={{background:product.soft,color:product.ink}}><Sparkles size={12}/> Interactive prototype · Sample data</div>; }
