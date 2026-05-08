async function cargarJuegos() {

  const respuesta =
    await fetch("http://localhost:3000/juegos");

  const juegos = await respuesta.json();

  const tabla =
    document.getElementById("tabla-juegos");

  juegos.forEach(juego => {

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${juego.id}</td>
      <td>${juego.nombre}</td>
    `;

    tabla.appendChild(fila);
  });
}

cargarJuegos();