document.addEventListener('DOMContentLoaded', () => {

    // Consejos Éticos" 
    const mostrarMasBtn = document.getElementById('mostrar-mas-consejos');
    if (mostrarMasBtn) {
        const consejosContainer = document.getElementById('consejos-lista');
        const nuevosConsejos = [
            "Consejo 6: Siempre verifica la información generada por la IA para asegurar su precisión y relevancia.",
            "Consejo 7: Utiliza la IA como una herramienta de apoyo, no como un reemplazo de tu propio pensamiento crítico.",
            "Consejo 8: Conoce las limitaciones de la IA y reconoce cuándo su uso no es apropiado para una tarea.",
            "Consejo 9: Cita las herramientas de IA que utilizaste, tal como citarías otras fuentes en tu trabajo.",
            "Consejo 10: Promueve el uso ético de la IA entre tus compañeros y comunidad."
        ];

        mostrarMasBtn.addEventListener('click', () => {
            nuevosConsejos.forEach(consejoTexto => {
                const nuevoConsejo = document.createElement('li');
                nuevoConsejo.textContent = consejoTexto;
                consejosContainer.appendChild(nuevoConsejo);
            });
            mostrarMasBtn.style.display = 'none';
        });
    }

//casos
    const modal = document.getElementById('modal');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDescripcion = document.getElementById('modal-descripcion');

    window.mostrarModal = (casoId) => {
        let titulo = '';
        let descripcion = '';

        switch (casoId) {
            case 'caso1':
                titulo = 'Caso 1: El Resumen de la Tarea (Uso Ético)';
                descripcion = 'El estudiante utilizó la IA para optimizar su tiempo, pero el trabajo final es original y demuestra su comprensión del material. La IA fue una herramienta, no un sustituto de su esfuerzo académico.';
                break;
            case 'caso2':
                titulo = 'Caso 2: El Ensayo Completo (Uso No Ético)';
                descripcion = 'Entregar un trabajo generado completamente por IA es una forma de plagio. No refleja el aprendizaje del estudiante ni su capacidad para desarrollar ideas, lo que va en contra de la honestidad académica.';
                break;
            case 'caso3':
                titulo = 'Caso 3: Trampa con IA examen final (Uso No Ético)';
                descripcion = 'Copiar y pegar código de IA en un examen final es una forma de trampa y plagio. La IA debe ser utilizada para apoyar, no para reemplazar tu trabajo o conocimiento. Las consecuencias pueden ser graves, incluyendo la reprobación del curso.';
                break;
        }

        modalTitulo.textContent = titulo;
        modalDescripcion.textContent = descripcion;
        modal.style.display = 'flex';
    };

    window.cerrarModal = () => {
        modal.style.display = 'none';
    };

    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };

   //Reflexiones de Estudiantes
    const formulario = document.getElementById('formulario-reflexion');
    const mensajesContainer = document.getElementById('mensajes-recibidos');
    const borrarMensajesBtn = document.getElementById('borrar-mensajes');

    const mostrarMensajes = () => {
        if (!mensajesContainer) return;

        mensajesContainer.innerHTML = '';
        const reflexiones = JSON.parse(localStorage.getItem('reflexiones')) || [];

        if (reflexiones.length === 0) {
            mensajesContainer.innerHTML = '<p>Aún no hay reflexiones. ¡Sé el primero en compartir la tuya!</p>';
            return;
        }

        reflexiones.forEach(reflexion => {
            const div = document.createElement('div');
            div.className = 'mensaje';
            div.innerHTML = `
                <h4>${reflexion.nombre} (${reflexion.correo})</h4>
                <p>${reflexion.mensaje}</p>
            `;
            mensajesContainer.appendChild(div);
        });
    };

    if (formulario) {
        formulario.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();

            if (nombre === '' || correo === '' || mensaje === '') {
                alert('Por favor, completa todos los campos para enviar tu reflexión.');
                return;
            }

            const nuevaReflexion = { nombre, correo, mensaje, fecha: new Date().toLocaleDateString() };
            let reflexiones = JSON.parse(localStorage.getItem('reflexiones')) || [];
            reflexiones.push(nuevaReflexion);
            localStorage.setItem('reflexiones', JSON.stringify(reflexiones));
            
            mostrarMensajes();
            alert('¡Gracias por tu reflexión! Se ha enviado correctamente.');
            formulario.reset();
        });
    }

    if (borrarMensajesBtn) {
        borrarMensajesBtn.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres borrar todos los mensajes?')) {
                localStorage.removeItem('reflexiones');
                mostrarMensajes();
                alert('Todos los mensajes han sido eliminados.');
            }
        });
    }

    // Cargar los mensajes al entrar a la página
    mostrarMensajes();

});