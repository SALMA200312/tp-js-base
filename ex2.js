function testScope() {
 if (true) {
 var a = "var visible partout";
 let b = "let visible ici seulement";
 }
 console.log(a);
 console.log(b); // Pourquoi erreur ? car le variable b est definie a l'interieure seulement par let 
}
testScope(); 