import {useState} from 'react';import {useNavigate} from 'react-router-dom';import {Eye,EyeOff,Lock,User,AlertCircle,Building2} from 'lucide-react'
import {Button,inputCls} from '../components/ui';import {useERP} from '../store'
export default function Login(){
 const [u,setU]=useState('');const [p,setP]=useState('');const [show,setShow]=useState(false);const [err,setErr]=useState('');const nav=useNavigate();const {db}=useERP()
 const submit=(e:React.FormEvent)=>{e.preventDefault();if(u.trim()==='project'&&p==='project123'){localStorage.setItem('minierp_session','project');nav('/dashboard')}else setErr('Incorrect username or password. Please try again — check the demo account hint below.')}
 return <div className="min-h-[100dvh] bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 flex items-center justify-center p-4">
  <div className="w-full max-w-md">
   <div className="text-center mb-6"><div className="mx-auto w-16 h-16 rounded-3xl bg-teal-500 grid place-items-center text-white mb-4 shadow-xl"><Building2 size={30}/></div><h1 className="text-3xl font-extrabold text-white">MiniERP</h1><p className="text-teal-200 text-sm mt-1">Run your small business in one place — inventory, sales, customers & finance.</p></div>
   <form onSubmit={submit} className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl p-6 sm:p-8 space-y-4">
    <h2 className="text-xl font-bold">Welcome back</h2><p className="text-sm text-slate-500 -mt-2">Sign in to your dashboard</p>
    {err&&<div role="alert" className="flex gap-2 bg-red-50 dark:bg-red-950/40 border border-red-200 text-red-700 dark:text-red-300 rounded-xl px-3 py-3 text-sm"><AlertCircle size={18} className="shrink-0 mt-0.5"/>{err}</div>}
    <label className="block"><span className="text-xs font-semibold mb-1.5 block">Username</span><div className="relative"><User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input aria-label="Username" autoComplete="username" value={u} onChange={e=>{setU(e.target.value);setErr('')}} className={inputCls+' pl-10'} placeholder="Enter username"/></div></label>
    <label className="block"><span className="text-xs font-semibold mb-1.5 block">Password</span><div className="relative"><Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input aria-label="Password" type={show?'text':'password'} autoComplete="current-password" value={p} onChange={e=>{setP(e.target.value);setErr('')}} className={inputCls+' pl-10 pr-12'} placeholder="Enter password"/><button type="button" onClick={()=>setShow(s=>!s)} aria-label={show?'Hide password':'Show password'} className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] grid place-items-center text-slate-500">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>
    <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 min-h-[32px] cursor-pointer"><input type="checkbox" checked={show} onChange={e=>setShow(e.target.checked)} className="w-4 h-4 accent-teal-600"/> Show password</label>
    <Button type="submit" className="w-full !min-h-[48px] text-base">Sign in</Button>
    <div className="bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-xl px-4 py-3 text-sm text-teal-900 dark:text-teal-200 text-center">Demo account — <b>Username:</b> project &nbsp;|&nbsp; <b>Password:</b> project123</div>
   </form>
   <p className="text-center text-xs text-slate-400 mt-5">{db.products.length} products · {db.customers.length} customers · {db.orders.length} orders loaded</p>
  </div></div>}
