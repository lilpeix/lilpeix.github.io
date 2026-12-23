const habilidades = [
    { nombre: "Product Owner", estado: "experiencia actual", semana: 0 },
    { nombre: "HTML semántico", estado: "completada", semana: 1 },
    { nombre: "CSS y responsive", estado: "completada", semana: 2 },
    { nombre: "JavaScript", estado: "en curso", semana: 3 },
    { nombre: "TypeScript y React", estado: "próximos pasos", semana: 7 },
    { nombre: "Node.js y PostgreSQL", estado: "próximos pasos", semana: 14 },
];

console.log(`Tengo ${habilidades.length} habilidades en la ruta.`);
console.log(habilidades[0]);
console.log(habilidades[3].nombre);

function imprimirHabilidades(lista) {
    for (const habilidad of lista) {
        console.log(`- ${habilidad.nombre}: ${habilidad.estado} (semana ${habilidad.semana})`);
    }
}

imprimirHabilidades(habilidades);

function contarPorEstado(lista, estadoBuscado) {
    let total = 0;
    for (const habilidad of lista) {
        if (habilidad.estado === estadoBuscado) {
            total++;
        }
    }
    return total;
}

console.log(contarPorEstado(habilidades, "completada"));       // 2
console.log(contarPorEstado(habilidades, "próximos pasos"));   // 2
console.log(contarPorEstado(habilidades, "en curso"));         // 1

habilidades.push({ nombre: "DOM y APIs", estado: "próximos pasos", semana: 4 });
console.log(habilidades.length);  // 7

habilidades[3].estado = "completada";
console.log(contarPorEstado(habilidades, "completada"));  // 3

const primera = habilidades[0];
primera.estado = "experiencia actual y ventaja diferencial";
console.log(habilidades[0].estado);  // también ha cambiado

const tareas = [
  { titulo: "Preparar la sesión 2", hecha: true, prioridad: "alta" },
  { titulo: "Revisar el foco del formulario", hecha: true, prioridad: "media" },
  { titulo: "Hacer los ejercicios de arrays", hecha: false, prioridad: "alta" },
  { titulo: "Apuntar las horas para el check-in", hecha: false, prioridad: "baja" },
];

function anadirTarea(lista, titulo, prioridad) {
    lista.push({ titulo: titulo, hecha: false, prioridad: prioridad });
}

anadirTarea(tareas, "Celebrar la semana 3", "media");
console.log(tareas.length);  // 5

function completarTarea(lista, titulo) {
    for (const tarea of lista) {
        if (tarea.titulo === titulo) {
            tarea.hecha = true;
            return true;
        }
    }
    return false;
}

console.log(completarTarea(tareas, "Hacer los ejercicios de arrays"));
console.log(completarTarea(tareas, "Tarea inventada"));

function contarPendientes(lista) {
    let total = 0;
    for (const tarea of lista) {
        if (!tarea.hecha) {
            total++;
        }
    }
    return total;
}

console.log(contarPendientes(tareas));  // 2