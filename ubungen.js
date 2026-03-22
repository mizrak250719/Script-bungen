const personen = [
    {
        id: 1,
        name: "Lukas Huber",
        alter: 28,
        groesse: 182,
        geburtsdatum: "1997-05-12",
        herkunft: "Österreich",
        gewicht: 78.5
    },
    {
        id: 2,
        name: "Sarah Meyer",
        alter: 34,
        groesse: 165,
        geburtsdatum: "1991-11-20",
        herkunft: "Deutschland",
        gewicht: 62.0
    },
    {
        id: 3,
        name: "Mateo Rossi",
        alter: 19,
        groesse: 175,
        geburtsdatum: "2006-02-28",
        herkunft: "Italien",
        gewicht: 70.2
    },
    {
        id: 4,
        name: "Elena Fischer",
        alter: 45,
        groesse: 170,
        geburtsdatum: "1980-08-05",
        herkunft: "Schweiz",
        gewicht: 65.8
    },
    {
        id: 5,
        name: "Julian Novak",
        alter: 22,
        groesse: 190,
        geburtsdatum: "2003-12-15",
        herkunft: "Österreich",
        gewicht: 85.3
    },
    {
        id: 6,
        name: "Sophie Dubois",
        alter: 31,
        groesse: 168,
        geburtsdatum: "1994-03-10",
        herkunft: "Frankreich",
        gewicht: 59.5
    },
    {
        id: 7,
        name: "Erik Lindström",
        alter: 52,
        groesse: 185,
        geburtsdatum: "1973-10-22",
        herkunft: "Schweden",
        gewicht: 92.1
    }
];

console.log(`Es gibt ${personen.length} Einträge im Array.`);

const aelterAls30 = personen.filter(function(person) {
    return person.alter > 30;
});

console.log("Älter als 30:");
console.log(aelterAls30);



const namenMitAlter = personen.map(function(person) {
    return `${person.name} (${person.alter})`;
});

console.log("Name (Alter):");
console.log(namenMitAlter);


const namenAelterAls30 = personen
    .filter(function(person) {
        return person.alter > 30;
    })
    .map(function(person) {
        return person.name;
    });

console.log("Namen älter als 30:");
console.log(namenAelterAls30);


const summeAlter = personen.reduce(function(summe, person) {
    return summe + person.alter;
}, 0);

const durchschnitt = summeAlter / personen.length;

console.log("Durchschnittsalter:");
console.log(durchschnitt.toFixed(2));

const oesterreicher = personen
    .filter(function(person) {
        return person.herkunft === "Österreich";
    })
    .map(function(person) {
        return `${person.name} (${person.alter})`;
    });

console.log("Österreicher:");
console.log(oesterreicher);