import fs from 'fs';
const path = './citas.json';
const citas = JSON.parse(fs.readFileSync(path, 'utf-8'));

const registrar = (nombre, edad, especie, color, enfermedad) => {
	const nuevaCita = {
		nombre: nombre,
		edad: edad,
		especie: especie,
		color: color,
		enfermedad: enfermedad,
	};
	citas.push(nuevaCita);
	fs.writeFileSync(path, JSON.stringify(citas));
	console.log(`✅ La cita de ${nombre} fue registrada correctamente`);
};

const leer = () => {
	citas.forEach((cita) => {
		console.log(cita);
	});
};

export { registrar, leer };