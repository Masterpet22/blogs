const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.static('.'));
app.use(express.json());

app.post('/guardar', (req, res) => {
	const { nombre, comentario } = req.body;
	const entrada = `Nombre: ${nombre}\nComentario: ${comentario}\n---\n`;
	fs.appendFile('comentarios.txt', entrada, err => {
		if (err) {
			console.error('Error al guardar:', err);
			res.sendStatus(500);
		} else {
			res.sendStatus(200);
		}
	});
});

app.get('/comentarios', (req, res) => {
	fs.readFile('comentarios.txt', 'utf8', (err, data) => {
		if (err) {
			res.status(500).send('Error al leer los comentarios');
		} else {
			res.send(data);
		}
	});
});

app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
