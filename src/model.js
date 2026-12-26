export const stages = ['New','Contacted','Qualified','Won','Lost'];
export const today = (date=new Date()) => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
export const newId = () => {
 if(globalThis.crypto?.randomUUID)return globalThis.crypto.randomUUID();
 if(!globalThis.crypto?.getRandomValues)throw Error('Secure random IDs unavailable.');
 const bytes=globalThis.crypto.getRandomValues(new Uint8Array(16));
 bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
 const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
 return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
};
const clean = (value, max=120) => typeof value==='string'?value.trim().slice(0,max):'';
const dateOkay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
export function validateLead(input) {
  const name=clean(input.name), business=clean(input.business), phone=clean(input.phone,24);
  const rawAmount=input.amount??0;
  const amount=typeof rawAmount==='number'||typeof rawAmount==='string'?Number(rawAmount):NaN;
  if(!name || !business) throw Error('Name and business are required.');
  if(!stages.includes(input.stage)) throw Error('Invalid stage.');
  if(!Number.isFinite(amount)||amount<0||amount>1e12) throw Error('Enter a valid non-negative deal value.');
  if(input.followUp && !dateOkay(input.followUp)) throw Error('Invalid follow-up date.');
  return {id:clean(input.id,64)||newId(),name,business,phone,stage:input.stage,amount,followUp:input.followUp||'',notes:clean(input.notes,1000)};
}
export function validateEmployee(input) {
  const name=clean(input.name), role=clean(input.role);
  if(!name || !role) throw Error('Employee name and role required.');
  return {id:clean(input.id,64)||newId(),name,role};
}
export function validateAttendance(input, employees){
  if(!employees.some(e=>e.id===input.employeeId)||!dateOkay(input.date)||!['Present','Absent','Leave'].includes(input.status)) throw Error('Invalid attendance entry.');
  return {employeeId:input.employeeId,date:input.date,status:input.status};
}
export function sanitizeDatabase(input){
  if(!input||input.version!==1||!Array.isArray(input.leads)||!Array.isArray(input.employees)||!Array.isArray(input.attendance)) throw Error('Invalid backup format.');
  if(input.leads.length>5000||input.employees.length>1000||input.attendance.length>50000) throw Error('Backup too large.');
  if([...input.leads,...input.employees].some(x=>!x||typeof x.id!=='string'||!x.id.trim()||x.id.length>64)) throw Error('Missing or invalid record ID.');
  const leads=input.leads.map(validateLead), employees=input.employees.map(validateEmployee);
  if(new Set(leads.map(x=>x.id)).size!==leads.length||new Set(employees.map(x=>x.id)).size!==employees.length) throw Error('Duplicate records.');
  const attendance=input.attendance.map(a=>validateAttendance(a,employees));
  if(new Set(attendance.map(a=>a.employeeId+'|'+a.date)).size!==attendance.length) throw Error('Duplicate attendance entries.');
  return {version:1,leads,employees,attendance};
}
export function metrics(db, date=today()){
  const active=db.leads.filter(x=>!['Won','Lost'].includes(x.stage));
  const won=db.leads.filter(x=>x.stage==='Won');
  return {active:active.length,pipeline:active.reduce((a,x)=>a+x.amount,0),won:won.reduce((a,x)=>a+x.amount,0),due:active.filter(x=>x.followUp&&x.followUp<=date).length};
}
export function csv(leads){
  const escape = value => {
    let v=String(value??'');
    if (/^[\s\u0000-\u001f]*[=+\-@]|^[\t\r\n]/.test(v)) v="'"+v;
    return '"'+v.replaceAll('"','""')+'"';
  };
  const fields=['name','business','phone','stage','amount','followUp','notes'];
  return [fields.join(','),...leads.map(l=>fields.map(f=>escape(l[f])).join(','))].join('\r\n');
}
export function demo(){
 return {version:1,leads:[
 {id:'demo-1',name:'Asha Demo',business:'Sample Retail Shop',phone:'',stage:'New',amount:12000,followUp:today(),notes:'Illustrative data only'},
 {id:'demo-2',name:'Ravi Demo',business:'Sample Repair Center',phone:'',stage:'Qualified',amount:25000,followUp:'',notes:'Discuss onboarding'},
 {id:'demo-3',name:'Meera Demo',business:'Sample Studio',phone:'',stage:'Won',amount:8000,followUp:'',notes:'Illustrative deal'},
 {id:'demo-4',name:'Sam Demo',business:'Sample Supplies',phone:'',stage:'Contacted',amount:15000,followUp:today(),notes:'Follow up'}],
 employees:[{id:'employee-demo',name:'Team Member Demo',role:'Sales'}],attendance:[]};
}
