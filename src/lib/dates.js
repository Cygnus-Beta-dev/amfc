export const demoDate="10 Dec 2026";
export function daysUntil(date){const target=new Date(date);const now=new Date();return Math.ceil((target-now)/(1000*60*60*24));}
