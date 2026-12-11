export default function StatusBadge({value}) {
 const v=String(value||"Unknown");
 const tone=/Active|Completed|Approved|Operational|Covered|Available|Reviewed/i.test(v)?["#e8f7ef","#16834b"]:/Overdue|Urgent|Expired|Service Due|Inspection Due|Inactive/i.test(v)?["#fff0ee","#d34d43"]:/Progress|Assigned|Scheduled|Submitted|On Job|Expiring|Open|Due|Maintenance/i.test(v)?["#fff6e6","#b7791f"]:["#eef2f7","#68758a"];
 return <span className="badge" style={{background:tone[0],color:tone[1]}}><span className="h-1.5 w-1.5 rounded-full" style={{background:tone[1]}}/>{v}</span>;
}
