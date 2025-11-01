var x = 5;
let y = 10;
const z = 15;
var x=20; //on peut utiliser la meme variable quand on a var 
y=40
//const z=10;
//let y=4; on ne peut pas utiliser la meme  variable qu'on utilise let et const 
function testScope() {
 if (true) {
   var a = "var visible partout";
   let b = "let visible ici seulement";
 }
 console.log(a);
 //console.log(b); // Pourquoi erreur ? hors de la condition ne peut pas étre visible
}
testScope();


function sayHello(name) {
 return `Bonjour ${name}`;
}
 
const sayHelloArrow = (name) =>` Bonjour ${name}`; // hérite du this du contexte parent 
console.log(sayHello("Inass"));
console.log(sayHelloArrow("khadija"));



const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);//this fait référence à l’objet person
  },
 // sayHelloArrow: () => {
    //console.log("Bonjour " + this.name); //this.name ne pointe pas vers person mais vers le contexte global
 // },
};

person.sayHello();
//person.sayHelloArrow();



import message, { PI, carre } from "./mathUtils.js";

message(); // 📘 Module mathUtils chargé !//l’export par défaut
console.log("PI =", PI);//l' exports nommé
console.log("Carré de 5 =", carre(5));//L' exports nommé


const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");//Ajoute "kiwi" à la fin du tableau
console.log(fruits);
fruits.pop();//Supprime le dernier élément du tableau
console.log(fruits);


const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));//map Transforme chaque élément

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));//filter Garde seulement certains éléments

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0)); //reduce Combine tous les éléments en une seule valeur

console.log(nums.find(n => n > 3));//Cherche le premier élément du tableau qui satisfait la condition n > 3
console.log(nums.some(n => n < 0));//Vérifie s’il existe au moins un élément qui satisfait la condition n < 0
console.log(nums.every(n => n > 0));//Vérifie si tous les éléments satisfont la condition n > 0



const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;//On extrait directement les propriétés name et city de l’objet user
console.log(`${name} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;//extrait la propriété name et la renomme en fullName et rest récupère toutes les autres propriétés restantes dans un nouvel objet
console.log(fullName);
console.log(rest);

const p = new Promise((resolve) => {//Une Promise représente une opération asynchrone
  setTimeout(() => resolve("Opération terminée !"), 2000);//setTimeout simule une tâche qui prend 2 secondes
});

p.then(result => console.log(result));//then reçoit le résultat et l’affiche dans la console


async function getUsers() {//async rend une fonction asynchrone : elle retourne une Promise
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");//await attend la fin de l'opération fetch
    const data = await res.json();//res.json() transforme la réponse HTTP en objet JavaScript
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();


const nom = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${nom}, il est ${hour}h`);//Les template literals permettent d’intégrer des variables avec ${...}


const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];//L’opérateur spread (...) déplie un tableau
console.log(arr2);

function sum(...numbers) {//L’opérateur rest (...numbers) permet de recevoir plusieurs arguments sous forme de tableau
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));


const settings = { theme: null };
console.log(settings.theme ?? "light"); // light//L’opérateur nullish coalescing (??) renvoie la valeur de droite seulement si celle de gauche est null ou undefined

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined//L’opérateur optional chaining (?.) évite les erreurs si une propriété n’existe pas


const produits = [ // j'ai créer un tableau produits contenant des objets (nom, prix, date d’expiration)
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
  { nom: "Beurre", prix: 12, expireLe: "2023-11-01" },
  { nom: "Fromage", prix: 20, expireLe: "2025-06-30" }
];

const aujourdHui = new Date();//aujourdHui contient la date actuelle

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);//filter() sélectionne uniquement les produits non expirés
const total = valides.reduce((s, p) => s + p.prix, 0);//reduce() calcule le total des prix de ces produits valides

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");

















