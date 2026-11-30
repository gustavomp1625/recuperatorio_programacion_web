const lista = {
  juegos: [
    { "id": "1", "titulo": "Minecraft", "genero": "Sandbox", "anio": 2011, "puntaje": 9.2, "disponible": true, "icono": "🧱" },
    { "id": "2", "titulo": "Tetris", "genero": "Puzzle", "anio": 1984, "puntaje": 8.8, "disponible": true, "icono": "🟦" },
    { "id": "3", "titulo": "Hollow Knight", "genero": "Plataformas", "anio": 2017, "puntaje": 9.0, "disponible": true, "icono": "🦋" },
    { "id": "4", "titulo": "Celeste", "genero": "Plataformas", "anio": 2018, "puntaje": 8.9, "disponible": false, "icono": "🍓" },
    { "id": "5", "titulo": "Stardew Valley", "genero": "Simulación", "anio": 2016, "puntaje": 9.1, "disponible": true, "icono": "🌾" },
    { "id": "6", "titulo": "Among Us", "genero": "Multijugador", "anio": 2018, "puntaje": 7.4, "disponible": true, "icono": "🚀" },
    { "id": "7", "titulo": "Rocket League", "genero": "Deportes", "anio": 2015, "puntaje": 8.2, "disponible": false, "icono": "⚽" },
    { "id": "8", "titulo": "FIFA 23", "genero": "Deportes", "anio": 2022, "puntaje": 6.9, "disponible": true, "icono": "🏆" },
    { "id": "9", "titulo": "Portal 2", "genero": "Puzzle", "anio": 2011, "puntaje": 9.5, "disponible": true, "icono": "🌀" },
    { "id": "10", "titulo": "Hades", "genero": "Acción", "anio": 2020, "puntaje": 9.3, "disponible": false, "icono": "🔥" },
    { "id": "11", "titulo": "Elden Ring", "genero": "Acción", "anio": 2022, "puntaje": 9.4, "disponible": true, "icono": "🗡️" },
    { "id": "12", "titulo": "Terraria", "genero": "Sandbox", "anio": 2011, "puntaje": 8.6, "disponible": true, "icono": "🌳" }
  ]
}

export function buscarPorTitulo(juegos, texto) {
  const textoBuscado = texto.toLowerCase();

  const portitulo = juegos.filter((juego) =>
    juego.titulo.toLowerCase().includes(textoBuscado)
  );

  console.log(portitulo);
  return portitulo;
}

buscarPorTitulo(lista.juegos, "Minecraft");


console.log("--------------------------------------------------------------");


export function filtrarPorGenero(juegos, genero) {
  if (genero === "Todos") {
    console.log(juegos);
  }

  const generoBuscado = genero.toLowerCase();

  const juego_filtrado = juegos.filter(
    (juego) => juego.genero.toLowerCase() === generoBuscado
  );

  console.log(juego_filtrado);
}

filtrarPorGenero(lista.juegos, "Todos")

console.log("--------------------------------------------");

export function buscarPorId(juegos, id) {

    const id_buscado = juegos.find((juego) => 
    juego.id == id
    );

    console.log(id_buscado);
}

buscarPorId(lista.juegos, 12)

console.log("--------------------------------------------");

export function hayNoDisponibles(juegos) {
    
    const no_disponibles = juegos.some((juego) => 
        juego.disponible === false 
    );

    console.log(no_disponibles);
}

hayNoDisponibles(lista.juegos)

console.log("--------------------------------------------");

export function todosConPuntajeMinimo(juegos, minimo) {

    const puntajeminimo = juegos.every((juego) => 
    juego.puntaje >= minimo
    );

    console.log(puntajeminimo);
}

todosConPuntajeMinimo(lista.juegos, 8)

console.log("--------------------------------------------");

export function obtenerGeneros(juegos) {
    const generosObtenidos = juegos.map((juego) => 
    juego.genero
    );

    console.log(generosObtenidos)
    return generosObtenidos
}

obtenerGeneros(lista.juegos)

console.log("--------------------------------------------");

export function formatearJuego(juego) {
  const { titulo, anio } = juego;
  return `${titulo} (${anio})`;
}

const tetris = {
  id: "2",
  titulo: "Tetris",
  genero: "Puzzle",
  anio: 1984,
  puntaje: 8.8,
  disponible: true,
  icono: "🟦",
};

console.log(formatearJuego(tetris));
