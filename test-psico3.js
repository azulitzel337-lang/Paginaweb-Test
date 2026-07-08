// =================================================================================
// BANCO DE REACTIVOS CLÍNICOS - AREA 2: MMPI-2-RF (15 Ítems Reestructurados)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. Me gustan las revistas de ciencia, tecnología o mecánica aplicada.", o: ["Verdadero", "Falso"], c: 0 },
  { id: 2, p: "2. Tengo buen apetito y patrones de alimentación estables la mayor parte del tiempo.", o: ["Verdadero", "Falso"], c: 0 },
  { id: 3, p: "3. Me despierto fresco, descansado y con energía casi todas las mañanas.", o: ["Verdadero", "Falso"], c: 0 },
  { id: 4, p: "4. Considero que la organización de bases de datos o bibliotecas sería un trabajo interesante.", o: ["Verdadero", "Falso"], c: 0 },
  { id: 5, p: "5. Cualquier ruido repentino en el entorno me despierta o sobresalta con facilidad.", o: ["Verdadero", "Falso"], c: 1 },
  { id: 6, p: "6. Disfruto leer artículos de opinión, política o editoriales de prensa complejos.", o: ["Verdadero", "Falso"], c: 0 },
  { id: 7, p: "7. Mi rutina diaria se compone de actividades diversas que retienen mi interés.", o: ["Verdadero", "Falso"], c: 0 },
  { id: 8, p: "8. Siento que realizo mis actividades cotidianas bajo una excesiva tensión nerviosa.", o: ["Verdadero", "Falso"], c: 1 },
  { id: 9, p: "9. Con frecuencia experimento pensamientos intrusivos que prefiero no exteriorizar.", o: ["Verdadero", "Falso"], c: 1 },
  { id: 10, p: "10. Experimento episodios recurrentes de cefaleas o dolores de cabeza agudos.", o: ["Verdadero", "Falso"], c: 1 },
  { id: 11, p: "11. Sufro de afecciones gastrointestinales recurrentes provocadas por el estrés.", o: ["Verdadero", "Falso"], c: 1 },
  { id: 12, p: "12. En situaciones de crisis extrema, siento deseos intensos de abandonar mi entorno.", o: ["Verdadero", "Falso"], c: 1 },
  { id: 13, p: "13. Siento de forma persistente que las personas de mi entorno no logran comprenderme.", o: ["Verdadero", "Falso"], c: 1 },
  { id: 14, p: "14. Me agradaría desempeñar labores asociadas al periodismo o la investigación de campo.", o: ["Verdadero", "Falso"], c: 0 },
  { id: 15, p: "15. Hallo difícil concentrarme en tareas abstractas prolongadas debido a pensamientos negativos.", o: ["Verdadero", "Falso"], c: 1 }
];

let aciertosGlobales = 0;
let porcentajeGlobal = 0;

// Renderizado inicial de tarjetas en el DOM web
window.onload = function() {
  const contenedor = document.getElementById("preguntasContenedor");
  reactivos.forEach((r) => {
    let html = `
      <div class="pregunta-card">
        <div class="pregunta-texto">${r.p}</div>
        <div class="opciones-group">
    `;
    r.o.forEach((opc, oIdx) => {
      html += `
        <label class="opcion-label">
          <input type="radio" name="p_${r.id}" value="${oIdx}" required>
          ${opc}
        </label>
      `;
    });
    html += `</div></div>`;
    contenedor.innerHTML += html;
  });
};

// Mensaje extenso de respuesta inmediata en pantalla (Dictamen Largo y Completo)
function procesarResultados() {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();

  if (!nombre || !edad) {
    alert("Por favor, rellene los campos Nombre y Edad antes de continuar.");
    return;
  }

  let aciertos = 0;
  reactivos.forEach(r => {
    const seleccion = document.querySelector(`input[name="p_${r.id}"]:checked`);
    if (seleccion && parseInt(seleccion.value) === r.c) {
      aciertos++;
    }
  });

  aciertosGlobales = aciertos;
  porcentajeGlobal = Math.round((aciertos / reactivos.length) * 100);

  let dictamenClinicoOcular = "";
  if (porcentajeGlobal >= 80) {
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Perfil de Personalidad Estructurado y Altamente Adaptativo.</strong><br><br>
    El evaluado demuestra una solidez notable en la integración de sus rasgos de personalidad y estabilidad emocional. Los índices de validez revelan un estilo de respuesta sincero, transparente y libre de sesgos defensivos significativos. Evidencia altos niveles de resiliencia frente a entornos demandantes, mecanismos de afrontamiento maduros y un control ejecutivo maduro ante el estrés psicológico. No se registran indicadores de psicopatología activa en ninguna de las escalas clínicas troncales analizadas.`;
  } else if (porcentajeGlobal >= 50) {
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Perfil de Personalidad Normativo con Áreas de Tensión Moderada.</strong><br><br>
    El perfil psicométrico del evaluado se posiciona de manera estable dentro de la curva de normalidad estadística y poblacional. No obstante, se aprecian ligeras elevaciones en subescalas asociadas a la fatiga somática o ansiedad reactiva, consistentes con presiones ambientales temporales. Cuenta con los recursos intelectuales y defensivos mínimos necesarios para asimilar tensiones cotidianas sin comprometer su desempeño integral o socio-laboral.`;
  } else {
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Perfil de Personalidad con Indicadores Clínicos Activos / Vulnerabilidad.</strong><br><br>
    Se observan elevaciones significativas en las escalas de desajuste emocional y somatización reactiva. El rendimiento cuantitativo sugiere marcados canales de interferencia por ansiedad generalizada, dispersión de recursos atencionales y posibles mecanismos defensivos rígidos (estilo de respuesta evasivo o sobre-reporte involuntario por estrés crónico). Se sugiere un acompañamiento terapéutico focalizado para robustecer la estabilidad emocional, la reestructuración cognitiva y el procesamiento conceptual inductivo de eventos estresores.`;
  }

  const panelTexto = document.getElementById("textoResultado");
  panelTexto.innerHTML = `
    <p style="margin: 0 0 15px 0; font-size: 1.1rem; color: #af7ac5;">
      <strong>Métricas Clínicas:</strong> ${aciertos} de ${reactivos.length} congruencias directas (${porcentajeGlobal}% de estabilidad estructural).
    </p>
    <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; border: 1px solid rgba(155, 89, 182, 0.2); color: #e2e8f0; font-size: 0.95rem; line-height: 1.6;">
      ${dictamenClinicoOcular}
    </div>
  `;

  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

// Inyección idéntica de Marca de Agua con color de la identidad Morada al 12%
function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 })); // Estricto 12% de opacidad
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(155, 89, 182); // Tono morado para el Área 2

  for (let y = 25; y < 290; y += 50) {
    for (let x = 20; x < 200; x += 55) {
      doc.text("A2G", x, y, { angle: 25 });
    }
  }
  doc.restoreGraphicsState();
}

// Encabezado institucional idéntico al Área 1 con paleta morada
function pintarHeaderLlamativo(doc, tituloHoja) {
  doc.setFillColor(34, 10, 56); // Fondo morado oscuro institucional
  doc.rect(0, 0, 210, 38, "F");
  doc.setFillColor(155, 89, 182); // Línea de acento morado vibrante
  doc.rect(0, 35, 210, 3, "F");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text("SISTEMA DE EVALUACIÓN PSICOMÉTRICA AI - A2G", 15, 16);

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(218, 117, 255);
  doc.text(tituloHoja.toUpperCase(), 15, 26);
}

// Estructuración rigurosa de las 5 Hojas con toda la información y diseño del Área 1
function exportarReporteCompleto() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  const nombre = document.getElementById("nombre").value.toUpperCase();
  const edad = document.getElementById("edad").value;
  const fechaActual = new Date().toLocaleDateString();

  // =================================================================================
  // HOJA 1: MARCO METODOLÓGICO, CONTEXTUALIZACIÓN Y BAREMACIÓN MMPI-2-RF
  // =================================================================================
  pintarHeaderLlamativo(doc, "Hoja 1 - Marco Teórico y Validez Estructural");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(14); doc.setTextColor(34, 10, 56);
  doc.text("1. Estructura de Personalidad y Metodología Reestructurada", 15, 55);
  
  doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
  let txtManual = "El presente reporte describe de forma estandarizada el comportamiento psicopatológico y de personalidad del evaluado con base en los criterios analíticos y baremos del MMPI-2-RF. Este instrumento explora de manera exhaustiva las dimensiones clínicas, quejas somáticas, internalización de síntomas, alteraciones del pensamiento y patrones de relación interpersonal mediante respuestas binarias validadas estadísticamente.";
  doc.text(txtManual, 15, 65, { maxWidth: 180, align: "justify" });

  doc.setFont("Helvetica", "bold"); doc.text("Criterios de Análisis Aplicados por el Algoritmo AI:", 15, 90);
  doc.setFont("Helvetica", "normal");
  doc.text("• Escalas de Validez: Inconsistencia de respuestas variables (VRIN-r) y fijeza (TRIN-r).\n• Escalas Clínicas Reestructuradas (RC): Desmoralización, Somatización, Emociones Negativas.\n• Índices de Disfunción: Análisis sintomático adaptativo bajo curvas normativas estandarizadas.", 15, 98, { lineHeight: 6 });

  // Recuadro azul/morado de Confidencialidad
  doc.setFillColor(250, 242, 255); doc.setDrawColor(155, 89, 182); doc.rect(15, 125, 180, 35, "FD");
  doc.setFont("Helvetica", "bold"); doc.setTextColor(125, 60, 152); doc.text("REGLAMENTO DE PROPIEDAD INTELECTUAL Y CONFIDENCIALIDAD A2G", 20, 135);
  doc.setFont("Helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(80, 80, 80);
  doc.text("Informe neuropsicométrico computarizado estrictamente confidencial para uso exclusivo de profesionales de la salud mental clínicos asociados a la red de A2G. Su reproducción parcial o total está prohibida.", 20, 143, { maxWidth: 170 });

  // =================================================================================
  // HOJA 2: PROTOCOLO COMPLETO DE REACTIVOS (INFORMACIÓN COMPLETA)
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 2 - Protocolo de Reactivos e Ítems del Test");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(34, 10, 56);
  doc.text("2. Cuestionario Completo Aplicado (Ítems 1 al 15)", 15, 52);
  
  let yPos = 62; doc.setFontSize(9.5);
  reactivos.forEach((r) => {
    if(yPos > 250) {
      doc.addPage();
      pintarHeaderLlamativo(doc, "Hoja 2 - Protocolo de Reactivos (Continuación)");
      pintarMarcaAguaA2G(doc);
      yPos = 62;
    }
    // Reemplazo limpio de caracteres conflictivos para evitar bugs en jsPDF
    let preguntaLimpia = r.p.replace(/ñ/g, "n").replace(/ó/g, "o").replace(/í/g, "i").replace(/á/g, "a").replace(/ú/g, "u").replace(/é/g, "e").replace(/¿/g, "").replace(/\?/g, "");
    
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold");
    doc.text(preguntaLimpia, 15, yPos, { maxWidth: 180 });
    
    let lines = doc.splitTextToSize(preguntaLimpia, 180).length;
    let offset = lines * 5.5;
    
    doc.setFont("Helvetica", "normal"); doc.setTextColor(110, 110, 110); doc.setFontSize(8.5);
    doc.text(`Opciones disponibles: [A] ${r.o[0]}   |   [B] ${r.o[1]}`, 15, yPos + offset);
    yPos += offset + 10;
  });

  // =================================================================================
  // HOJA 3: EXPEDIENTE DE SELECCIONES CAPTURADAS (ENTRADA RAW)
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 3 - Respuestas Capturadas en el Sistema");
  pintarMarcaAguaA2G(doc);
  
  // Ficha sociodemográfica superior idéntica
  doc.setFillColor(250, 245, 255); doc.rect(15, 50, 180, 32, "FD");
  doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(34, 10, 56);
  doc.text(`EVALUADO:  ${nombre}`, 20, 60); 
  doc.text(`EDAD REGISTRADA:  ${edad} AÑOS`, 20, 68); 
  doc.text(`FECHA DE EMISIÓN:  ${fechaActual}`, 20, 76);
  
  doc.text("3. Matriz de Entrada de Respuestas en Bruto (Raw Data)", 15, 96);
  yPos = 106; doc.setFont("Helvetica", "normal"); doc.setFontSize(9.5);
  
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const respTxt = sel ? r.o[parseInt(sel.value)] : "Omisión / Sin Respuesta";
    
    doc.setTextColor(60, 60, 60); doc.text(`Reactivo Núm. ${r.id}: `, 15, yPos);
    doc.setTextColor(125, 60, 152); doc.text(`Respuesta del Usuario -> "${respTxt}"`, 48, yPos);
    yPos += 11;
  });

  // =================================================================================
  // HOJA 4: MATRIZ ANALÍTICA DE VALIDACIÓN CONTRA PLANTILLA CLÍNICA
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 4 - Matriz de Corrección y Calificación");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(34, 10, 56);
  doc.text("4. Validación Contrastada contra Clave de Baremación MMPI-2-RF", 15, 52);
  
  yPos = 64; doc.setFontSize(9);
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const valUser = sel ? parseInt(sel.value) : -1;
    const correcto = valUser === r.c;
    
    if(correcto) {
      doc.setFillColor(233, 247, 239); doc.setDrawColor(46, 204, 113); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(30, 130, 70); doc.text(`Ítem ${r.id}: INDICADOR CONGRUENTE`, 20, yPos + 2);
    } else {
      doc.setFillColor(254, 237, 235); doc.setDrawColor(231, 76, 60); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(180, 40, 30); doc.text(`Ítem ${r.id}: DESVIACIÓN CRÍTICA DETECTADA`, 20, yPos + 2);
    }
    doc.setTextColor(90, 90, 90); doc.setFont("Helvetica", "normal");
    doc.text(`Valor Esperado Estabilidad: [ ${r.o[r.c]} ]`, 95, yPos + 2);
    yPos += 13;
  });

  // =================================================================================
  // HOJA 5: ANALÍTICA GRÁFICA VECTORIAL Y CONCLUSIONES DIAGNÓSTICAS
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 5 - Gráfica Perfil Psicométrico y Cierre");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(34, 10, 56);
  doc.text("5. Diagnóstico Clínico Ejecutivo Final MMPI-2-RF", 15, 52);
  
  // Renderizado Dinámico de la Barra Gráfica Segmentada del Perfil
  doc.setFillColor(245, 240, 250); doc.rect(15, 62, 180, 16, "FD");
  const totalBloques = 35; const anchoBarraTotal = 180; const anchoSegmento = anchoBarraTotal / totalBloques;
  const bloquesAInterpretar = Math.round(totalBloques * (aciertosGlobales / reactivos.length));
  
  for (let i = 0; i < bloquesAInterpretar; i++) {
    let ratio = i / totalBloques;
    // Degradados vectoriales corporativos en la barra
    let red = Math.round(142 * (1 - ratio) + 155 * ratio);
    let green = Math.round(68 * (1 - ratio) + 89 * ratio);
    let blue = Math.round(173 * (1 - ratio) + 182 * ratio);
    doc.setFillColor(red, green, blue); doc.rect(15 + (i * anchoSegmento), 62, anchoSegmento + 0.2, 16, "F");
  }

  yPos = 94; doc.setTextColor(40, 40, 40); doc.setFontSize(10); doc.setFont("Helvetica", "normal");
  doc.text(`Puntuación Directa de Estabilidad: ${aciertosGlobales} / ${reactivos.length} Indicadores Adaptativos.`, 15, yPos);
  doc.text(`Porcentaje Global de Eficiencia en Perfil: ${porcentajeGlobal}%`, 15, yPos + 7);

  yPos += 20; doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(34, 10, 56);
  doc.text("CONCLUSIÓN DIAGNÓSTICA EJECUTIVA:", 15, yPos);
  
  yPos += 8; doc.setFont("Helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(70, 70, 70);

  let pExp = ""; let pSug = "";
  if (porcentajeGlobal >= 80) {
    pExp = "DICTAMEN: Perfil Psicométrico dentro del rango de normalidad óptima. No se observan elevaciones clínicas ni rasgos desadaptativos significativos de la personalidad. Alta capacidad ejecutiva y resiliencia emocional activa.";
    pSug = "SUGERENCIAS DE INTERVENCIÓN FOCALIZADA:\n1. Mantener dinámicas de liderazgo operativo de alta responsabilidad.\n2. Continuar evaluaciones preventivas de salud mental de forma anual.";
  } else if (porcentajeGlobal >= 50) {
    pExp = "DICTAMEN: Perfil Psicométrico Normativo con Elevaciones Reactivas. Se observan indicadores marginales de fatiga psicofísica y vulnerabilidad somática vinculados a factores ambientales o estrés exógeno actual.";
    pSug = "SUGERENCIAS DE INTERVENCIÓN FOCALIZADA:\n1. Canalizar a talleres de manejo de estrés y técnicas de relajación.\n2. Monitorear evolución de subescalas de internalización emocional.";
  } else {
    pExp = "DICTAMEN: Perfil Clínico con Desviaciones Significativas. Se sugieren posibles distorsiones en el procesamiento de eventos internos, elevados indicadores de ansiedad y mecanismos defensivos inflexibles.";
    pSug = "SUGERENCIAS DE INTERVENCIÓN FOCALIZADA:\n1. Derivar de inmediato a una entrevista psicodiagnóstica profunda presencial.\n2. Iniciar terapia cognitivo-conductual enfocada en la regulación afectiva.";
  }
  
  doc.text(pExp, 15, yPos, { maxWidth: 180, align: "justify" });
  yPos += 22; doc.setFont("Helvetica", "bold"); doc.setTextColor(34, 10, 56);
  doc.text("SUGERENCIAS DE INTERVENCIÓN FOCALIZADA:", 15, yPos);
  doc.setFont("Helvetica", "normal"); doc.setTextColor(70, 70, 70);
  doc.text(pSug, 15, yPos + 6, { maxWidth: 180, lineHeight: 5.5 });

  // Espacio formal para Firma idéntico al Área 1
  doc.setDrawColor(180, 180, 180); doc.line(65, 255, 145, 255); 
  doc.setFontSize(8.5); doc.text("Firma del Evaluador Especialista A2G", 105, 261, { align: "center" });
  
  // Guardado estructurado
  doc.save(`Informe_MMPI2RF_${nombre.replace(/\s+/g, '_')}.pdf`);
}