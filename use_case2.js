const fluxDechets = [
    {id: 1, secteur: "Medina", poidsKG: 450, statut: "Non-traite"},
    {id: 2, secteur: "Yoff", poidsKG: 1200, statut: "Non-traite"},
    {id: 3, secteur: "Medina", poidsKG: 300, statut: "traite"},
    {id: 4, secteur: "Medina", poidsKG: 600, statut: "Non-traite"},
];

const signalementNonTraite = fluxDechets.filter((signal) => signal.statut ==="Non-traite" && signal.secteur ==="Medina");
console.log(signalementNonTraite)

const poidsTotal = signalementNonTraite.reduce((acc, poidSignal) =>{
    return acc + poidSignal.poidsKG
}, 0);
console.log(poidsTotal)