import {useState} from 'react';import {Link,useNavigate,useParams} from 'react-router-dom';import {Plus,Search,Trash2,ArrowLeft,Printer,CheckCircle2} from 'lucide-react'
import {useERP} from '../store';import {Card,Button,Badge,statusTone,Empty,Field,inputCls,PageHead} from '../components/ui';import {fmtDate} from '../lib/utils';import type {OrderItem} from '../types'

export function SalesList(){
 const {db,fmt}=useERP();const [q,setQ]=useState('');const [st,setSt]=useState('All');const nav=useNavigate()
 const list=db.orders.filter(o=>{const c=db.customers.find(x=>x.id===o.customerId);return (st==='All'||o.status===st)&&((c?.name||'')+' #'+o.id).toLowerCase().includes(q.toLowerCase())})
 return <div><PageHead title="Sales" sub={`${db.orders.length} orders · ${fmt(db.orders.reduce((s,o)=>s+o.total,0))} total`}><Button onClick={()=>nav('/sales/new')}><Plus size={18}/> New order</Button></PageHead>
 <Card className="!p-0 overflow-hidden"><div className="p-4 flex flex-col sm:flex-row gap-3">
  <div className="relative flex-1"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by customer or order #…" className={inputCls+' pl-10'}/></div>
  <select value={st} onChange={e=>setSt(e.target.value)} className={inputCls+' sm:w-44'} aria-label="Status filter"><option>All</option><option>Pending</option><option>Paid</option><option>Delivered</option></select></div>
 {list.length===0?<Empty title="No orders found" sub="Create your first order and it will appear here instantly."/>:<>
 <div className="md:hidden space-y-3 p-4 pt-0">{list.map(o=><button key={o.id} onClick={()=>nav(`/sales/${o.id}`)} className="w-full text-left border dark:border-slate-800 rounded-2xl p-4"><div className="flex justify-between"><b>Order #{o.id}</b><Badge tone={statusTone(o.status)}>{o.status}</Badge></div><p className="text-sm text-slate-500 mt-1">{db.customers.find(c=>c.id===o.customerId)?.name} · {fmtDate(o.date)}</p><p className="font-extrabold mt-2">{fmt(o.total)}</p></button>)}</div>
 <div className="hidden md:block overflow-x-auto"><table className="w-full text-sm min-w-[640px]"><thead className="bg-slate-50 dark:bg-slate-800 text-left text-xs uppercase text-slate-500"><tr>{['Order','Customer','Date','Items','Total','Status'].map(h=><th key={h} className="px-4 py-3">{h}</th>)}</tr></thead><tbody>{list.map(o=><tr key={o.id} onClick={()=>nav(`/sales/${o.id}`)} className="border-t dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"><td className="px-4 py-3 font-bold">#{o.id}</td><td className="px-4 py-3">{db.customers.find(c=>c.id===o.customerId)?.name||'—'}</td><td className="px-4 py-3">{fmtDate(o.date)}</td><td className="px-4 py-3">{o.items.reduce((s,i)=>s+i.qty,0)} items</td><td className="px-4 py-3 font-bold">{fmt(o.total)}</td><td className="px-4 py-3"><Badge tone={statusTone(o.status)}>{o.status}</Badge></td></tr>)}</tbody></table></div></>}
 </Card></div>}

export function NewOrder(){
 const {db,fmt,createOrder,toast}=useERP();const nav=useNavigate();const [customerId,setCustomerId]=useState(db.customers[0]?.id||0);const [status,setStatus]=useState<any>('Pending');const [lines,setLines]=useState<OrderItem[]>([{productId:db.products[0]?.id||0,qty:1,price:db.products[0]?.price||0}])
 const subtotal=lines.reduce((s,l)=>s+l.qty*l.price,0);const tax=Math.round(subtotal*db.settings.taxRate/100)
 const setLine=(i:number,patch:Partial<OrderItem>)=>setLines(ls=>ls.map((l,j)=>j===i?{...l,...patch}:l))
 const submit=()=>{if(!customerId){toast('Choose a customer first','error');return}if(!lines.length||lines.some(l=>l.qty<1)){toast('Add at least one product with quantity ≥ 1','error');return}
  const id=createOrder({customerId,items:lines,status});toast(`Order #${id} created — stock reduced & invoice generated 🎉`);nav(`/sales/${id}`)}
 return <div><PageHead title="Create order" sub="Stock is deducted and an invoice is created automatically"><Button variant="outline" onClick={()=>nav('/sales')}><ArrowLeft size={17}/> Back to sales</Button></PageHead>
 <div className="grid lg:grid-cols-3 gap-4 items-start">
  <Card className="lg:col-span-2 space-y-4"><h3 className="font-bold">Order items</h3>
   {lines.map((l,i)=>{const p=db.products.find(x=>x.id===l.productId);return <div key={i} className="grid grid-cols-12 gap-2 items-end border dark:border-slate-800 rounded-2xl p-3">
    <div className="col-span-12 sm:col-span-5"><Field label="Product"><select className={inputCls} value={l.productId} onChange={e=>{const pid=Number(e.target.value);const pr=db.products.find(x=>x.id===pid);setLine(i,{productId:pid,price:pr?.price||0})}}>{db.products.map(p=><option key={p.id} value={p.id}>{p.name} — {fmt(p.price)} (stock {p.stock})</option>)}</select></Field></div>
    <div className="col-span-4 sm:col-span-2"><Field label="Qty"><input type="number" min={1} className={inputCls} value={l.qty} onChange={e=>setLine(i,{qty:Number(e.target.value)})}/></Field></div>
    <div className="col-span-4 sm:col-span-3"><p className="text-xs font-semibold text-slate-500 mb-1.5">Line total</p><p className="min-h-[44px] flex items-center font-bold">{fmt(l.qty*l.price)}</p>{p&&p.stock<l.qty&&<p className="text-xs text-red-600">Only {p.stock} in stock</p>}</div>
    <div className="col-span-4 sm:col-span-2"><button aria-label="Remove line" disabled={lines.length===1} onClick={()=>setLines(ls=>ls.filter((_,j)=>j!==i))} className="min-w-[44px] min-h-[44px] grid place-items-center rounded-xl text-red-600 hover:bg-red-50 disabled:opacity-30 w-full"><Trash2 size={18}/></button></div>
   </div>})}
   <Button variant="outline" onClick={()=>setLines(ls=>[...ls,{productId:db.products[0]?.id||0,qty:1,price:db.products[0]?.price||0}])}><Plus size={17}/> Add product</Button>
  </Card>
  <Card className="space-y-4"><h3 className="font-bold">Summary</h3>
   <Field label="Customer *"><select className={inputCls} value={customerId} onChange={e=>setCustomerId(Number(e.target.value))}>{db.customers.map(c=><option key={c.id} value={c.id}>{c.name} — {c.city}</option>)}</select></Field>
   <Field label="Status"><select className={inputCls} value={status} onChange={e=>setStatus(e.target.value)}><option>Pending</option><option>Paid</option><option>Delivered</option></select></Field>
   <div className="space-y-2 text-sm border-t dark:border-slate-800 pt-4"><div className="flex justify-between"><span className="text-slate-500">Subtotal</span><b>{fmt(subtotal)}</b></div><div className="flex justify-between"><span className="text-slate-500">Tax ({db.settings.taxRate}%)</span><b>{fmt(tax)}</b></div><div className="flex justify-between text-lg pt-2 border-t dark:border-slate-800"><span>Total</span><b className="text-teal-700">{fmt(subtotal+tax)}</b></div></div>
   <Button className="w-full !min-h-[48px]" onClick={submit}><CheckCircle2 size={18}/> Create order</Button>
   <p className="text-xs text-slate-400">On create: inventory stock decreases and a matching invoice appears in Finance.</p></Card>
 </div></div>}

export function OrderDetail(){
 const {id}=useParams();const {db,fmt,setDB,toast,markInvoicePaid}=useERP();const nav=useNavigate()
 const o=db.orders.find(x=>x.id===Number(id));const inv=db.invoices.find(i=>i.orderId===o?.id)
 if(!o)return <Card><Empty title="Order not found"/><div className="text-center"><Link className="text-teal-700 font-semibold" to="/sales">← Back to sales</Link></div></Card>
 const cust=db.customers.find(c=>c.id===o.customerId)
 const setStatus=(s:any)=>{setDB(d=>{const ord=d.orders.find(x=>x.id===o.id);if(ord)ord.status=s;const iv=d.invoices.find(i=>i.orderId===o.id);if(iv&&s==='Paid')iv.status='Paid';return d});toast(`Order #${o.id} marked ${s}`)}
 return <div><PageHead title={`Order #${o.id}`} sub={`${fmtDate(o.date)} · ${cust?.name||''}`}><Button variant="outline" onClick={()=>nav('/sales')}><ArrowLeft size={17}/> Sales</Button><Button variant="outline" onClick={()=>window.print()}><Printer size={17}/> Print</Button></PageHead>
 <div id="print-area" className="grid lg:grid-cols-3 gap-4 items-start">
  <Card className="lg:col-span-2"><h3 className="font-bold mb-4">Items</h3><div className="overflow-x-auto"><table className="w-full text-sm min-w-[420px]"><thead className="text-left text-xs uppercase text-slate-500"><tr><th className="py-2">Product</th><th>Qty</th><th>Price</th><th className="text-right">Total</th></tr></thead><tbody>{o.items.map((it,i)=>{const p=db.products.find(x=>x.id===it.productId);return <tr key={i} className="border-t dark:border-slate-800"><td className="py-3 font-medium">{p?.name||`Product #${it.productId}`}<span className="block text-xs text-slate-400">{p?.sku}</span></td><td>{it.qty}</td><td>{fmt(it.price)}</td><td className="text-right font-semibold">{fmt(it.qty*it.price)}</td></tr>})}</tbody></table></div>
   <div className="text-right space-y-1 mt-4 text-sm"><p>Subtotal: <b>{fmt(o.subtotal)}</b></p><p>Tax: <b>{fmt(o.tax)}</b></p><p className="text-lg">Total: <b className="text-teal-700">{fmt(o.total)}</b></p></div></Card>
  <div className="space-y-4">
   <Card><h3 className="font-bold mb-3">Status & invoice</h3><div className="mb-3"><Badge tone={statusTone(o.status)}>{o.status}</Badge></div>
    <div className="flex flex-wrap gap-2">{(['Pending','Paid','Delivered'] as const).map(s=><Button key={s} variant={o.status===s?'primary':'outline'} onClick={()=>setStatus(s)}>Mark {s}</Button>)}</div>
    {inv&&<div className="mt-4 border-t dark:border-slate-800 pt-4 text-sm"><p>Invoice <b>{inv.id}</b> · <Badge tone={statusTone(inv.status)}>{inv.status}</Badge></p><p className="text-slate-500 mt-1">{fmt(inv.amount)} · {fmtDate(inv.date)}</p>{inv.status!=='Paid'&&<Button className="mt-3 w-full" onClick={()=>{markInvoicePaid(inv.id);toast('Invoice marked as paid')}}>Mark invoice paid</Button>}<Link to="/finance" className="block text-center text-teal-700 font-semibold mt-3 min-h-[44px] pt-3">Open in Finance →</Link></div>}</Card>
   <Card><h3 className="font-bold mb-2">Customer</h3>{cust?<><p className="font-semibold">{cust.name}</p><p className="text-sm text-slate-500">{cust.email}<br/>{cust.phone} · {cust.city}</p><Link to={`/customers/${cust.id}`} className="text-teal-700 font-semibold text-sm inline-block mt-3 min-h-[44px] pt-2">View profile →</Link></>:<p className="text-sm text-slate-500">Customer removed</p>}</Card>
  </div></div></div>}
