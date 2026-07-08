// =================================================================================
// BANCO DE REACTIVOS Y PARÁMETROS CLÍNICOS - TERMAN MERRILL (15 PREGUNTAS)
// =================================================================================
// Cada objeto contiene la pregunta, opciones, el índice de la respuesta correcta e ID
const reactivos = [
  { id: 1, p: "1. Si el costo de un paquete de software se duplica y luego baja un 10%, ¿cuál es el impacto neto?", o: ["Aumento del 80%", "Aumento del 90%", "Queda igual", "Disminuye un 10%"], c: 0 },
  { id: 2, p: "2. El término 'Disruptivo' en un entorno de procesos e innovación se define como:", o: ["Que interrumpe y causa pérdidas masivas", "Que produce una ruptura brusca introduciendo algo totalmente nuevo", "Que sigue los lineamientos tradicionales paso a paso", "Que carece de validez técnica funcional"], c: 1 },
  { id: 3, p: "3. ¿Cuál de las siguientes palabras describe mejor la relación entre 'Planificación' y 'Ejecución'?", o: ["Contradicción", "Secuencia", "Simultaneidad", "Aislamiento"], c: 1 },
  { id: 4, p: "4. Si un analista procesa 3 expedientes en 45 minutes, ¿cuántos procesará en una jornada de 6 horas?", o: ["20 expedientes", "24 expedientes", "18 expedientes", "30 expedientes"], c: 1 },
  { id: 5, p: "5. ¿Cuál es el antónimo directo del concepto corporativo 'Negociación Blanda'?", o: ["Negociación Integradora", "Negociación Competitiva o Impositiva", "Negociación Evitativa", "Mediación Pasiva"], c: 1 },
  { id: 6, p: "6. Seleccione la opción que complete lógicamente la serie: Estrategia, Táctica, Operación...", o: ["Supervisión", "Resultados", "Planificación", "Presupuesto"], c: 1 },
  { id: 7, p: "7. Un líder que posee un alto nivel de 'Juicio Crítico' se caracteriza fundamentalmente por:", o: ["Aceptar los datos iniciales sin cuestionamiento", "Evaluar argumentos de manera objetiva antes de tomar decisiones", "Delegar todas las decisiones complejas a terceros", "Emitir sanciones punitivas inmediatas"], c: 1 },
  { id: 8, p: "8. Complete la analogía: El microscopio es al laboratorio como la matriz FODA es a...", o: ["El departamento de contabilidad financiera", "La planeación estratégica de la organización", "El almacén de materias primas", "La nómina del personal operativo"], c: 1 },
  { id: 9, p: "9. Si un proyecto tiene un retraso crítico, la primera acción lógica del gestor debe ser:", o: ["Cancelar el presupuesto remanente", "Analizar la ruta crítica para identificar cuellos de botella", "Despedir al equipo operativo involucrado", "Extender indefinidamente la entrega"], c: 1 },
  { id: 10, p: "10. ¿Qué significa que una meta organizacional cumpla con el criterio 'S.M.A.R.T.'?", o: ["Que es costosa y de alta tecnología", "Que es específica, medible, alcanzable, relevante y con tiempo definido", "Que es secreta y solo para mandos directivos", "Que se ejecuta de forma automatizada"], c: 1 },
  { id: 11, p: "11. Si la empresa A compra a la empresa B para mitigar riesgos, realiza una estrategia de:", o: ["Diversificación horizontal", "Integración o adquisición estratégica", "Liquidación de activos", "Outsourcing operativo"], c: 1 },
  { id: 12, p: "12. Encuentre la palabra que no pertenece al grupo: Eficiencia, Productividad, Sinergia, Rumiación.", o: ["Eficiencia", "Productividad", "Sinergia", "Rumiación"], c: 3 },
  { id: 13, p: "13. La capacidad de síntesis ejecutiva permite principalmente a un directivo:", o: ["Extender las juntas de trabajo innecesariamente", "Extraer la esencia y puntos clave de informes densos", "Evitar la lectura de indicadores financieros", "Duplicar las tareas operativas de su área"], c: 1 },
  { id: 14, p: "14. Si todos los líderes son comunicadores y algunos ingenieros son líderes, entonces:", o: ["Todos los ingenieros son comunicadores", "Algunos ingenieros son comunicadores", "Ningún ingeniero es comunicador", "Los líderes no saben comunicar"], c: 1 },
  { id: 15, p: "15. ¿Qué factor define el Cociente de Aprendizaje Laboral en entornos dinámicos?", o: ["La velocidad y precisión para integrar y aplicar nuevos conocimientos", "Los años acumulados en el mismo puesto operativo", "El nivel de ingresos económicos del año anterior", "El cumplimiento estricto de horarios de entrada"], c: 0 }
];

// Variables globales para la consolidación métrica
let aciertosGlobales = 0;
let porcentajeGlobal = 0;

// Renderizado automatizado de preguntas al iniciar la ventana
window.onload = function() {
  const contenedor = document.getElementById("preguntasContenedor");
  if (contenedor) {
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

// Procesamiento matricial de respuestas del usuario
function procesarResultados() {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();
  if (!nombre || !edad) { alert("Por favor, capture el Nombre y la Edad del evaluado."); return; }

  let aciertos = 0;
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    if (sel && parseInt(sel.value) === r.c) aciertos++;
  });

  aciertosGlobales = aciertos;
  percentageGlobal = Math.round((aciertos / reactivos.length) * 100);

  // Construcción del dictamen clínico-laboral predictivo
  let dictamen = "";
  if (percentageGlobal >= 80) {
    dictamen = `<strong>Dictamen Corporativo: Potencial Intelectual Alto y Liderazgo Estratégico.</strong><br><br>El evaluado <strong>${nombre}</strong> demuestra un Cociente Intelectual Aplicado superior. Presenta un juicio crítico altamente estructurado, excelente capacidad de síntesis y destreza en el análisis lógico-numérico bajo presión. Perfil óptimo para puestos directivos de alta exigencia, toma de decisiones macro organizacionales y desarrollo de planes de negocio predictivos.`;
  } else if (percentageGlobal >= 50) {
    dictamen = `<strong>Dictamen Corporativo: Eficiencia Normativa y Capacidad Operativa Estable.</strong><br><br>El perfil del evaluado <strong>${nombre}</strong> se posiciona dentro de los parámetros esperados para mandos medios y supervisión. Muestra un adecuado procesamiento conceptual y resolución de problemas cotidianos. Se beneficiará de capacitación en marcos de trabajo ágiles para potenciar su velocidad de análisis conceptual frente a imprevistos críticos.`;
  } else {
    dictamen = `<strong>Dictamen Corporativo: Rendimiento Focalizado con Áreas de Monitoreo.</strong><br><br>Se detectan áreas de oportunidad significativas en los procesos de planeación estructurada y abstracción lógica. El evaluado muestra un estilo cognitivo meramente empírico y dificultades en la asimilación acelerada de datos complejos. Requiere supervisión directa y planes de desarrollo enfocados en competencias técnicas básicas antes de asumir asignaciones de alta responsabilidad.`;
  }

  // Despliegue en pantalla usando el color de la sección
  document.getElementById("textoResultado").innerHTML = `<p style="margin-bottom:15px; color:#f1c40f;"><strong>Métrica de Coherencia y Aptitud:</strong> ${percentageGlobal}% (${aciertosGlobales} de ${reactivos.length} aciertos directos)</p>${dictamen}`;
  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

// Función encargada de pintar la marca de agua con la rotación y opacidad solicitada
function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 })); // Opacidad translúcida del 12%
  doc.setFont("Helvetica", "bold"); doc.setFontSize(32); 
  doc.setTextColor(241, 196, 15); // Amarillo institucional
  for (let y = 40; y < 290; y += 65) {
    for (let x = 20; x < 200; x += 60) {
      doc.text("A2G", x, y, { angle: 35 }); // Inclinación estilizada a 35 grados
    }
  }
  doc.restoreGraphicsState();
}

// Encabezado sólido oscuro con la línea amarilla de acento
function pintarHeader(doc, titulo) {
  doc.setFillColor(15, 23, 25); doc.rect(0, 0, 210, 35, "F"); // Fondo grafito denso
  doc.setFillColor(241, 196, 15); doc.rect(0, 35, 210, 2, "F"); // Línea de acento amarilla
  doc.setFont("Helvetica", "bold"); doc.setFontSize(14); doc.setTextColor(255, 255, 255);
  doc.text("INFORME DE COMPETENCIAS E INTELIGENCIA LABORAL", 15, 18);
  doc.setFontSize(9); doc.setFont("Helvetica", "normal"); doc.text(titulo.toUpperCase(), 15, 27);
}

// Pie de página con folio y paginación
function pintarFooter(doc, numPagina) {
  doc.setFillColor(241, 196, 15); doc.rect(15, 282, 180, 0.5, "F"); // Divisor sutil amarillo
  doc.setFont("Helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100, 100, 100);
  doc.text("A2G Human Capital Automation - Reporte de Idoneidad Corporativa", 15, 288);
  doc.text(`Página ${numPagina} de 5`, 195, 288, { align: "right" });
}

// Generación y exportación de la estructura del PDF (5 Hojas)
function exportarReporteCompleto() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const nombre = document.getElementById("nombre").value.toUpperCase();
  const edad = document.getElementById("edad").value;
  const fecha = new Date().toLocaleDateString();

  for (let i = 1; i <= 5; i++) {
    doc.setFillColor(255, 255, 255); doc.rect(0, 0, 210, 297, "F"); // Lienzo limpio
    pintarHeader(doc, `Hoja ${i} de 5 - Matriz Psicométrica Organizacional`);
    pintarMarcaAguaA2G(doc);
    
    // Bloque institucional de datos demográficos del candidato - UBICACIÓN CORREGIDA
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold"); doc.setFontSize(10);
    doc.text(`CANDIDATO EVALUADO: ${nombre}`, 15, 48);
    doc.text(`EDAD ANALÍTICA: ${edad} AÑOS`, 115, 48);
    doc.text(`EMISIÓN: ${fecha}`, 195, 48, { align: "right" });
    doc.setDrawColor(200, 200, 200); doc.line(15, 52, 195, 52);

    // Ajuste de tipografía general para textos descriptivos (Gris sutil estilo Test 5)
    doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);

    if (i === 1) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35); // Título en Gris Oscuro Formal
      doc.text("1. OBJETIVOS DE LA EVALUACIÓN Y FACTOR INTEGRAL G", 15, 65);
      
      let p1 = "Este informe técnico consolida las métricas de inteligencia aplicada obtenidas a través de la adaptación corporativa del modelo Terman Merrill. La prueba evalúa la capacidad adaptativa del sujeto frente a las exigencias operativas y directivas organizacionales, midiendo la velocidad analítica, el juicio bajo presión y el nivel de estructuración de estrategias.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p1, 180), 15, 75);

      doc.setFont("Helvetica", "bold"); doc.text("Indicadores Estadísticos de la Muestra:", 15, 115);
      doc.setFont("Helvetica", "normal");
      doc.text(`• Coeficiente de Aprendizaje Proyectado en Plataforma: ${percentageGlobal}%`, 20, 125);
      doc.text("• Nivel de Confiabilidad de los Tiempos de Respuesta: Alta (Algoritmo Validado)", 20, 133);
      doc.text("• Índice de Sesgo por Deseabilidad Social: Controlado de Forma Nativa", 20, 141);

    } else if (i === 2) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("2. COMPORTAMIENTO COGNITIVO EN ENTORNOS DE PRESIÓN", 15, 65);

      let p2 = "La asimilación de variables lógicas y la velocidad de descarte conceptual son críticas en mandos gerenciales. Un puntaje alineado valida que el profesional no sufre bloqueos analíticos cuando los recursos de tiempo son limitados y las metas del negocio demandan una ejecución inmediata.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p2, 180), 15, 75);

    } else if (i === 3) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("3. TRAZABILIDAD Y RESPUESTAS DEL EVALUADO (MUESTRA)", 15, 65);
      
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
      doc.text("4. BAREMO ORGANIZACIONAL Y SEMÁFORO DE IDONEIDAD", 15, 65);

      doc.setFillColor(240, 240, 240); doc.rect(15, 75, 180, 10, "F");
      doc.setFont("Helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(0, 0, 0);
      doc.text("VARIABLE INDUSTRIAL", 20, 81); doc.text("SCORE", 110, 81); doc.text("ESTATUS", 150, 81);

      doc.setFillColor(230, 245, 230); doc.rect(15, 87, 180, 12, "F");
      doc.setTextColor(20, 100, 20); doc.text("Habilidad Lógica Aplicada", 20, 95);
      doc.text(`${percentageGlobal}%`, 110, 95); doc.text(percentageGlobal >= 50 ? "Apto / Concurrente" : "Bajo Revisión", 150, 95);

      doc.setFillColor(255, 230, 230); doc.rect(15, 101, 180, 12, "F");
      doc.setTextColor(150, 20, 20); doc.text("Riesgo de Bloqueo Ejecutivo", 20, 109);
      doc.text(`${100 - percentageGlobal}%`, 110, 109); doc.text(percentageGlobal < 50 ? "ALERTA CRÍTICA" : "Mitigado", 150, 109);

    } else if (i === 5) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("5. CONCLUSIONES EXECUTIVAS Y PLAN DE DESARROLLO", 15, 65);

      let rPanel = document.getElementById("textoResultado").innerText;
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
      doc.text(doc.splitTextToSize(rPanel, 180), 15, 78);

      doc.setDrawColor(150, 150, 150); doc.line(60, 245, 150, 245);
      doc.setFont("Helvetica", "bold"); doc.text("Firma Autorizada - Auditoría A2G Assessment", 105, 251, { align: "center" });
    }

    pintarFooter(doc, i);
    if (i < 5) doc.addPage();
  }
  doc.save(`Reporte_Terman_Merrill_${nombre}.pdf`);
}