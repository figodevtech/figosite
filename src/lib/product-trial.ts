import "server-only"
export async function trialDays(platform:"BARBERAPP"|"CONCESSIONARIA"):Promise<number|null>{
 try{
  const base=process.env.DEALER_CENTRAL_URL
  if(!base)return null
  const response=await fetch(new URL("/api/public/signup-settings",base),{cache:"no-store",signal:AbortSignal.timeout(4000)})
  if(!response.ok)return null
  const data=await response.json()
  const days=data[platform]
  return Number.isInteger(days)&&days>=0&&days<=90?days:null
 }catch{return null}
}
