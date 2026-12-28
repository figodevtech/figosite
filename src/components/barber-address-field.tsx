"use client"

import { useEffect, useRef, useState } from "react"

type Address = {cep:string;street:string;number:string;extra:string;neighborhood:string;city:string;state:string}
const formatCep=(value:string)=>value.replace(/\D/g,"").slice(0,8).replace(/^(\d{5})(\d)/,"$1-$2")
const formatAddress=(value:Address)=>[value.street,value.number,value.extra,value.neighborhood,
 [value.city,value.state.toUpperCase()].filter(Boolean).join(" - "),`CEP ${value.cep}`].map(part=>part.trim()).filter(Boolean).join(", ")

export function BarberAddressField({name,initialAddress="",required=false,inputClass="",buttonClass="secondary"}:{name:string;initialAddress?:string;required?:boolean;inputClass?:string;buttonClass?:string}){
 const [cep,setCep]=useState(()=>initialAddress.match(/\b\d{5}-?\d{3}\b/)?.[0]??"")
 const [manual,setManual]=useState(initialAddress)
 const [address,setAddress]=useState<Address|null>(null)
 const [busy,setBusy]=useState(false)
 const [message,setMessage]=useState("")
 const request=useRef<AbortController|null>(null)
 useEffect(()=>()=>request.current?.abort(),[])

 async function lookup(){
  const digits=cep.replace(/\D/g,"")
  if(digits.length!==8){setMessage("Informe um CEP com 8 dígitos.");return}
  request.current?.abort()
  const controller=new AbortController()
  request.current=controller
  setBusy(true);setMessage("")
  const timer=window.setTimeout(()=>controller.abort(),5500)
  try{
   const response=await fetch(`https://viacep.com.br/ws/${digits}/json/`,{signal:controller.signal})
   if(!response.ok)throw Error("lookup")
   const data=await response.json()
   if(request.current!==controller)return
   if(data?.erro===true||data?.erro==="true"){setMessage("CEP não encontrado. Confira o número ou informe o endereço manualmente.");return}
   if(typeof data?.localidade!=="string"||!data.localidade.trim()||typeof data.uf!=="string"||!/^[A-Z]{2}$/.test(data.uf))throw Error("lookup")
   const same=address?.cep===formatCep(digits)
   setAddress({cep:formatCep(digits),street:typeof data.logradouro==="string"?data.logradouro.trim():"",number:same?address.number:"",extra:same?address.extra:"",neighborhood:typeof data.bairro==="string"?data.bairro.trim():"",city:data.localidade.trim(),state:data.uf})
   setMessage("CEP encontrado. Confira os dados e complete o número e o complemento.")
  }catch{
   if(request.current===controller)setMessage("Não foi possível consultar o CEP. Você pode preencher o endereço manualmente.")
  }finally{
   window.clearTimeout(timer)
   if(request.current===controller){request.current=null;setBusy(false)}
  }
 }
 function update(key:keyof Address,value:string){setAddress(previous=>previous?{...previous,[key]:value}:previous)}
 return <fieldset className="grid min-w-0 gap-3">
  <legend className="mb-2 font-semibold">Endereço de atendimento</legend>
  <div className="flex flex-wrap items-end gap-2">
   <label className="min-w-0">CEP<input className={inputClass} value={cep} inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" onChange={event=>{request.current?.abort();request.current=null;setBusy(false);setMessage("");setCep(formatCep(event.target.value))}} onKeyDown={event=>{if(event.key==="Enter"){event.preventDefault();void lookup()}}}/></label>
   <button type="button" className={buttonClass} disabled={busy} onClick={()=>void lookup()}>{busy?"Buscando…":"Buscar CEP"}</button>
  </div>
  {message&&<p role="status" className="text-sm">{message}</p>}
  {address?<>
   <input type="hidden" name={name} value={formatAddress(address)}/>
   <div className="grid gap-3 sm:grid-cols-2">
    <label>Logradouro<input className={inputClass} value={address.street} onChange={e=>update("street",e.target.value)} maxLength={100} required autoComplete="address-line1"/></label>
    <label>Número<input className={inputClass} value={address.number} onChange={e=>update("number",e.target.value)} maxLength={15} placeholder="Ex. 25 ou s/n" required/></label>
    <label>Complemento<input className={inputClass} value={address.extra} onChange={e=>update("extra",e.target.value)} maxLength={40} autoComplete="address-line2"/></label>
    <label>Bairro<input className={inputClass} value={address.neighborhood} onChange={e=>update("neighborhood",e.target.value)} maxLength={50}/></label>
    <label>Cidade<input className={inputClass} value={address.city} onChange={e=>update("city",e.target.value)} maxLength={65} required autoComplete="address-level2"/></label>
    <label>UF<input className={inputClass} value={address.state} onChange={e=>update("state",e.target.value.toUpperCase())} maxLength={2} pattern="[A-Z]{2}" required autoComplete="address-level1"/></label>
   </div>
   <button type="button" className={buttonClass+" w-fit"} onClick={()=>{setManual(formatAddress(address));setAddress(null);setMessage("")}}>Editar endereço em texto</button>
  </>:<label>Endereço completo<input className={inputClass} name={name} value={manual} onChange={e=>setManual(e.target.value)} required={required} minLength={required?8:undefined} maxLength={300} autoComplete="street-address" placeholder="Rua, número, bairro, cidade/UF e CEP"/></label>}
  <p className="text-xs">Esse endereço será mostrado aos clientes e incluído nas reservas salvas no calendário.</p>
 </fieldset>
}
