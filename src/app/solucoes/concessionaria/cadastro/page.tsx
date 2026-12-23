import {trialDays} from "@/lib/product-trial"
﻿import { ProductSignup } from "@/components/site/product-signup";
import { price } from "../plan";
import { Form } from "./form";

export const metadata={title:"Cadastre sua loja | ERP Concessionária",alternates:{canonical:"/solucoes/concessionaria/cadastro"}};
export default async function Cadastro(){
 const days=await trialDays("CONCESSIONARIA")
 return <ProductSignup name="ERP Concessionária" title="Cadastre sua loja" price={price} unit="loja" accent="violet" image="/images/solutions/concessionaria/loja.jpg" alt="Atendimento na loja de veículos" back="/solucoes/concessionaria" benefits={["Catálogo com seu logo e suas cores","Estoque, clientes e vendas","Financeiro e permissões por perfil"]}><Form trialDays={days}/></ProductSignup>
}
