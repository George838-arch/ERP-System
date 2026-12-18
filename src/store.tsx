import React,{createContext,useContext,useEffect,useMemo,useState,useCallback} from 'react'
import type {DB} from './types';import {buildSeed} from './data/seed';import {uid} from './lib/utils'
const KEY='minierp_v3'
function load():DB{try{const r=localStorage.getItem(KEY);if(r){const d=JSON.parse(r);if(d.products&&d.orders)return d}}catch{}return buildSeed()}
interface Ctx{db:DB;setDB:(f:(d:DB)=>DB)=>void;fmt:(n:number)=>string;toast:(msg:string,type?:'success'|'error')=>void;reset:()=>void;createOrder:(o:{customerId:number;items:{productId:number;qty:number;price:number}[];status:any})=>number;receivePO:(id:string)=>void;markInvoicePaid:(id:string)=>void}
const C=createContext<Ctx>(null!);export const useERP=()=>useContext(C)
const SYM:Record<string,string>={EGP:'EGP ',USD:'$ ',EUR:'€ ',SAR:'SAR ',AED:'AED '}
export function ERPProvider({children}:{children:React.ReactNode}){
 const [db,setDbState]=useState<DB>(load);const [toasts,setToasts]=useState<{id:string;msg:string;type:string}[]>([])
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(db))},[db])
 const toast=useCallback((msg:string,type='success')=>{const id=uid();setToasts(t=>[...t,{id,msg,type}]);setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3500)},[])
 const setDB=useCallback((f:(d:DB)=>DB)=>setDbState(prev=>f(structuredClone(prev))),[])
 const fmt=useCallback((n:number)=>`${SYM[db.settings.currency]||db.settings.currency+' '}${Math.round(n).toLocaleString()}`,[db.settings.currency])
 const reset=()=>{const s=buildSeed();setDbState(s);localStorage.setItem(KEY,JSON.stringify(s));toast('Demo data has been reset')}
 const createOrder=useCallback((o:{customerId:number;items:{productId:number;qty:number;price:number}[];status:any})=>{
   let newId=0;setDbState(prev=>{const d=structuredClone(prev);newId=Math.max(0,...d.orders.map(x=>x.id))+1
    const subtotal=o.items.reduce((s,i)=>s+i.qty*i.price,0);const tax=Math.round(subtotal*d.settings.taxRate/100);const total=subtotal+tax;const date=new Date().toISOString().slice(0,10)
    const order={id:newId,customerId:o.customerId,date,items:o.items,subtotal,tax,total,status:o.status};d.orders.unshift(order)
    o.items.forEach(it=>{const p=d.products.find(x=>x.id===it.productId);if(p)p.stock=Math.max(0,p.stock-it.qty)})
    const invNum=Math.max(2000,...d.invoices.map(v=>parseInt(v.id.replace('INV-',''))||2000))+1
    d.invoices.unshift({id:`INV-${invNum}`,orderId:newId,date,amount:total,status:o.status==='Paid'?'Paid':'Unpaid'});return d});return newId},[])
 const receivePO=useCallback((id:string)=>{setDbState(prev=>{const d=structuredClone(prev);const po=d.purchaseOrders.find(p=>p.id===id);if(!po||po.status==='Received')return prev;po.status='Received';const prod=d.products.find(p=>p.id===po.productId);if(prod)prod.stock+=po.qty;d.expenses.unshift({id:`EXP-${uid()}`,date:new Date().toISOString().slice(0,10),description:`Purchase ${po.id} — ${prod?.name||''}`,amount:po.total,category:'Inventory Purchase'});return d})},[])
 const markInvoicePaid=useCallback((id:string)=>{setDbState(prev=>{const d=structuredClone(prev);const inv=d.invoices.find(i=>i.id===id);if(inv){inv.status='Paid';const ord=d.orders.find(o=>o.id===inv.orderId);if(ord&&ord.status==='Pending')ord.status='Paid'}return d})},[])
 const val=useMemo(()=>({db,setDB,fmt,toast,reset,createOrder,receivePO,markInvoicePaid}),[db,setDB,fmt,toast,createOrder,receivePO,markInvoicePaid])
 return <C.Provider value={val}>{children}
  <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-[90vw]">{toasts.map(t=><div key={t.id} className={`px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${t.type==='error'?'bg-red-600':'bg-teal-600'}`}>{t.msg}</div>)}</div>
 </C.Provider>
}
