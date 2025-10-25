import { registrar, leer } from './operaciones.mjs';

const argumentos = process.argv.slice(2);
if (argumentos[0] === 'registrar') {
	registrar(
		argumentos[1],
		argumentos[2],
		argumentos[3],
		argumentos[4],
		argumentos[5]
	);
} else if (argumentos[0] === 'leer') {
	leer();
} else if (argumentos[0] !== registrar && argumentos[0] !== leer) {
	console.log(
		'⚠️ Comando no reconocido. Por favor ingrese "registrar" o "leer" después de "node index.js"'
	);
}
