// =================================================================================
// BANCO DE REACTIVOS Y PARÁMETROS CLÍNICOS - MADUREZ CORTICAL (15 PREGUNTAS)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. Cuando un process automatizado falla críticamente y altera la rutina establecida, usted:", o: ["Mantiene la calma, analiza la falla y activa un protocolo alterno", "Experimenta frustración inmediata y detiene su jornada", "Espera a que soporte técnico resuelva el problema de fondo", "Sigue operando con el error ignorando las consecuencias"], c: 0 },
  { id: 2, p: "2. Su capacidad para retener datos clave de un informe denso mientras ejecuta una llamada telefónica:", o: ["Es deficiente, suelo confundir o distorsionar las cifras", "Es óptima, gracias a un adecuado desarrollo de la memoria de trabajo", "Se limita a recordar el saludo inicial y el tono de voz", "Requiere que la otra parte me repita todo al menos tres veces"], c: 1 },
  { id: 3, p: "3. Ante dos tareas urgentes de igual prioridad que compiten por su atención focalizada:", o: ["Intenta hacer ambas a la vez dividiendo su atención caóticamente", "Establece bloques temporales alternos con enfoque absoluto", "Posterga ambas actividades hasta el final del día laboral", "Delega la actividad más compleja a un colaborador alterno"], c: 1 },
  { id: 4, p: "4. ¿Qué acción describe mejor su control de impulsos frente a rumores internos?", o: ["Compartir la información de inmediato con su círculo cercano", "Verificar la fuente objetiva, guardar reserva y mantenerse neutral", "Confrontar de manera agresiva a los involucrados", "Asumir el rumor como una verdad absoluta e inmutable"], c: 1 },
  { id: 5, p: "5. La asimilación rápida de un nuevo marco legal o normativo para el negocio demuestra:", o: ["Flexibilidad cognitiva superior y velocidad de procesamiento cortical", "Rigidez funcional que complica los procesos creativos", "Una tendencia exagerada a la asimilación mecánica de datos", "Interés meramente superficial en las políticas corporativas"], c: 0 },
  { id: 6, p: "6. Si se le solicita ordenar alfabética y numéricamente un lote cruzado de expedientes:", o: ["Realiza la tarea de forma sistemática y sin errores de secuencia", "Mezcla los criterios perdiendo la consistencia a mitad del proceso", "Olvida las instrucciones iniciales requiriendo re-capacitación", "Delega el ordenamiento por considerarlo de baja prioridad"], c: 0 },
  { id: 7, p: "7. Frente a estímulos distractores constantes en su entorno físico de oficina, usted:", o: ["Se distrae con facilidad perdiendo la ruta crítica de sus entregas", "Utiliza mecanismos de atención selectiva para aislar el ruido", "Presenta fatiga y dolores de cabeza recurrentes a los 20 minutos", "Exige el aislamiento absoluto del resto de sus compañeros"], c: 1 },
  { id: 8, p: "8. La habilidad para anticipar las consecuencias macro de una decisión operativa evalúa:", o: ["La madurez de las funciones ejecutivas del lóbulo prefrontal", "Únicamente el nivel de estudios universitarios acumulados", "La suerte o factores aleatorios inherientes al mercado", "El apego ciego a los manuales operativos antiguos"], c: 0 },
  { id: 9, p: "9. Al recibir retroalimentación correctiva sobre su estilo de planeación estratégica:", o: ["Adopta una postura hostil invalidando el punto del evaluador", "Analiza el comentario de forma madura y reestructura sus métodos", "Se deprime reduciendo su productividad el resto de la semana", "Modifica el reporte solo de forma superficial para cumplir"], c: 1 },
  { id: 10, p: "10. Se considera una persona con alta 'fluidez fonológica y semántica' cuando:", o: ["Le cuesta trabajo estructurar un discurso coherente en juntas", "Expresa ideas complejas de forma clara, ágil y con léxico amplio", "Habla de forma sumamente rápida atropellando las palabras", "Utiliza tecnicismos sin conocer su significado o aplicación"], c: 1 },
  { id: 11, p: "11. Si nota que su rendimiento decae drásticamente a media jornada debido al cansancio:", o: ["Implementa una micro-pausa de oxigenación para recuperar el foco", "Consume estimulantes artificiales en exceso ignorando su salud", "Abandona la oficina sin reportar la salida a su superior", "Fuerza la marcha entregando reportes con errores críticos"], c: 0 },
  { id: 12, p: "12. La destreza para recordar contraseñas complejas o rutas de acceso del negocio se asocia con:", o: ["La consolidación correcta de la memoria a largo plazo y evocación", "Un software de almacenamiento externo sin seguridad digital", "Procesos obsesivos sin utilidad práctica real", "Falta de actividades dinámicas fuera del horario laboral"], c: 0 },
  { id: 13, p: "13. Ante un problema técnico del cual no existen antecedentes documentados en la empresa:", o: ["Se bloquea por completo al no tener un manual de referencia", "Aplica el razonamiento lógico inductivo para diseñar una solución", "Espera una instrucción directa de la dirección general", "Descarta el problema argumentando que es imposible de resolver"], c: 1 },
  { id: 14, p: "14. El mantenimiento de una postura corporal erguida y atención sostenida en conferencias densas:", o: ["Refleja madurez atencional, tono cortical y respeto institucional", "Es un comportamiento arcaico no requerido en la actualidad", "Proyecta fatiga crónica extrema no controlada por el sujeto", "Indica que el contenido de la sesión es aburrido"], c: 0 },
  { id: 15, p: "15. ¿Cuál es el núcleo principal de un plan de desarrollo neuropsicológico laboral?", o: ["Potenciar la plasticidad cerebral, optimizar funciones y mitigar errores", "Incrementar las horas de trabajo continuo sin descansos", "Eliminar los puestos de mandos medios en la organización", "Automatizar el 100% de las funciones humanas críticas"], c: 0 }
];

let aciertosGlobales = 0;
let porcentajeGlobal = 0;

window.onload = function() {
  const contenedor = document.getElementById("preguntasContenedor");
  if (contenedor) {
    contenedor.innerHTML = ""; // Limpieza de seguridad
    reactivos.forEach((r) => {
      let html = `<div class="pregunta-card"><div class="pregunta-texto">${r.p}</div><div class="opciones-group">`;
      r.o.forEach((opc, oIdx) => {
        html += `<label class="opcion-label"><input type="radio" name="p_${r.id}" value="${oIdx}" required>${opc}</label>`;
      });
      html += `</div></div>`;
      contenedor.innerHTML += html;
    });
  }
};

function procesarResultados() {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();
  
  if (!nombre || !edad) { 
    alert("Capture los datos institucionales."); 
    return; 
  }

  // Validación de que todas estén respondidas
  let contestadas = 0;
  reactivos.forEach(r => {
    if (document.querySelector(`input[name="p_${r.id}"]:checked`)) contestadas++;
  });
  
  if (contestadas < reactivos.length) {
    alert(`Por favor, responda todas los reactivos. (${contestadas} de ${reactivos.length} completados)`);
    return;
  }

  let aciertos = 0;
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    if (sel && parseInt(sel.value) === r.c) aciertos++;
  });

  aciertosGlobales = aciertos;
  porcentajeGlobal = Math.round((aciertos / reactivos.length) * 100);

  let dictamen = "";
  if (porcentajeGlobal >= 80) {
    dictamen = `<strong>Dictamen Clínico-Laboral: Madurez Cortical Superior y Altas Funciones Ejecutivas.</strong><br><br>El evaluado <strong>${nombre}</strong> proyecta una sólida madurez en sus procesos prefrontales directivos. Destaca en memoria de trabajo, atención selectiva y flexibilidad cognitiva frente a la incertidumbre. Sus mecanismos de control inhibitorio y modulación de la conducta están completamente consolidados, lo que lo califica de forma óptima para la resolución de crisis corporativas, gestión macro-estructural y liderazgo estratégico adaptativo.`;
  } else if (porcentajeGlobal >= 50) {
    dictamen = `<strong>Dictamen Clínico-Laboral: Eficiencia Ejecutiva Normativa y Funcionalidad Estable.</strong><br><br>El colaborador <strong>${nombre}</strong> se sitúa en la media estadística esperada. Sus procesos atencionales y de planificación operan de manera correcta bajo entornos normativos estándar. Presenta vulnerabilidad sutil de distracción o fatiga alostática ante multitareas extremas o interrupciones severas en la ruta crítica, requiriendo un orden cronológico estructurado para maximizar su enfoque.`;
  } else {
    dictamen = `<strong>Dictamen Clínico-Laboral: Indicadores de Fatiga Cortical Crónica o Bloqueo Ejecutivo.</strong><br><br>Se identifican áreas de atención urgentes en la retención de secuencias lógicas, atención sostenida y flexibilidad adaptativa. El perfil cognitivo de <strong>${nombre}</strong> muestra propensión a la saturación neuronal ante imprevistos, lo que impacta directamente en la toma de decisiones. <strong>Sugerencia A2G:</strong> Fomentar pausas de oxigenación cerebral y esquemas de trabajo lineales con objetivos acotados.`;
  }

  document.getElementById("textoResultado").innerHTML = `<p style="margin-bottom:15px; color:#27ae60;"><strong>Índice de Eficiencia Neuropsicológica:</strong> ${porcentajeGlobal}% (${aciertosGlobales} de ${reactivos.length} aciertos detectados)</p>${dictamen}`;
  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 }));
  doc.setFont("Helvetica", "bold"); doc.setFontSize(32); doc.setTextColor(39, 174, 96);
  for (let y = 40; y < 290; y += 65) {
    for (let x = 20; x < 200; x += 60) {
      doc.text("A2G", x, y, { angle: 35 });
    }
  }
  doc.restoreGraphicsState();
}

function pintarHeader(doc, titulo) {
  doc.setFillColor(15, 23, 25); doc.rect(0, 0, 210, 35, "F");
  doc.setFillColor(39, 174, 96); doc.rect(0, 35, 210, 2, "F");
  doc.setFont("Helvetica", "bold"); doc.setFontSize(14); doc.setTextColor(255, 255, 255);
  doc.text("TAMIZAJE DE MADUREZ NEUROPSICOLÓGICA CORTICAL (A2G-CORTEX)", 15, 18);
  doc.setFontSize(9); doc.setFont("Helvetica", "normal"); doc.text(titulo.toUpperCase(), 15, 27);
}

function pintarFooter(doc, numPagina) {
  doc.setFillColor(39, 174, 96); doc.rect(15, 282, 180, 0.5, "F");
  doc.setFont("Helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100, 100, 100);
  doc.text("A2G Neuro-Aptitude System - Confidencialidad Rigurosa del Desempeño Cortical", 15, 288);
  doc.text(`Página ${numPagina} de 5`, 195, 288, { align: "right" });
}

function exportarReporteCompleto() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const nombre = document.getElementById("nombre").value.toUpperCase();
  const edad = document.getElementById("edad").value;
  const fecha = new Date().toLocaleDateString();

  for (let i = 1; i <= 5; i++) {
    doc.setFillColor(255, 255, 255); doc.rect(0, 0, 210, 297, "F");
    pintarHeader(doc, `Hoja ${i} de 5 - Cribado de Arquitectura Prefrontal`);
    pintarMarcaAguaA2G(doc);
    
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold"); doc.setFontSize(10);
    doc.text(`CANDIDATO EVALUADO: ${nombre}`, 15, 48);
    doc.text(`EDAD ANALÍTICA: ${edad} AÑOS`, 112, 48);
    doc.text(`EMISIÓN: ${fecha}`, 195, 48, { align: "right" });
    doc.setDrawColor(200, 200, 200); doc.line(15, 52, 195, 52);

    doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);

    if (i === 1) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("1. MARCO TEÓRICO Y ANÁLISIS DE FUNCIONES EJECUTIVAS", 15, 65);
      
      let p1 = "El tamizaje cortical mapea la integridad funcional de los procesos cognitivos superiores controlados por el lóbulo prefrontal. Evalúa directamente la flexibilidad cognitiva (capacidad de cambiar de estrategia cuando el entorno varía), el control inhibitorio frente a distracciones y la memoria operativa indispensable para procesar flujos complejos de información empresarial simultánea.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p1, 180), 15, 75);

      doc.setFont("Helvetica", "bold"); doc.text("Dimensiones Ejecutivas Cuantificadas:", 15, 115);
      doc.setFont("Helvetica", "normal");
      doc.text("• Attention Sostenida: Capacidad de mantener el foco operativo bajo periodos extensos.", 20, 125);
      doc.text("• Inhibición de Conductas Impulsivas: Filtro de reactividad en momentos de crisis.", 20, 133);
      doc.text(`• Eficiencia Cortical Global Calculada: ${porcentajeGlobal}%`, 20, 141);

    } else if (i === 2) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("2. ADAPTABILIDAD AL CAMBIO Y VELOCIDAD DE RESPUESTA", 15, 65);

      let p2 = "La plasticidad sináptica trasladada al ámbito laboral determina qué tan rápido un profesional desaprende un método obsoleto para integrar lineamientos de vanguardia. Una métrica favorable descarta bloqueos cognitivos y garantiza un procesamiento analítico veloz, fluido y orientado a la rentabilidad operativa del negocio.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p2, 180), 15, 75);

    } else if (i === 3) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("3. TRAZABILIDAD Y REGISTRO DE ELECCIONES", 15, 65);
      
      let yPos = 78;
      reactivos.slice(0, 8).forEach((r) => {
        const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
        let respuestaTexto = sel ? r.o[parseInt(sel.value)] : "No respondido";
        
        doc.setFont("Helvetica", "bold"); doc.setFontSize(9); doc.setTextColor(35, 35, 35);
        doc.text(`${r.p.substring(0, 85)}...`, 15, yPos);
        doc.setFont("Helvetica", "normal"); doc.setTextColor(100, 100, 100);
        doc.text(`Selección Procesada: ${respuestaTexto}`, 20, yPos + 4);
        yPos += 12;
      });

    } else if (i === 4) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("4. BAREMO DE MADUREZ COGNITIVA Y SEMAFORIZACIÓN", 15, 65);

      doc.setFillColor(240, 240, 240); doc.rect(15, 75, 180, 10, "F");
      doc.setFont("Helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(0, 0, 0);
      doc.text("ÁREA COGNITIVA EVALUADA", 20, 81); doc.text("SCORE", 110, 81); doc.text("ESTATUS", 150, 81);

      doc.setFillColor(230, 245, 230); doc.rect(15, 87, 180, 12, "F");
      doc.setTextColor(20, 100, 20); doc.text("Homeostasis de Funciones Ejecutivas", 20, 95);
      doc.text(`${porcentajeGlobal}%`, 110, 95); doc.text(porcentajeGlobal >= 50 ? "Madurez Óptima" : "Bajo Monitoreo", 150, 95);

      doc.setFillColor(255, 230, 230); doc.rect(15, 101, 180, 12, "F");
      doc.setTextColor(150, 20, 20); doc.text("Tasa de Fatiga o Distracción", 20, 109);
      doc.text(`${100 - porcentajeGlobal}%`, 110, 109); doc.text(porcentajeGlobal < 50 ? "ATENCIÓN DISPERSA" : "Controlada", 150, 109);

    } else if (i === 5) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("5. DICTAMEN INTEGRAL DE APTITUD CORTICAL", 15, 65);

      let rPanel = document.getElementById("textoResultado").innerText;
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
      doc.text(doc.splitTextToSize(rPanel, 180), 15, 78);

      doc.setDrawColor(150, 150, 150); doc.line(60, 245, 150, 245);
      doc.setFont("Helvetica", "bold"); doc.text("Firma Autorizada - Dirección de Neurociencias A2G", 105, 251, { align: "center" });
    }

    pintarFooter(doc, i);
    if (i < 5) doc.addPage();
  }
  doc.save(`Reporte_Madurez_Cortical_${nombre}.pdf`);
}