const ingredientes = [
  "sal", "ajo", "cebolla", "tomate", "papa",
  "pasta", "lentejas", "queso", "pollo", "aceite de oliva",
  "huevos", "pan", "carne molida", "arroz"
];

const recetas = [
  {
    nombre: "Pollo al ajillo",
    ingredientes: ["pollo", "ajo", "aceite de oliva", "sal", "limón"],
    descripcion: "Pollo cocinado con ajo y aceite de oliva.",
    imagen: "r1.jfif",
    enlace: "https://www.youtube.com/watch?v=L0ksIfCEU0w&pp=ygUPcG9sbG8gYWwgYWppbGxv"
  },
  {
    nombre: "Guiso de lentejas",
    ingredientes: ["lentejas", "cebolla", "tomate", "sal"],
    descripcion: "Un guiso nutritivo con lentejas y vegetales.",
    imagen: "r2.jfif",
    enlace: "https://www.youtube.com/watch?v=sq7YZRK9B4I"
  },
  {
    nombre: "Pasta con tomate y queso",
    ingredientes: ["pasta", "tomate", "aceite de oliva", "queso", "sal"],
    descripcion: "Clásica pasta con salsa de tomate y queso.",
    imagen: "r3.jfif",
    enlace: "https://www.youtube.com/watch?v=KEpq3C5xsb8"
  },
  {
    nombre: "Tortitas de papa",
    ingredientes: ["papa", "huevos", "sal", "aceite de oliva"],
    descripcion: "Crujientes tortitas de papa doradas por fuera y suaves por dentro.",
    imagen: "r4.jfif",
    enlace: "https://www.youtube.com/watch?v=h45D3UoL8hY"
  },
  {
    nombre: "Arroz con pollo",
    ingredientes: ["arroz", "pollo", "ajo", "cebolla", "sal", "aceite de oliva"],
    descripcion: "Delicioso plato con arroz y pollo sazonado.",
    imagen: "r5.jfif",
    enlace: "https://www.youtube.com/watch?v=k7uoFJzl418"
  },
  {
    nombre: "Hamburguesa casera",
    ingredientes: ["carne molida", "pan", "queso", "tomate", "cebolla", "sal"],
    descripcion: "Hamburguesa jugosa con pan, queso y vegetales frescos.",
    imagen: "r6.jfif",
    enlace: "https://www.youtube.com/watch?v=VcAUdcjMVQY"
  }
];

function crearCheckboxes() {
  const form = document.getElementById("ingredientesForm");
  form.innerHTML = "";
  ingredientes.forEach(ing => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = ing;
    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + ing));
    form.appendChild(label);
  });

  const buscarBtn = document.createElement("button");
  buscarBtn.type = "submit";
  buscarBtn.id = "buscarBtn";
  buscarBtn.textContent = "Buscar recetas";

  const reiniciarBtn = document.createElement("button");
  reiniciarBtn.type = "button";
  reiniciarBtn.id = "reiniciarBtn";
  reiniciarBtn.textContent = "Reiniciar";

  form.appendChild(buscarBtn);
  form.appendChild(reiniciarBtn);

  reiniciarBtn.addEventListener("click", reiniciarTodo);
}

function mostrarRecetas(seleccionados) {
  const resultados = document.getElementById("resultados");
  resultados.innerHTML = "";

  const recetasFiltradas = recetas.filter(receta => {
    const matches = receta.ingredientes.filter(ing => seleccionados.includes(ing));
    return matches.length >= 2;
  });

  if (recetasFiltradas.length === 0) {
    resultados.textContent = "No se encontraron recetas con esos ingredientes.";
    return;
  }

  const titulo = document.createElement("h2");
  titulo.textContent = "Recetas sugeridas:";
  resultados.appendChild(titulo);

  recetasFiltradas.forEach(receta => {
    const div = document.createElement("div");
    div.classList.add("receta");
    div.innerHTML = `
      <h3>${receta.nombre}</h3>
      <img src="${receta.imagen}" alt="${receta.nombre}" style="width:100%; max-width:400px; border-radius:8px; margin:10px 0;">
      <p>${receta.descripcion}</p>
      <p><strong>Ingredientes:</strong> ${receta.ingredientes.join(", ")}</p>
      <a href="${receta.enlace}" target="_blank" style="display:inline-block; margin-top:8px; background:#4CAF50; color:white; padding:8px 12px; border-radius:5px; text-decoration:none;">Ver video</a>
    `;
    resultados.appendChild(div);
  });
}

function reiniciarTodo() {
  document.querySelectorAll("input[type='checkbox']").forEach(cb => cb.checked = false);
  document.getElementById("resultados").innerHTML = "";
}

document.addEventListener("DOMContentLoaded", () => {
  crearCheckboxes();
  document.getElementById("ingredientesForm").addEventListener("submit", e => {
    e.preventDefault();
    const seleccionados = Array.from(document.querySelectorAll("input[type='checkbox']:checked")).map(cb => cb.value.toLowerCase());
    mostrarRecetas(seleccionados);
  });
});
