"use server"
import {Resend} from "resend"
import {headers} from "next/headers"
import {createHash} from "node:crypto"
import {productSignupEmail} from "../../../../lib/product-signup-email"


const attempts=new Map<string,{expires:number;count:number}>()

export async function signUp(_:string,form:FormData){
 const barber=form.get("product")==="barber"
 const priceCents=barber?9900:19900
  const key=process.env.DEALER_SIGNUP_KEY
  const unavailable="Cadastro indisponível no momento. Tente novamente mais tarde."
  if(!key || !process.env.DEALER_CENTRAL_URL || !process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL)return unavailable
  const get=(name:string)=>String(form.get(name)||"").trim()
  const publicAddress=get("publicAddress").replace(/\s+/g," ")
  if(barber&&(publicAddress.length<8||publicAddress.length>300))return "Informe o endereço de atendimento da barbearia."
  if(get("website")||get("accepted")!=="on")return "Confirme a leitura das condições para continuar."
  const h=await headers()
  const now=Date.now()
  for(const [id,a] of attempts)if(a.expires<=now)attempts.delete(id)
  const id=createHash("sha256").update(h.get("x-vercel-forwarded-for")||h.get("x-real-ip")||"local").digest("hex")
  const attempt=attempts.get(id)??{expires:now+600000,count:0}
  attempts.set(id,attempt)
  if(++attempt.count>8)return "Muitas tentativas. Aguarde dez minutos."
  try {
    const url=new URL(barber?"/api/public/barber-signup":"/api/public/dealer-signup",process.env.DEALER_CENTRAL_URL)
    if(url.protocol!=="https:"&&!["localhost","127.0.0.1"].includes(url.hostname))return unavailable
    const result=await fetch(url,{method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000),
      headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},
      body:JSON.stringify({slug:get("slug").toLowerCase(),store:get("store"),cnpj:get("cnpj").replace(/\D/g,""),contact:get("contact"),
        email:get("email"),phone:get("phone").replace(/\D/g,""),accepted:true,monthly_cents:priceCents,...(barber?{public_address:publicAddress}:{})})})
    if(result.status===409)return "Este identificador ja esta em uso. Escolha outro."
    if(result.status===400)return "Confira o identificador, o CNPJ, o e-mail e o telefone com DDD."
    if(!result.ok)return unavailable
    const reply=await result.json()
    if(!reply.received)return unavailable
    if(reply.verification&&process.env.RESEND_API_KEY&&process.env.RESEND_FROM_EMAIL){
      const link=new URL(barber?"/cadastro/barberapp/confirmar":"/cadastro/concessionaria/confirmar",url)
      link.searchParams.set("codigo",reply.verification)
      try{
        const sent=await new Resend(process.env.RESEND_API_KEY).emails.send({
          from:process.env.RESEND_FROM_EMAIL,to:[get("email")],
          ...productSignupEmail({barber,contact:get("contact"),store:get("store"),link})
        })
        if(!sent.error)return "sent"
      }catch{return unavailable}
    }
    return unavailable
  } catch{return unavailable}
}
