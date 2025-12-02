//Script inicial de ModaGlobal

function validarContacte(nom, email, missatge) {
	if (!nom || !email || !missatge) {
		console.log("No es pot enviar el formulari amb camps buits.");
		return false;
	}
	console.log("Formulari correcte. Enviant dades...");
	return true;
}

console.log("Script de ModaGlobal carregat (versió Marta)");
