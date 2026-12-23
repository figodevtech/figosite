import { ProductSignup } from "@/components/site/product-signup";
import {Form} from "../../concessionaria/cadastro/form"
import {trialDays} from "@/lib/product-trial"

export const metadata={title:"Cadastre sua barbearia | BarberApp",alternates:{canonical:"/solucoes/barberapp/cadastro"}};
export default async function Page(){
 const days=await trialDays("BARBERAPP")
 return <ProductSignup name="BarberApp" title="Cadastre sua barbearia" price="R$ 99" unit="barbearia" accent="sage" image="/images/solutions/barberapp/barbershop.webp" alt="Profissional atendendo um cliente em uma barbearia" back="/solucoes/barberapp" benefits={["Agenda e cadastro de clientes","Profissionais, serviços e preços","Financeiro e página pública"]}>
   <Form barber trialDays={days}/>
 </ProductSignup>;
}
