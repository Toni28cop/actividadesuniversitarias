// Variable global para almacenar las reservas. Actúa como nuestra base de datos temporal.
let reservas = [];
// Variable para saber si estamos editando un registro. -1 significa que no estamos editando.
let indiceEditar = -1;

 // Función principal para registrar una nueva reserva o actualizar una existente.
 
function registrarReserva() {
  // Obtener los valores de los campos del formulario.
  // .trim() elimina espacios en blanco al inicio y al final.
  const nombre = document.getElementById('nombre').value.trim();
  const matricula = document.getElementById('matricula').value.trim();
  const actividad = document.getElementById('actividad').value;
  const fecha = document.getElementById('fecha').value;

  // 1. Validación: Campos vacíos
  if (nombre === '' || matricula === '' || actividad === '' || fecha === '') {
    alert("Por favor, complete todos los campos.");
    return; // Detiene la ejecución de la función si hay campos vacíos.
  }

  // 2. Validación: Código de matrícula (8 caracteres alfanuméricos)
  // Se utiliza una expresión regular "^[a-zA-Z0-9]{8}$" para validar el formato.
  const regexMatricula = /^[a-zA-Z0-9]{8}$/;
  if (!regexMatricula.test(matricula)) {
    alert("El código de matrícula debe tener exactamente 8 caracteres alfanuméricos.");
    return;
  }

  // 3. Validación: Fecha (no puede ser anterior a hoy)
  const fechaSeleccionada = new Date(fecha + 'T00:00:00'); // Asegura que la hora no afecte la comparación
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0); // Resetea la hora para comparar solo fechas

  if (fechaSeleccionada < hoy) {
    alert("Las reservas solo estan disponibles para hoy o a futuro.");
    return;
  }

  // Crear un objeto 'reserva' con los datos del formulario.
  const reserva = { nombre, matricula, actividad, fecha };

  // Decidir si es un nuevo registro o una actualización
  if (indiceEditar === -1) {
    // Si no estamos editando, se agrega la nueva reserva al arreglo.
    reservas.push(reserva);
  } else {
    // Si estamos editando, se actualiza la reserva en la posición 'indiceEditar'.
    reservas[indiceEditar] = reserva;
    indiceEditar = -1; // Reseteamos el índice de edición.
    document.getElementById('cancelarBtn').classList.add('d-none'); // Ocultamos el botón 'Cancelar'.
  }

  limpiarFormulario();
  mostrarReservas(); // Actualizamos la tabla para reflejar los cambios.
}


//Muestra todas las reservas en la tabla HTML.
function mostrarReservas() {
  const tabla = document.getElementById('tablaReservas');
  tabla.innerHTML = ''; // Limpiamos la tabla antes de volver a dibujarla.

  // Recorremos el arreglo de reservas y creamos una fila <tr> por cada una.
  reservas.forEach((r, i) => {
    tabla.innerHTML += `
      <tr>
        <td>${r.nombre}</td>
        <td>${r.matricula}</td>
        <td>${r.actividad}</td>
        <td>${r.fecha}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editarReserva(${i})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="eliminarReserva(${i})">Eliminar</button>
        </td>
      </tr>`;
  });
}

/**
 * Prepara el formulario para editar una reserva existente.
 * @param {number} i - El índice de la reserva a editar.
 */
function editarReserva(i) {
  const r = reservas[i]; // Obtenemos la reserva del arreglo.
  // Llenamos el formulario con los datos de la reserva seleccionada.
  document.getElementById('nombre').value = r.nombre;
  document.getElementById('matricula').value = r.matricula;
  document.getElementById('actividad').value = r.actividad;
  document.getElementById('fecha').value = r.fecha;
  
  indiceEditar = i; // Guardamos el índice de la reserva que estamos editando.
  document.getElementById('cancelarBtn').classList.remove('d-none'); // Mostramos el botón 'Cancelar Edición'.
}

/**
 * Elimina una reserva del arreglo.
 * @param {number} i - El índice de la reserva a eliminar.
 */
function eliminarReserva(i) {
  // Pedimos confirmación al usuario antes de eliminar.
  if (confirm("¿Estás seguro de que deseas eliminar esta reserva?")) {
    reservas.splice(i, 1); // Eliminamos 1 elemento en la posición 'i'.
    mostrarReservas(); // Actualizamos la tabla.
  }
}


//Cancela el modo de edición y limpia el formulario.
 
function cancelarEdicion() {
  limpiarFormulario();
  indiceEditar = -1; // Reseteamos el índice para volver al modo de registro.
  document.getElementById('cancelarBtn').classList.add('d-none'); // Ocultamos el botón 'Cancelar'.
}


//Limpia todos los campos del formulario.
 
function limpiarFormulario() {
  // Resetea el formulario a sus valores iniciales.
  document.getElementById('formularioReserva').reset();
}

// Llama a esta función al cargar la página para que la tabla no aparezca vacía si ya hay datos.
mostrarReservas();