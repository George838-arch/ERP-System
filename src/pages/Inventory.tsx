import {useMemo,useState} from 'react';import {Plus,Search,Pencil,Trash2,AlertTriangle} from 'lucide-react'
import {useERP} from '../store';import {Card,Button,Badge,Modal,Confirm,Empty,Field,inputCls,PageHead} from '../components/ui';import type {Product} from '../types'
const CATS=['Electronics','Office','Furniture','Accessories','Cleaning']
export default function Inventory(){
 const {db,setDB,fmt,toast}=useERP();const [q,setQ]=useState('');const [cat,setCat]=useState('All');const [sort,setSort]=useState('name');const [open,setOpen]=useState(false);const [edit,setEdit]=useState<Product|null>(null);const [del,setDel]=useState<Product|null>(null)
 const [f,setF]=useState({name:'',sku:'',category:'Electronics',stock:0,reorderLevel:10,price:0,cost:0})
 const low=db.products.filter(p=>p.stock<=p.reorderLevel)
 const list=useMemo(()=>{let l=db.products.filter(p=>(cat==='All'||p.category===cat)&&(p.name+' '+p.sku+' '+p.category).toLowerCase().includes(q.toLowerCase()))
   l=[...l].sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='price'?b.price-a.price:sort==='stock'?a.stock-b.stock:b.stock-a.stock);return l},[db.products,q,cat,sort])
 const startNew=()=>{setEdit(null);setF({name:'',sku:`SKU-${1000+db.products.length+1}`,category:'Electronics',stock:20,reorderLevel:10,price:100,cost:60});setOpen(true)}
 const startEdit=(p:Product)=>{setEdit(p);setF({...p});setOpen(true)}
 const save=()=>{if(!f.name.trim()){toast('Product name is required','error');return}
  if(edit){setDB(d=>{const i=d.products.findIndex(x=>x.id===edit.id);d.products[i]={...d.products[i],...f,stock:Number(f.stock),reorderLevel:Number(f.reorderLevel),price:Number(f.price),cost:Number(f.cost)};return d});toast('Product updated')}
  else{const id=Math.max(0,...db.products.map(p=>p.id))+1;setDB(d=>{d.products.unshift({id,...f,stock:Number(f.stock),reorderLevel:Number(f.reorderLevel),price:Number(f.price),cost:Number(f.cost)});return d});toast('Product added to inventory')}setOpen(false)}
 const stockBadge=(p:Product)=>p.stock===0?<Badge tone="red">Out</Badge>:p.stock<=p.reorderLevel?<Badge tone="amber">Low</Badge>:<Badge tone="green">In stock</Badge>
 return <div><PageHead title="Inventory" sub={`${db.products.length} products · ${low.length} need attention`}><Button onClick={startNew}><Plus size={18}/> Add product</Button></PageHead>
 {low.length>0&&<button onClick={()=>setSort('stock')} className="w-full text-left flex gap-3 items-center bg-amber-50 dark:bg-amber-950/30 border border-amber-300 text-amber-900 dark:text-amber-200 rounded-2xl px-4 py-3 mb-4 text-sm font-medium min-h-[48px]"><AlertTriangle className="shrink-0"/>Low-stock alert: {low.length} product(s) at or below reorder level — tap to view lowest stock first.{' '}<span className="truncate font-semibold">{low.slice(0,3).map(p=>p.name).join(', ')}{low.length>3?'…':''}</span></button>}
 <Card className="!p-0 overflow-hidden">
  <div className="p-4 flex flex-col md:flex-row gap-3">
   <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name, SKU or category…" className={inputCls+' pl-10'}/></div>
   <select value={cat} onChange={e=>setCat(e.target.value)} className={inputCls+' md:w-44'} aria-label="Category filter"><option>All</option>{CATS.map(c=><option key={c}>{c}</option>)}</select>
   <select value={sort} onChange={e=>setSort(e.target.value)} className={inputCls+' md:w-44'} aria-label="Sort"><option value="name">Sort: Name</option><option value="stock">Stock: low first</option><option value="price">Price: high first</option></select>
  </div>
  {list.length===0?<Empty title="No products found" sub="Try a different search, or add your first product."/>:<>
  <div className="md:hidden space-y-3 p-4 pt-0">{list.map(p=><div key={p.id} className="border dark:border-slate-800 rounded-2xl p-4"><div className="flex justify-between gap-2"><div><p className="font-bold">{p.name}</p><p className="text-xs text-slate-400">{p.sku} · {p.category}</p></div>{stockBadge(p)}</div><div className="grid grid-cols-3 gap-2 mt-3 text-center text-sm"><div className="bg-slate-50 dark:bg-slate-800 rounded-xl py-2"><p className="text-[11px] text-slate-400">Stock</p><b>{p.stock}</b></div><div className="bg-slate-50 dark:bg-slate-800 rounded-xl py-2"><p className="text-[11px] text-slate-400">Reorder</p><b>{p.reorderLevel}</b></div><div className="bg-slate-50 dark:bg-slate-800 rounded-xl py-2"><p className="text-[11px] text-slate-400">Price</p><b>{fmt(p.price)}</b></div></div><div className="flex gap-2 mt-3"><Button variant="outline" className="flex-1" onClick={()=>startEdit(p)}><Pencil size={16}/> Edit</Button><Button variant="danger" className="flex-1" onClick={()=>setDel(p)}><Trash2 size={16}/> Delete</Button></div></div>)}</div>
  <div className="hidden md:block overflow-x-auto"><table className="w-full text-sm min-w-[720px]"><thead className="bg-slate-50 dark:bg-slate-800 text-left text-xs uppercase text-slate-500"><tr>{['SKU','Name','Category','Stock','Reorder','Price','Cost','Status','Actions'].map(h=><th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
  <tbody>{list.map(p=><tr key={p.id} className="border-t dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"><td className="px-4 py-3 font-mono text-xs">{p.sku}</td><td className="px-4 py-3 font-semibold">{p.name}</td><td className="px-4 py-3">{p.category}</td><td className="px-4 py-3 font-bold">{p.stock}</td><td className="px-4 py-3">{p.reorderLevel}</td><td className="px-4 py-3">{fmt(p.price)}</td><td className="px-4 py-3 text-slate-500">{fmt(p.cost)}</td><td className="px-4 py-3">{stockBadge(p)}</td><td className="px-4 py-3"><div className="flex gap-1"><button aria-label="Edit" onClick={()=>startEdit(p)} className="min-w-[44px] min-h-[44px] grid place-items-center rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"><Pencil size={17}/></button><button aria-label="Delete" onClick={()=>setDel(p)} className="min-w-[44px] min-h-[44px] grid place-items-center rounded-xl text-red-600 hover:bg-red-50"><Trash2 size={17}/></button></div></td></tr>)}</tbody></table></div></>}
 </Card>
 <Modal open={open} onClose={()=>setOpen(false)} title={edit?'Edit product':'Add product'}>
  <div className="grid sm:grid-cols-2 gap-4">
   <Field label="Product name *"><input className={inputCls} value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="e.g. Wireless Mouse"/></Field>
   <Field label="SKU"><input className={inputCls} value={f.sku} onChange={e=>setF({...f,sku:e.target.value})}/></Field>
   <Field label="Category"><select className={inputCls} value={f.category} onChange={e=>setF({...f,category:e.target.value})}>{CATS.map(c=><option key={c}>{c}</option>)}</select></Field>
   <Field label="Stock"><input type="number" min={0} className={inputCls} value={f.stock} onChange={e=>setF({...f,stock:Number(e.target.value)})}/></Field>
   <Field label="Reorder level"><input type="number" min={0} className={inputCls} value={f.reorderLevel} onChange={e=>setF({...f,reorderLevel:Number(e.target.value)})}/></Field>
   <Field label="Price"><input type="number" min={0} className={inputCls} value={f.price} onChange={e=>setF({...f,price:Number(e.target.value)})}/></Field>
   <Field label="Cost"><input type="number" min={0} className={inputCls} value={f.cost} onChange={e=>setF({...f,cost:Number(e.target.value)})}/></Field>
  </div><div className="flex gap-3 justify-end mt-6 flex-col sm:flex-row"><Button variant="outline" onClick={()=>setOpen(false)}>Cancel</Button><Button onClick={save}>{edit?'Save changes':'Add product'}</Button></div>
 </Modal>
 <Confirm open={!!del} onClose={()=>setDel(null)} title="Delete product?" text={`"${del?.name}" will be permanently removed from inventory.`} onConfirm={()=>{if(del){setDB(d=>{d.products=d.products.filter(p=>p.id!==del.id);return d});toast('Product deleted')}}}/>
 </div>}
