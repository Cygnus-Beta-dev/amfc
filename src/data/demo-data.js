export const contractcare = {
 customers:[
  {id:"CUS-001",name:"Sharma Cooling Solutions",contact:"Amit Sharma",phone:"+91 98765 43210",city:"Jaipur",equipment:8,contracts:5,status:"Active"},
  {id:"CUS-002",name:"Pink City Hospital",contact:"Neha Gupta",phone:"+91 98111 22334",city:"Jaipur",equipment:14,contracts:10,status:"Active"},
  {id:"CUS-003",name:"Rajasthan Trade Centre",contact:"Raj Mehta",phone:"+91 98290 11223",city:"Ajmer",equipment:6,contracts:3,status:"Active"},
  {id:"CUS-004",name:"Apex Business Centre",contact:"Karan Joshi",phone:"+91 97990 44556",city:"Jaipur",equipment:11,contracts:6,status:"Active"},
  {id:"CUS-005",name:"Green Valley Residency",contact:"Pooja Jain",phone:"+91 98280 55667",city:"Kota",equipment:4,contracts:2,status:"Inactive"}
 ],
 equipment:[
  {id:"EQ-001",name:"Split AC — 2 Ton",customer:"Sharma Cooling Solutions",type:"Air Conditioning",brand:"Daikin",serial:"DK-AC-20481",installed:"12 Jan 2024",status:"Covered"},
  {id:"EQ-002",name:"Central AC Unit",customer:"Pink City Hospital",type:"HVAC",brand:"Blue Star",serial:"BS-HV-00921",installed:"04 Mar 2023",status:"Covered"},
  {id:"EQ-003",name:"RO Water Purifier",customer:"Rajasthan Trade Centre",type:"Water Purifier",brand:"Kent",serial:"KT-RO-77120",installed:"18 Aug 2024",status:"Covered"},
  {id:"EQ-004",name:"CCTV System — 16 Ch",customer:"Apex Business Centre",type:"Security",brand:"Hikvision",serial:"HK-CV-16220",installed:"20 Jun 2024",status:"Warranty"},
  {id:"EQ-005",name:"Cassette AC — 1.5 Ton",customer:"Green Valley Residency",type:"Air Conditioning",brand:"Voltas",serial:"VT-CA-55103",installed:"03 Feb 2025",status:"Not Covered"}
 ],
 contracts:[
  {id:"AMC-2026-001",customer:"Sharma Cooling Solutions",equipment:"Split AC — 2 Ton",start:"01 Apr 2026",end:"31 Mar 2027",value:24000,visits:"2 / 4",status:"Active"},
  {id:"AMC-2026-002",customer:"Pink City Hospital",equipment:"Central AC Unit",start:"01 Jan 2026",end:"31 Dec 2026",value:96000,visits:"9 / 12",status:"Expiring Soon"},
  {id:"AMC-2026-003",customer:"Rajasthan Trade Centre",equipment:"RO Water Purifier",start:"01 Sep 2025",end:"31 Aug 2026",value:12000,visits:"4 / 4",status:"Expired"},
  {id:"AMC-2026-004",customer:"Apex Business Centre",equipment:"CCTV System — 16 Ch",start:"15 Jul 2026",end:"14 Jul 2027",value:36000,visits:"1 / 4",status:"Active"},
  {id:"AMC-2026-005",customer:"Green Valley Residency",equipment:"Cassette AC — 1.5 Ton",start:"01 Nov 2026",end:"31 Oct 2027",value:18000,visits:"0 / 4",status:"Active"}
 ],
 services:[
  {id:"SRV-001",title:"Quarterly AC maintenance",customer:"Sharma Cooling Solutions",date:"10 Dec 2026",technician:"Rahul Verma",type:"Preventive",status:"Completed"},
  {id:"SRV-002",title:"Central AC inspection",customer:"Pink City Hospital",date:"11 Dec 2026",technician:"Mohit Singh",type:"Preventive",status:"Scheduled"},
  {id:"SRV-003",title:"RO filter replacement",customer:"Rajasthan Trade Centre",date:"12 Dec 2026",technician:"Deepak Sharma",type:"Preventive",status:"Scheduled"},
  {id:"SRV-004",title:"CCTV camera fault check",customer:"Apex Business Centre",date:"09 Dec 2026",technician:"Rahul Verma",type:"Breakdown",status:"Overdue"},
  {id:"SRV-005",title:"Cassette AC filter cleaning",customer:"Green Valley Residency",date:"14 Dec 2026",technician:"Mohit Singh",type:"Preventive",status:"Scheduled"}
 ]
};

export const workproof = {
 jobs:[
  {id:"JOB-2026-001",title:"Split AC not cooling",customer:"Apex Business Centre",location:"Malviya Nagar, Jaipur",type:"AC Repair",technician:"Rahul Verma",date:"11 Dec 2026",priority:"High",status:"In Progress"},
  {id:"JOB-2026-002",title:"RO filter replacement",customer:"Pink City Residency",location:"Vaishali Nagar, Jaipur",type:"RO Maintenance",technician:"Deepak Sharma",date:"11 Dec 2026",priority:"Normal",status:"Assigned"},
  {id:"JOB-2026-003",title:"Office electrical inspection",customer:"Rajasthan Trade Centre",location:"C-Scheme, Jaipur",type:"Electrical",technician:"Mohit Singh",date:"10 Dec 2026",priority:"Normal",status:"Completed"},
  {id:"JOB-2026-004",title:"Pest control — warehouse",customer:"Northstar Logistics",location:"Sitapura, Jaipur",type:"Pest Control",technician:"Sanjay Kumar",date:"09 Dec 2026",priority:"Urgent",status:"Pending"},
  {id:"JOB-2026-005",title:"Split AC installation",customer:"Lotus Co-working",location:"Tonk Road, Jaipur",type:"Installation",technician:"Rahul Verma",date:"12 Dec 2026",priority:"Normal",status:"Assigned"}
 ],
 technicians:[
  {id:"TECH-001",name:"Rahul Verma",phone:"+91 98765 10001",skills:"AC Repair, Installation",status:"Available",jobs:2},
  {id:"TECH-002",name:"Mohit Singh",phone:"+91 98765 10002",skills:"Electrical, Maintenance",status:"On Job",jobs:1},
  {id:"TECH-003",name:"Deepak Sharma",phone:"+91 98765 10003",skills:"RO, Plumbing",status:"Available",jobs:1},
  {id:"TECH-004",name:"Sanjay Kumar",phone:"+91 98765 10004",skills:"Pest Control",status:"Off Duty",jobs:1}
 ],
 reports:[
  {id:"RPT-2026-001",job:"Office electrical inspection",customer:"Rajasthan Trade Centre",technician:"Mohit Singh",date:"10 Dec 2026",evidence:"4 photos",status:"Approved"},
  {id:"RPT-2026-002",job:"Quarterly AC service",customer:"Sharma Cooling Solutions",technician:"Rahul Verma",date:"09 Dec 2026",evidence:"6 photos",status:"Submitted"},
  {id:"RPT-2026-003",job:"RO filter replacement",customer:"Pink City Residency",technician:"Deepak Sharma",date:"08 Dec 2026",evidence:"3 photos",status:"Approved"}
 ]
};

export const towerops = {
 sites:[
  {id:"SITE-RJ-001",name:"RJ-JPR-001",location:"Jagatpura, Jaipur",type:"DG Site",equipment:"DG · AC",technician:"Suresh Yadav",status:"Active"},
  {id:"SITE-RJ-002",name:"RJ-JPR-002",location:"Vaishali Nagar, Jaipur",type:"City AC Site",equipment:"AC · UPS",technician:"Vikram Singh",status:"Active"},
  {id:"SITE-RJ-003",name:"RJ-AJM-001",location:"Civil Lines, Ajmer",type:"DG Site",equipment:"DG · AC",technician:"Suresh Yadav",status:"Maintenance Due"},
  {id:"SITE-RJ-004",name:"RJ-KOT-001",location:"Industrial Area, Kota",type:"City AC Site",equipment:"AC · UPS",technician:"Vikram Singh",status:"Active"}
 ],
 equipment:[
  {id:"EQ-DG-001",site:"RJ-JPR-001",type:"DG",model:"Diesel Generator 15 kVA",serial:"DG-JPR-001",reading:"1,840 hrs",status:"Operational"},
  {id:"EQ-AC-002",site:"RJ-JPR-002",type:"AC",model:"Shelter AC 2 Ton",serial:"AC-JPR-002",reading:"23°C",status:"Operational"},
  {id:"EQ-UPS-001",site:"RJ-JPR-002",type:"UPS",model:"Online UPS 5 kVA",serial:"UPS-JPR-002",reading:"230V output",status:"Inspection Due"},
  {id:"EQ-DG-002",site:"RJ-AJM-001",type:"DG",model:"Diesel Generator 10 kVA",serial:"DG-AJM-001",reading:"2,410 hrs",status:"Service Due"},
  {id:"EQ-AC-003",site:"RJ-AJM-001",type:"AC",model:"Shelter AC 1.5 Ton",serial:"AC-AJM-001",reading:"26°C",status:"Operational"}
 ],
 orders:[
  {id:"WO-2026-001",site:"RJ-JPR-001",equipment:"DG-JPR-001",title:"DG monthly inspection",type:"Preventive",assignee:"Suresh Yadav",due:"12 Dec 2026",priority:"Normal",status:"Assigned"},
  {id:"WO-2026-002",site:"RJ-JPR-002",equipment:"UPS-JPR-002",title:"UPS battery inspection",type:"Preventive",assignee:"Vikram Singh",due:"10 Dec 2026",priority:"High",status:"Overdue"},
  {id:"WO-2026-003",site:"RJ-AJM-001",equipment:"DG-AJM-001",title:"DG oil and filter service",type:"Preventive",assignee:"Suresh Yadav",due:"13 Dec 2026",priority:"High",status:"In Progress"},
  {id:"WO-2026-004",site:"RJ-JPR-002",equipment:"AC-JPR-002",title:"AC cooling complaint",type:"Breakdown",assignee:"Vikram Singh",due:"11 Dec 2026",priority:"Urgent",status:"Open"}
 ],
 technicians:[
  {id:"TOWER-TECH-001",name:"Suresh Yadav",phone:"+91 98765 22001",skills:"DG, Electrical",sites:2,status:"Available"},
  {id:"TOWER-TECH-002",name:"Vikram Singh",phone:"+91 98765 22002",skills:"AC, UPS",sites:2,status:"On Site"}
 ],
 reports:[
  {id:"TR-2026-021",site:"RJ-JPR-001",title:"DG monthly inspection",technician:"Suresh Yadav",date:"08 Dec 2026",result:"Operational",status:"Submitted"},
  {id:"TR-2026-020",site:"RJ-KOT-001",title:"AC shelter inspection",technician:"Vikram Singh",date:"06 Dec 2026",result:"Filter cleaning due",status:"Reviewed"}
 ]
};
