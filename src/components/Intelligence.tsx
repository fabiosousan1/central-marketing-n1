import { useEffect, useState } from "react";
import { Bot, Users, CalendarDays, Globe, RefreshCw, BarChart3 } from "lucide-react";

const modules = ["Visão geral","Assist","CRM","Agenda","Web","Recovery","Analytics"] as const;
type Module = typeof modules[number];
type Lead = { id: string; name: string; stage: string };
type Booking = { id: string; name: string; time: string };
const stages = ["Novo","Negociação","Proposta","Fechado"];
const icons = [Bot,Users,CalendarDays,Globe,RefreshCw,BarChart3];
export default function Intelligence() {
 const [tab,setTab] = useState<Module>("Visão geral");
 const [leads,setLeads] = useState<Lead[]>([]);
 const [bookings,setBookings] = useState<Booking[]>([]);
 const [ready,setReady] = useState(false);
 const [name,setName] = useState("");
 const [time,setTime] = useState("");
 const [question,setQuestion] = useState("");
 const [answer,setAnswer] = useState("");
 const [notice,setNotice] = useState("");
 useEffect(()=>{try {setLeads(JSON.parse(localStorage.getItem("avora-demo-leads") || "[]"));setBookings(JSON.parse(localStorage.getItem("avora-demo-bookings") || "[]"));} catch {setNotice("Não foi possível recuperar a demonstração.");} setReady(true);},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem("avora-demo-leads",JSON.stringify(leads));localStorage.setItem("avora-demo-bookings",JSON.stringify(bookings));}catch{setNotice("Armazenamento local indisponível.");}}},[ready,leads,bookings]);
 const field="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900";
 const action="rounded-xl bg-[#002D54] px-4 py-3 font-semibold text-white disabled:opacity-50";
 return <section id="intelligence" className="scroll-mt-24 bg-slate-50 px-5 py-16 text-slate-900">
 <div className="mx-auto max-w-6xl">
 <p className="font-bold uppercase tracking-widest text-orange-700">Avora Intelligence</p>
 <h2 className="mt-3 text-4xl font-black sm:text-5xl">Sua empresa trabalhando de forma mais inteligente.</h2>
 <p className="mt-4 max-w-2xl text-slate-600">Organize oportunidades, atendimento e agenda em uma única plataforma.</p>
 <p className="mt-4 rounded-lg bg-orange-100 p-3 text-sm text-orange-950">Demonstração local. Use somente dados fictícios. Não há IA real, login, envio de mensagens ou sincronização externa.</p>
 <div className="mt-8 grid gap-3 sm:grid-cols-3">{modules.slice(1).map((m,i)=>{const Icon=icons[i];return <button key={m} onClick={()=>{setTab(m);setName("");setNotice("");}} className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm hover:border-orange-500"><Icon className="mb-3 text-orange-700"/><strong>Avora {m}</strong></button>})}</div>
 <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">
 <nav aria-label="Módulos da demonstração" className="flex flex-wrap gap-2">{modules.map(m=><button key={m} aria-pressed={tab===m} onClick={()=>{setTab(m);setName("");setNotice("");}} className={"rounded-lg px-3 py-2 text-sm font-semibold "+(tab===m?"bg-[#002D54] text-white":"bg-slate-100")}>{m}</button>)}</nav>
 <h3 className="my-6 text-2xl font-bold">{tab}</h3>
 {(tab==="Visão geral"||tab==="Analytics")&&<div className="grid gap-3 sm:grid-cols-3">{[["Contatos",leads.length],["Agendamentos",bookings.length],["Negócios fechados",leads.filter(l=>l.stage==="Fechado").length]].map(([label,value])=><div key={label} className="rounded-xl bg-slate-100 p-5"><p>{label}</p><p className="text-3xl font-black">{value}</p></div>)}</div>}
 {tab==="CRM"&&<><form className="flex flex-wrap gap-2" onSubmit={e=>{e.preventDefault();if(name.trim()){setLeads(v=>[...v,{id:crypto.randomUUID(),name:name.trim(),stage:"Novo"}]);setName("");}}}><input aria-label="Nome fictício" placeholder="Nome fictício do contato" className={field} value={name} onChange={e=>setName(e.target.value)} required maxLength={100}/><button className={action}>Adicionar contato</button></form><div className="mt-4 grid gap-3 sm:grid-cols-2">{leads.map(l=><div key={l.id} className="rounded-xl border p-3"><strong>{l.name}</strong><select aria-label="Etapa" className={field} value={l.stage} onChange={e=>setLeads(v=>v.map(x=>x.id===l.id?{...x,stage:e.target.value}:x))}>{stages.map(s=><option key={s}>{s}</option>)}</select><button className="mt-2 text-sm underline" onClick={()=>setLeads(v=>v.filter(x=>x.id!==l.id))}>Excluir contato</button></div>)}</div></>}
 {tab==="Agenda"&&<><form className="grid gap-3" onSubmit={e=>{e.preventDefault();if(!name.trim()||!time)return;if(bookings.some(b=>b.time===time)){setNotice("Horário já ocupado.");return;}setBookings(v=>[...v,{id:crypto.randomUUID(),name:name.trim(),time}]);setName("");setTime("");setNotice("Agendamento demonstrativo criado.");}}}><input className={field} aria-label="Nome fictício" placeholder="Nome fictício" required value={name} onChange={e=>setName(e.target.value)}/><input className={field} aria-label="Data e hora" type="datetime-local" required value={time} onChange={e=>setTime(e.target.value)}/><button className={action}>Agendar</button></form>{bookings.map(b=><div key={b.id} className="mt-3 flex flex-wrap justify-between gap-2 rounded-lg border p-3"><span>{b.name} · {b.time.replace("T"," ")}</span><button className="underline" onClick={()=>setBookings(v=>v.filter(x=>x.id!==b.id))}>Cancelar</button></div>)}</>}
 {tab==="Assist"&&<form className="grid gap-3" onSubmit={e=>{e.preventDefault();const q=question.toLowerCase();setAnswer(/horário|horario|abre/.test(q)?"Na clínica fictícia, atendemos de segunda a sexta, das 9h às 18h.":/preço|valor|quanto/.test(q)?"Os valores dependem do serviço. A equipe humana pode enviar um orçamento.":/agend|marcar/.test(q)?"Experimente o módulo Agenda para simular um agendamento.":"Posso informar horários e orientar sobre agendamento. Para outras dúvidas, procure a equipe humana.");}}><p>Simulador de respostas administrativas de uma clínica fictícia.</p><input className={field} aria-label="Pergunta" value={question} onChange={e=>setQuestion(e.target.value)} required placeholder="Qual o horário de atendimento?"/><button className={action}>Testar resposta</button>{answer&&<p role="status" className="rounded-xl bg-slate-100 p-4">{answer}</p>}</form>}
 {tab==="Web"&&<p>Sites inteligentes: integração futura de formulários, atendimento e captação de contatos. Solicite um diagnóstico no site.</p>}
 {tab==="Recovery"&&<p>Recuperação de clientes: integração futura com consentimento, opção de descadastro e revisão humana. Nenhuma mensagem é enviada nesta demonstração.</p>}
 <p role="status" className="mt-3 text-sm">{notice}</p>
 <button className="mt-6 text-sm underline" onClick={()=>{setLeads([]);setBookings([]);setNotice("Dados demonstrativos apagados.");}}>Limpar dados da demonstração</button>
 </div><a href="#diagnostico" className="mt-6 inline-block rounded-xl bg-[#002D54] px-6 py-3 font-bold text-white">Solicitar diagnóstico</a></div></section>;
}
