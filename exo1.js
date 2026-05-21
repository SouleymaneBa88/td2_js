const candidatsBruts=[
    {id:1, nom:"Aby", specialite:"Django", actif: true, email: "aby@gmail.com"},
    {id:2, nom:"Mame Saye", specialite:"Java/springboot", actif: false, email: ""},
    {id:3, nom:"Aissata", specialite:"Ollama LLM", actif: true, email: "aiss@gmail.com"},
    {id:4, nom:"Birane", specialite:"Vue.js", actif: true, email: ""}
]

const CandidatsInactif = candidatsBruts.filter((candidat) => !candidat.actif  || !candidat.email);
console.log(CandidatsInactif)

const resultat = candidatsBruts
.filter(c =>c.actif && c.email)
.map(c=>  `Notification envoyée à ${c.nom} ${c.email} pour la spécialité ${c.specialite} Status ${c.actif}` );
console.log(resultat);