// Simulador: Mascota Virtual - Dragón
// Variables iniciales del dragón
let dragon = {
  nombre: "Drogon", // Nombre inicial
  hambre: 50, // 0 = hambriento, 100 = lleno
  energia: 50, // 0 = sin energía, 100 = lleno
  felicidad: 70, // 0 = triste, 100 = muy feliz
  edadDias: 1, // Edad en días
};

// Historial de acciones
let historial = [];

// FUNCIONES
// Función para mostrar estado en la consola
function mostrarEstado() {
  console.log("==== ESTADO DEL DRAGÓN ====");
  console.log("Nombre:", dragon.nombre);
  console.log("Hambre:", dragon.hambre);
  console.log("Energía:", dragon.energia);
  console.log("Felicidad:", dragon.felicidad);
  console.log("Edad en días:", dragon.edadDias);
  console.log("============================");
}

// Normaliza stats entre 0 y 100
function normalizarStat(valor) {
  if (valor > 100) return 100;
  if (valor < 0) return 0;
  return Math.round(valor);
}

// Alimentar
function alimentar() {
  const porciones = prompt(
    "¿Cuántas porciones le quieres dar al dragón? (1-5)"
  );
  const n = parseInt(porciones);
  if (isNaN(n) || n < 1 || n > 5) {
    alert("Cantidad inválida");
    return;
  }
  dragon.hambre = normalizarStat(dragon.hambre + 12 * n);
  dragon.energia = normalizarStat(dragon.energia + 6 * n);
  dragon.felicidad = normalizarStat(dragon.felicidad + 4 * n);
  historial.push({ accion: "alimentar", cantidad: n, dia: dragon.edadDias });
  alert("Alimentaste a " + dragon.nombre);
  mostrarEstado();
}

// Jugar
function jugar() {
  const duracion = prompt(
    "¿Cuánto tiempo quieres jugar con el dragón? (5-60 minutos)"
  );
  const mins = parseInt(duracion);
  if (isNaN(mins) || mins < 5 || mins > 60) {
    alert("Tiempo inválido");
    return;
  }
  dragon.energia = normalizarStat(dragon.energia - Math.round(mins / 6));
  dragon.felicidad = normalizarStat(dragon.felicidad + Math.round(mins / 4));
  dragon.hambre = normalizarStat(dragon.hambre - Math.round(mins / 8));
  historial.push({ accion: "jugar", minutos: mins, dia: dragon.edadDias });
  alert("Jugaste con " + dragon.nombre);
  mostrarEstado();
}

// Entrenar
function entrenarFuego() {
  const want = confirm("¿Entrenar fuego con tu dragón?");
  if (!want) {
    alert("Entrenamiento cancelado");
    return;
  }
  dragon.felicidad = normalizarStat(dragon.felicidad + 8);
  dragon.energia = normalizarStat(dragon.energia - 10);
  dragon.hambre = normalizarStat(dragon.hambre - 6);
  historial.push({ accion: "entrenarFuego", dia: dragon.edadDias });
  alert("Entrenamiento completado");
  mostrarEstado();
}

// Dormir
function dormir() {
  const horas = prompt("¿Cuántas horas quieres que duerma tu dragón? (1-12)");
  const h = parseInt(horas);
  if (isNaN(h) || h < 1 || h > 12) {
    alert("Cangtidad de horas inválida");
    return;
  }
  dragon.energia = normalizarStat(dragon.energia + 8 * h);
  dragon.hambre = normalizarStat(dragon.hambre - 2 * h);
  dragon.felicidad = normalizarStat(dragon.felicidad + 2);
  historial.push({ accion: "dormir", horas: h, dia: dragon.edadDias });
  alert(dragon.nombre + " ha dormido " + h + " horas");
  mostrarEstado();
}

// Renombrar
function renombrar() {
  const nuevo = prompt("Ponle un nuevo nombre a tu dragón:");
  if (!nuevo || nuevo.trim() === "") {
    alert("Nombre inválido");
    return;
  }
  const anterior = dragon.nombre;
  dragon.nombre = nuevo.trim();
  historial.push({
    accion: "renombrar",
    anterior: anterior,
    nuevo: dragon.nombre,
    dia: dragon.edadDias,
  });
  alert("El nombre de tu dragón ha cambiado a " + dragon.nombre);
  mostrarEstado();
}

// Avanzar día
function avanzarDia() {
  dragon.hambre = normalizarStat(dragon.hambre - 10);
  dragon.energia = normalizarStat(dragon.energia - 8);
  if (dragon.hambre > 80) {
    dragon.felicidad = normalizarStat(dragon.felicidad - 12);
  }
  dragon.edadDias += 1;
  historial.push({ accion: "avanzarDia", dia: dragon.edadDias });
  mostrarEstado();
}

// Función: Etapa de vida del dragón
function etapaVidaDragon(edadDias) {
  if (edadDias < 7) {
    return "Bebé";
  } else if (edadDias < 30) {
    return "Joven";
  } else if (edadDias < 365) {
    return "Adulto";
  } else {
    return "Anciano";
  }
}

// Función: Final según stats
function finalStats() {
  let mensajeFinal = "";
  if (dragon.felicidad > 70 && dragon.hambre > 50 && dragon.energia > 50) {
    mensajeFinal = dragon.nombre + " será tu compañero de aventuras por siempre! 🎉";
  } else if (dragon.hambre < 20) {
    mensajeFinal = dragon.nombre + " se fue a buscar comida… 🍔";
  } else if (dragon.energia < 30) {
    mensajeFinal = dragon.nombre + " se quedó dormido en una cueva 💤";
  } else if (dragon.felicidad < 40) {
    mensajeFinal = dragon.nombre + " está molesto y quemó algo sin querer 🔥";
  } else {
    mensajeFinal = dragon.nombre + " tuvo un día interesante… 😎";
  }
  alert("FINAL SEGÚN STATS: " + mensajeFinal);
  console.log("FINAL SEGÚN STATS: ", mensajeFinal);
}

// Menú principal
function iniciarSimulador() {
  alert("Bienvenido al Simulador de Mascota Virtual - Dragón 🐲");
  const nombreInicial = prompt("Nombre del dragón (Enter = Drogon)");
  if (nombreInicial && nombreInicial.trim() !== "") {
    dragon.nombre = nombreInicial.trim();
  }
  mostrarEstado();

  let continuar = true;
  while (continuar) {
    const menu =
      "\nElige acción:\n1) Alimentar\n2) Jugar\n3) Entrenar\n4) Dormir\n5) Renombrar\n6) Avanzar día\n7) Etapa de vida\n0) Salir";
    const opcion = prompt(menu);
    switch (opcion) {
      case "1":
        alimentar();
        break;
      case "2":
        jugar();
        break;
      case "3":
        entrenarFuego();
        break;
      case "4":
        dormir();
        break;
      case "5":
        renombrar();
        break;
      case "6":
        avanzarDia();
        break;
      case "7":
        const etapa = etapaVidaDragon(dragon.edadDias);
        alert(dragon.nombre + " es un dragón de etapa: " + etapa + " 🐉");
        console.log(
          "Etapa de vida:",
          etapa,
          "| Edad en días:",
          dragon.edadDias
        );
        break;
      case "0":
        finalStats();
        continuar = false;
        break;
      default:
        alert("Opción inválida");
    }
  }
}

// Ejecutar simulador
console.log("--- Simulador de Mascota Virtual Iniciado ---");
iniciarSimulador();
