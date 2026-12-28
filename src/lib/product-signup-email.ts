const entities:Record<string,string>={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}
const escape=(value:string)=>value.replace(/[&<>"']/g,char=>entities[char])

export function productSignupEmail({barber,contact,store,link}:{barber:boolean;contact:string;store:string;link:URL}){
 const product=barber?"BarberApp":"ERP Concessionária"
 const accent=barber?"#315e45":"#1d4f77"
 const greeting=`Olá, ${contact}!`
 const context=`Recebemos o cadastro de ${store} no ${product}. Confirme seu e-mail para continuar com a ativação e consultar as condições da assinatura.`
 const notice="O link é pessoal e vale por 24 horas. Se você não solicitou o cadastro, pode ignorar esta mensagem."
 return {
  subject:`${product} | Confirme seu cadastro`,
  text:`${greeting}\n\n${context}\n\nConfirmar cadastro: ${link.href}\n\n${notice}\n\nFIGO Softwares`,
  html:`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body style="margin:0;background:#f4f6f3;color:#202b24;font-family:Arial,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px">
   <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border:1px solid #dfe7de;border-radius:16px">
    <tr><td style="padding:20px 28px;background:${accent};color:#fff;font-size:20px;font-weight:bold;border-radius:16px 16px 0 0">${product}</td></tr>
    <tr><td style="padding:28px;line-height:1.6"><h1 style="font-size:24px;line-height:1.25;margin:0 0 16px">Confirme seu cadastro</h1>
     <p>${escape(greeting)}</p><p>${escape(context)}</p>
     <p style="margin:24px 0"><a href="${escape(link.href)}" style="display:inline-block;padding:12px 20px;background:${accent};color:#fff;border-radius:8px;text-decoration:none;font-weight:bold">Confirmar cadastro</a></p>
     <p style="font-size:13px;color:#55665c">${notice}</p><p style="font-size:13px;color:#55665c;margin-bottom:0">FIGO Softwares</p>
    </td></tr>
   </table>
  </td></tr></table></body></html>`,
 }
}
