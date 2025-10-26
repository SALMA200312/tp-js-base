async function getUsers() {
 try {
 const res = await
fetch("https://jsonplaceholder.typicode.com/users");//appel api
 const data = await res.json();
 console.log(data);
 } catch (e) {
 console.error("Erreur :", e.message);
 }
}
getUsers(); 
//numero id et nom prenom email adresses phone et website company 