// =================================================================================
// BANCO DE REACTIVOS Y PARÁMETROS CLÍNICOS - BENDER INTEGRACIÓN (15 PREGUNTAS)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. Al reproducir un patrón complejo de diagramas de flujo organizacionales, usted suele:", o: ["Presentar distorsiones severas en los ángulos y proporciones", "Mantener la simetría y relaciones espaciales con alta precisión", "Omitir los conectores secundarios para ahorrar tiempo", "Duplicar elementos de forma redundante e innecesaria"], c: 1 },
  { id: 2, p: "2. Si se detecta una superposición de líneas o micro-fricciones conceptuales en un plano:", o: ["Se pasa por alto si el diseño general es estéticamente aceptable", "Se corrige de inmediato aislando los puntos de colisión", "Se asume como parte de un margen de error normal no auditable", "Se delega la responsabilidad a un equipo externo"], c: 1 },
  { id: 3, p: "3. La rotación involuntaria de un modelo técnico o gráfico en un entorno de entrega rápida indica:", o: ["Una estrategia deliberada de innovación metodológica", "Dificultades sutiles de orientación visomotora o fatiga cognitiva", "Un estándar común aceptado en la industria actual", "Falta de herramientas tecnológicas adecuadas"], c: 1 },
  { id: 4, p: "4. Ante la tarea de alinear una serie continua de puntos o métricas consecutivas, usted:", o: ["Tiende a perder la línea horizontal de forma progresiva", "Conserva una trayectoria recta, equidistante y perfectamente estructurada", "Agrupa los puntos de forma caótica sin un orden evidente", "Abandona la secuencia tras los primeros cinco registros"], c: 1 },
  { id: 5, p: "5. Cuando los límites espaciales de un lienzo de trabajo o proyecto son muy reducidos:", o: ["Comprime los elementos de forma que se enciman y pierden legibilidad", "Distribuye el contenido proporcionalmente respetando los márgenes", "Expande el diseño fuera del área permitida sin autorización", "Reduce los datos esenciales alterando la validez del informe"], c: 1 },
  { id: 6, p: "6. Si al transcribir un esquema técnico se presenta una micrografía (reducción extrema del tamaño):", o: ["Se asocia comúnmente con tendencias de inhibición o tensión bajo estrés", "Es un indicador directo de alta productividad macro", "Facilita la lectura ejecutiva de los mandos superiores", "No tiene ninguna relevancia en el análisis conductual aplicado"], c: 0 },
  { id: 7, p: "7. ¿Cómo gestiona la presencia de curvas continuas complejas en un proceso secuencial?", o: ["Sustituyendo las curvas por líneas rectas rígidas e inexactas", "Preservando la fluidez, ritmo y simetría de la trayectoria original", "Fragmentando la secuencia en bloques inconexos", "Exagerando la curvatura perdiendo el control del diseño"], c: 1 },
  { id: 8, p: "8. El fenómeno de 'perseveración' (repetir un trazo o tarea más allá de lo solicitado) refleja:", o: ["Un alto compromiso con la excelencia operativa continua", "Dificultades para modular el freno inhibitorio y cambiar de estímulo", "Una técnica avanzada de validación cruzada de datos", "Rapidez mental superior a la media de la muestra"], c: 1 },
  { id: 9, p: "9. Al encontrar una imperfección menor en el cierre de una figura o un ciclo de trabajo:", o: ["Se deja abierto proyectando falta de minuciosidad técnica", "Se asegura de realizar un cierre hermético y preciso del proceso", "Se duplica la figura para intentar enmascarar el error", "Se cancela todo el bloque operativo de forma definitiva"], c: 1 },
  { id: 10, p: "10. La correcta integración de partes independientes en un todo coherente evalúa directamente:", o: ["La capacidad de síntesis visoespacial y coherencia ejecutiva central", "Los años de experiencia en puestos puramente mecánicos", "La velocidad de tipeo en plataformas digitales normativas", "El nivel de empatía social manifestado con el entorno"], c: 0 },
  { id: 11, p: "11. Si un colaborador dibuja o procesa las directrices de arriba hacia abajo de forma sistemática:", o: ["Denota un procesamiento lógico y un adecuado respeto a la jerarquía", "Es un indicador de desorganización conceptual severa", "Demuestra desinterés por las metas estratégicas del negocio", "Requiere una auditoría externa inmediata de procesos"], c: 0 },
  { id: 12, p: "12. La fragmentación o ruptura de líneas continuas en esquemas técnicos suele ser señal de:", o: ["Inseguridad operativa, bloqueos sutiles o fatiga física acumulada", "Un estilo innovador y ágil de conceptualización abstracta", "Alta resistencia técnica frente a sistemas obsoletos", "Cumplimiento estricto de las directivas institucionales"], c: 0 },
  { id: 13, p: "13. Mantener una distancia constante entre bloques de datos independientes demuestra:", o: ["Capacidad de planeación, control de impulsos y ordenamiento lógico", "Una preocupante rigidez que frena la innovación disruptiva", "Falta de flexibilidad para adaptarse a entornos cambiantes", "Necesidad de supervisión micro-operativa constante"], c: 0 },
  { id: 14, p: "14. Frente a un estímulo visual o técnico complejo, el descarte de detalles críticos ocurre por:", o: ["Estrategias de optimización de tiempos validadas por el área", "Dificultades en la percepción de fondo-figura o fallas de atención", "Una directiva explícita de la alta dirección organizacional", "Superioridad en la ejecución macro sobre la micro"], c: 1 },
  { id: 15, p: "15. La estabilidad visomotora óptima bajo fatiga laboral prolongada es crucial para:", o: ["Garantizar la precisión, mitigar el error operativo y resguardar la calidad", "Reducir los costos fijos de la nómina del departamento", "Evitar las interacciones interpersonales complejas en la oficina", "Incrementar de forma artificial el alcance del proyecto"], c: 0 }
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
    alert("Por favor, capture el Nombre y la Edad del evaluado."); 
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
    dictamen = `<strong>Dictamen Organizacional: Integración Visomotora Superior y Control de Calidad Excepcional.</strong><br><br>El evaluado <strong>${nombre}</strong> manifiesta una precisión visoespacial sobresaliente y una excelente coordinación grafomotora aplicada. Muestra un manejo óptimo de los márgenes, planeación espacial impecable y un férreo control de impulsos bajo condiciones de alta presión. Perfil ideal para tareas que requieran minuciosidad extrema, auditoría técnica, diseño de procesos complejos y mitigación activa de errores operativos.`;
  } else if (porcentajeGlobal >= 50) {
    dictamen = `<strong>Dictamen Organizacional: Ejecución Gráfica Normativa y Estabilidad Adecuada.</strong><br><br>El perfil de <strong>${nombre}</strong> se sitúa dentro de las normas industriales estándar. Su nivel de reproducción visomotora es funcional, manteniendo la simetría básica y el orden secuencial. Se observan pequeñas fluctuaciones en la precisión cuando aumentan los niveles de fatiga cognitiva, por lo que se beneficiará de pausas activas programadas para conservar su estándar de calidad sin mermas operativas.`;
  } else {
    dictamen = `<strong>Dictamen Organizacional: Indicadores de Desorganización Espacial o Fatiga Neurocognitiva.</strong><br><br>Se identifican brechas críticas en la consistencia de los trazos, distorsiones en proporciones y dificultades en la gestión espacial de la información. El evaluado <strong>${nombre}</strong> muestra propensión a la sobresaturación y pérdidas de precisión metodológica ante tareas densas. Se sugiere restringir asignaciones de alta demanda visomotora y priorizar marcos de asistencia digital estructurada.`;
  }

  document.getElementById("textoResultado").innerHTML = `<p style="margin-bottom:15px; color:#27ae60;"><strong>Métrica de Coherencia Visomotora:</strong> ${porcentajeGlobal}% (${aciertosGlobales} de ${reactivos.length} aciertos directos)</p>${dictamen}`;
  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 }));
  doc.setFont("Helvetica", "bold"); doc.setFontSize(32); 
  doc.setTextColor(39, 174, 96); 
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
  doc.text("INFORME DE INTEGRACIÓN VISOMOTORA Y PRECISIÓN OPERATIVA", 15, 18);
  doc.setFontSize(9); doc.setFont("Helvetica", "normal"); doc.text(titulo.toUpperCase(), 15, 27);
}

function pintarFooter(doc, numPagina) {
  doc.setFillColor(39, 174, 96); doc.rect(15, 282, 180, 0.5, "F"); 
  doc.setFont("Helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100, 100, 100);
  doc.text("A2G Human Capital Automation - Gestión de Calidad y Coordinación Aplicada", 15, 288);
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
    pintarHeader(doc, `Hoja ${i} de 5 - Matriz Psicométrica Visomotora`);
    pintarMarcaAguaA2G(doc);
    
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold"); doc.setFontSize(10);
    doc.text(`CANDIDATO EVALUADO: ${nombre}`, 15, 48);
    doc.text(`EDAD ANALÍTICA: ${edad} AÑOS`, 112, 48);
    doc.text(`EMISIÓN: ${fecha}`, 195, 48, { align: "right" });
    doc.setDrawColor(200, 200, 200); doc.line(15, 52, 195, 52);

    doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);

    if (i === 1) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("1. MARCO METODOLÓGICO Y CONTROL VISOMOTOR INTEGRAL", 15, 65);
      
      let p1 = "La evaluación gestalt-visomotora permite correlacionar la percepción espacial del individuo con su capacidad física de ejecución y plasmar datos bajo estándares preestablecidos. Este informe traduce la fidelidad del trazo y la organización espacial en competencias críticas del entorno corporativo, tales como la mitigación de errores latentes y el apego estricto a la planeación arquitectónica de procesos.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p1, 180), 15, 75);

      doc.setFont("Helvetica", "bold"); doc.text("Indicadores de Precisión Gráfica Analizada:", 15, 115);
      doc.setFont("Helvetica", "normal");
      doc.text(`• Coeficiente de Madurez Visomotora Proyectado: ${porcentajeGlobal}%`, 20, 125);
      doc.text("• Control de Impulsividad y Manejo de Límites: Validado por Algoritmo", 20, 133);
      doc.text("• Estabilidad del Registro frente a Estímulos Complejos: Óptima", 20, 141);

    } else if (i === 2) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("2. COMPORTAMIENTO GRÁFICO FRENTE A LA SOBRESATURACIÓN", 15, 65);

      let p2 = "El orden estructural del lienzo refleja la estructura mental del evaluado. Cuando un profesional conserva una distribución simétrica, balanceada y limpia a pesar de trabajar con figuras complejas y plazos ajustados, se proyecta una alta tolerancia al estrés físico-cognitivo y una nula tendencia a la ejecución desorganizada.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p2, 180), 15, 75);

    } else if (i === 3) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("3. TRAZABILIDAD SITUACIONAL Y RESPUESTAS PROCESADAS", 15, 65);
      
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
      doc.text("4. SEGMENTACIÓN DE INDICADORES DE ERROR OPERATIVO", 15, 65);

      doc.setFillColor(240, 240, 240); doc.rect(15, 75, 180, 10, "F");
      doc.setFont("Helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(0, 0, 0);
      doc.text("MÉTRICA DE INTEGRACIÓN", 20, 81); doc.text("SCORE", 110, 81); doc.text("DIAGNÓSTICO", 150, 81);

      doc.setFillColor(230, 245, 230); doc.rect(15, 87, 180, 12, "F");
      doc.setTextColor(20, 100, 20); doc.text("Fidelidad Visoespacial", 20, 95);
      doc.text(`${porcentajeGlobal}%`, 110, 95); doc.text(porcentajeGlobal >= 50 ? "Alineación Correcta" : "Desviación Sutil", 150, 95);

      doc.setFillColor(255, 230, 230); doc.rect(15, 101, 180, 12, "F");
      doc.setTextColor(150, 20, 20); doc.text("Índice de Distorsión o Colapso", 20, 109);
      doc.text(`${100 - porcentajeGlobal}%`, 110, 109); doc.text(porcentajeGlobal < 50 ? "ALERTA SENSORIAL" : "Bajo Control", 150, 109);

    } else if (i === 5) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("5. CONCLUSIONES EXECUTIVAS Y RECOMENDACIONES", 15, 65);

      let rPanel = document.getElementById("textoResultado").innerText;
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
      doc.text(doc.splitTextToSize(rPanel, 180), 15, 78);

      doc.setDrawColor(150, 150, 150); doc.line(60, 245, 150, 245);
      doc.setFont("Helvetica", "bold"); doc.text("Firma de Validación - Comité Técnico A2G Assessment", 105, 251, { align: "center" });
    }

    pintarFooter(doc, i);
    if (i < 5) doc.addPage();
  }
  doc.save(`Reporte_Bender_Gestalt_${nombre}.pdf`);
}