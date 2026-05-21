const stocksBoutiques = [
    {boutique: "TechDakar", stocks: ["RTX 4090", "RTX 4060 Ti"]},
    {boutique: "GalsenDigital", stocks: ["Tensor Core H100", "RTX 4090"]},
]

const global = stocksBoutiques.reduce((acc,tabl) =>{
    return acc.concat(tabl.stocks)
},[])
console.log(global)