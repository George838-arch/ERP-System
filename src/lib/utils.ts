import {clsx,type ClassValue} from 'clsx';import {twMerge} from 'tailwind-merge'
export const cn=(...i:ClassValue[])=>twMerge(clsx(i))
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7)
export function fmtDate(d:string){try{return new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}catch{return d}}
export function pct(cur:number,prev:number){if(!prev)return 0;return Math.round(((cur-prev)/prev)*100)}
export function downloadCSV(filename:string,rows:string[][]){const csv=rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=filename;a.click()}
