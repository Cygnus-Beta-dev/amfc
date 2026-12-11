export const formatINR=(value)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(value)||0);
export const initials=(name="Demo User")=>name.split(" ").map(part=>part[0]).slice(0,2).join("").toUpperCase();
