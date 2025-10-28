
window.addEventListener('DOMContentLoaded', () => {
	fetch('/comentarios')
		.then(res => res.text())
		.then(texto => {
			const vista = document.getElementById('vistaComentarios');
			const bloques = texto.trim().split('---\n');
			bloques.forEach(bloque => {
				if (bloque.trim()) {
					const [nombreLinea, comentarioLinea] = bloque.trim().split('\n');
					const nombre = nombreLinea.replace('Nombre: ', '');
					const comentario = comentarioLinea.replace('Comentario: ', '');
					vista.innerHTML += `
            <div class="comentario">
              <p>${nombre}</p>
              <p>${comentario}</p>
              <hr>
            </div>
          `;
				}
			});
		});
});
const enviar = document.getElementById('enviar')
const vista = document.getElementById('vistaComentarios')
enviar.addEventListener('click', () => {
	const nombre = document.getElementById('nombre').value;
	const comentario = document.getElementById('comentario').value;

	fetch('/guardar', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ nombre, comentario })
	})
		.then(() => {
			const vista = document.getElementById('vistaComentarios');
			vista.innerHTML += `
            <div class="comentario">
                <p>${nombre}</p>
                <p>${comentario}</p>
                <hr>
            </div>
        `;
			document.getElementById('nombre').value = "";
			document.getElementById('comentario').value = "";
		});
})