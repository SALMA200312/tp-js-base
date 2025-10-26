function sayHello(name) {
 return `Bonjour ${name}`;//fonction classique est long
}
const sayHelloArrow = (name) => `Bonjour ${name}`; //fonction fleche est courte
console.log(sayHello("salma"));
console.log(sayHelloArrow("salma"));
//les deux fonction affiche meme resultat