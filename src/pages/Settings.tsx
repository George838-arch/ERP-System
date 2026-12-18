import {useState} from 'react';import {useNavigate} from 'react-router-dom';import {RotateCcw,LogOut,Save} from 'lucide-react'
import {useERP} from '../store';import {Card,Button,Field,inputCls,PageHead,Confirm} from '../components/ui'
export default function Settings(){
 const {db,setDB,toast,reset}=useERP();const [name,setName]=useState(db.settings.companyName);const [cur,setCur]=useState(db.settings.currency);const [tax,setTax]=useState(db.settings.taxRate);const [confirm,setConfirm]=useState(false);const nav=useNavigate()
 const save=()=>{setDB(d=>{d.settings={companyName:name||'MiniERP Store',currency:cur,taxRate:Number(tax)||14};return d});toast('Settings saved — prices now use '+cur)}
 const logout=()=>{localStorage.removeItem('minierp_session');nav('/')}
 return <div><PageHead title="Settings" sub="Company preferences — applied everywhere instantly"/>
 <div className="grid lg:grid-cols-2 gap-4 items-start max-w-4xl">
  <Card className="space-y-4"><h3 className="font-bold">Company</h3>
   <Field label="Company name"><input className={inputCls} value={name} onChange={e=>setName(e.target.value)}/></Field>
   <Field label="Currency"><select className={inputCls} value={cur} onChange={e=>setCur(e.target.value)}>{['EGP','USD','EUR','SAR','AED'].map(c=><option key={c}>{c}</option>)}</select></Field>
   <Field label="Tax rate (%) — used on new orders"><input type="number" min={0} max={50} className={inputCls} value={tax} onChange={e=>setTax(Number(e.target.value))}/></Field>
   <Button onClick={save}><Save size={17}/> Save settings</Button></Card>
  <div className="space-y-4">
   <Card><h3 className="font-bold mb-2">Demo data</h3><p className="text-sm text-slate-500 mb-4">Restore the original 30 products, 20 customers, 50 orders, invoices and employees. Your edits will be replaced.</p><Button variant="danger" onClick={()=>setConfirm(true)}><RotateCcw size={17}/> Reset demo data</Button></Card>
   <Card><h3 className="font-bold mb-2">Account</h3><p className="text-sm text-slate-500 mb-4">Signed in as <b>project</b> (demo account).</p><Button variant="outline" onClick={logout}><LogOut size={17}/> Logout</Button></Card>
   <Card><h3 className="font-bold mb-2">About MiniERP</h3><p className="text-sm text-slate-500">Frontend-only demo. All data lives in your browser's localStorage and persists after refresh — no server needed.</p></Card>
  </div></div>
 <Confirm open={confirm} onClose={()=>setConfirm(false)} title="Reset demo data?" text="All your changes will be replaced with the original demo data." onConfirm={()=>{reset();setName('MiniERP Store');setCur('EGP');setTax(14)}}/>
 </div>}
