export const priceCents = 19900
export const price = (priceCents/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL",minimumFractionDigits:0})
