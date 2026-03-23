const valores = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
const palos = ["clubs","diamonds","hearts","spades"];

const btn = document.getElementById("btnJugar");
btn.addEventListener("click", jugar);

// ===== VALIDACIÓN ENTEROS =====
function validarEntero(valor) {
  if (!Number.isInteger(valor) || valor <= 0) {
    return false;
  }
  return true;
}

// ===== CARTA =====
function cartaAleatoria() {
  const valor = valores[Math.floor(Math.random() * valores.length)];
  const palo = palos[Math.floor(Math.random() * palos.length)];

  return {
    valor,
    imagen: `img/cartas/${palo}_${valor}.png`
  };
}

// ===== JUGADA =====
function generarJugada() {
  return Array.from({ length: 4 }, () => cartaAleatoria());
}

// ===== ANIMACIÓN =====
function repartirCartasAnimado(jugada) {
  const contenedor = document.getElementById("cartas");
  contenedor.innerHTML = "";

  jugada.forEach((carta, i) => {
    setTimeout(() => {
      const img = document.createElement("img");
      img.src = carta.imagen;
      img.classList.add("carta-img");
      contenedor.appendChild(img);
    }, i * 250);
  });
}

// ===== REPETIDOS =====
function analizarRepetidos(jugada) {
  const mapa = {};

  jugada.forEach(c => {
    mapa[c.valor] = (mapa[c.valor] || 0) + 1;
  });

  const vals = Object.values(mapa);

  if (vals.includes(4)) return "Poker";
  if (vals.includes(3)) return "Trío";
  if (vals.filter(v => v === 2).length === 2) return "Doble Par";
  if (vals.includes(2)) return "Par";

  return "Sin repetidos";
}

// ===== HISTORIAL =====
function agregarAlHistorial(jugada, ronda) {
  const historial = document.getElementById("historial");

  const div = document.createElement("div");
  div.classList.add("ronda");

  const titulo = document.createElement("strong");
  titulo.textContent = `Ronda ${ronda}`;

  const cartasDiv = document.createElement("div");
  cartasDiv.classList.add("mini-cartas");

  jugada.forEach(c => {
    const img = document.createElement("img");
    img.src = c.imagen;
    img.classList.add("mini-carta");
    cartasDiv.appendChild(img);
  });

  div.appendChild(titulo);
  div.appendChild(cartasDiv);

  historial.prepend(div);
}

// ===== INIT =====
function initConteo() {
  let c = {};
  valores.forEach(v => c[v] = 0);
  return c;
}

function initRepetidos() {
  return {
    "Par": 0,
    "Doble Par": 0,
    "Trío": 0,
    "Poker": 0,
    "Sin repetidos": 0
  };
}

// ===== RESULTADOS =====
function mostrarResultados(conteo, repeticiones, total) {
  const cDiv = document.getElementById("conteo");
  const pDiv = document.getElementById("porcentajes");
  const rDiv = document.getElementById("repetidos");

  cDiv.innerHTML = "";
  pDiv.innerHTML = "";
  rDiv.innerHTML = "";

  for (let v in conteo) {
    cDiv.innerHTML += `<p>${v}: ${conteo[v]}</p>`;
    pDiv.innerHTML += `<p>${v}: ${((conteo[v]/total)*100).toFixed(2)}%</p>`;
  }

  for (let r in repeticiones) {
    rDiv.innerHTML += `<p>${r}: ${repeticiones[r]}</p>`;
  }
}

// ===== MAIN =====
function jugar() {
  let input = document.getElementById("lanzamientos").value;
  let n = Number(input);

  // VALIDACIÓN FUERTE
  if (!validarEntero(n)) {
    alert("Solo se permiten números enteros positivos 😐");
    return;
  }

  btn.disabled = true;
  btn.textContent = "Simulando...";

  let conteo = initConteo();
  let repeticiones = initRepetidos();
  let ultimaJugada = [];

  const historialDiv = document.getElementById("historial");
  historialDiv.innerHTML = "";

  const MAX_HISTORIAL = 20;

  for (let i = 0; i < n; i++) {
    const jugada = generarJugada();
    ultimaJugada = jugada;

    jugada.forEach(c => conteo[c.valor]++);

    const tipo = analizarRepetidos(jugada);
    repeticiones[tipo]++;

    if (i < MAX_HISTORIAL) {
      agregarAlHistorial(jugada, i + 1);
    }
  }

  repartirCartasAnimado(ultimaJugada);
  mostrarResultados(conteo, repeticiones, n * 4);

  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = "Jugar";
  }, 1000);
}