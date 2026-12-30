"use client"
import {useActionState,startTransition,useState} from "react"
import Link from "next/link"
import {ArrowRight,CheckCircle2} from "lucide-react"
import {signUp} from "./actions"
import {price} from "../plan"
import {BarberAddressField} from "@/components/barber-address-field"

const fields=[
  ["store","Nome da loja","text","Nome fantasia",100],
  ["cnpj","CNPJ","text","00.000.000/0000-00",18],
  ["contact","Nome do responsável","text","Nome completo",100],
  ["phone","WhatsApp com DDD","tel","(00) 00000-0000",16],
  ["email","E-mail do administrador","email","nome@loja.com.br",254]
] as const
export function Form({barber=false,trialDays}:{barber?:boolean;trialDays:number|null}){
 const business=barber?"barbearia":"loja"
 const monthly=barber?"R$ 99":price
  const [slug,setSlug]=useState("")
  const [message,submit,pending]=useActionState(signUp,"")
  if(message==="sent")return <div role="status" className="space-y-4 py-10"><CheckCircle2 className="size-12 text-emerald-600"/><h2 className="text-3xl font-bold">Confira seu e-mail</h2><p>Abra o link pessoal em 24 horas para confirmar o cadastro e iniciar sua assinatura.</p></div>
  return <form onSubmit={e=>{e.preventDefault(); const values=new FormData(e.currentTarget);startTransition(()=>submit(values))}} className="space-y-5">
    <h2 className="text-2xl font-bold tracking-tight">Dados da {business}</h2>
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map(([name,label,type,placeholder,max])=><label key={name} className={"text-sm font-semibold "+(name==="email"?"sm:col-span-2":"")}>{name==="store"?"Nome da "+business:label}
        <input name={name} type={type} required minLength={2} maxLength={max} placeholder={placeholder}
          className="mt-1.5 block w-full rounded-xl border border-violet-200 bg-white p-3 font-normal outline-none focus:ring-2 focus:ring-violet-600"/>
      </label>)}
    </div>
    {barber&&<BarberAddressField name="publicAddress" required inputClass="mt-1 block w-full rounded-xl border border-violet-200 bg-white p-3 outline-none focus:ring-2 focus:ring-violet-600" buttonClass="rounded-xl border border-violet-200 px-4 py-3 font-semibold text-violet-800 hover:bg-violet-50 disabled:opacity-60"/>}
    <label className="block text-sm font-semibold">Identificador da {business}
      <input name="slug" required minLength={3} maxLength={40} placeholder="premium" value={slug} onChange={e=>setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g,""))} className="mt-1 block w-full rounded-xl border border-violet-200 p-3 font-normal"/>
      {!barber&&<><span className="mt-2 block break-all font-normal text-violet-800">{slug||"premium"}.figosoftwares.com.br</span>
      <span className="block break-all font-normal text-slate-600">Painel: erp.{slug||"premium"}.figosoftwares.com.br</span></>}
    </label>
    <input type="hidden" name="product" value={barber?"barber":"dealer"}/>
    <input hidden name="website" tabIndex={-1} autoComplete="off"/>
    <label className="flex items-start gap-3 text-sm leading-relaxed"><input required name="accepted" type="checkbox" className="mt-1 size-4 shrink-0 accent-violet-700"/>
      <span>Solicito a assinatura de {monthly} por {business}/mês e li a <Link className="underline" href="/politica-de-privacidade" target="_blank">política de privacidade</Link>.</span></label>
    {message&&<p role="alert" className="text-sm font-semibold text-red-700">{message}</p>}
    <button disabled={pending} className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-700 p-4 font-bold text-white hover:bg-violet-800 disabled:opacity-60">{pending?"Enviando…":trialDays&&trialDays>0?"Começar teste grátis":"Solicitar cadastro"}<ArrowRight size={18}/></button>
    {barber&&<p className="text-sm text-slate-600">Você usará o mesmo e-mail para confirmar o cadastro e entrar no BarberApp. Se ele for diferente do e-mail do CNPJ, a FIGO validará o vínculo com a empresa.</p>}
    <p className="text-sm leading-relaxed text-slate-600">{trialDays&&trialDays>0?`${trialDays} dias grátis após ${barber?"o primeiro acesso":"confirmar o cadastro"}. Depois, a mensalidade será cobrada pelo Asaas.`:"Confirme seu e-mail para consultar as condições e ativar a assinatura pelo Asaas."}</p>
    {barber&&<Link href="https://central.figosoftwares.com.br/cadastro/barberapp/retomar" className="text-sm underline">Já confirmou o e-mail? Retome a ativação</Link>}
  </form>
}
