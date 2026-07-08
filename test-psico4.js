// =================================================================================
// BANCO DE REACTIVOS CLÍNICOS - ÁREA 2: M.I.N.I. (15 Ítems de Cribado Estructurado)
// =================================================================================
// Nota: Cada test almacena sus propios reactivos de manera independiente sin mezclar con otras áreas.
const reactivos = [
  { id: 1, p: "1. Ha experimentado un estado de animo deprimido, triste o decaido casi todo el dia?", o: ["Sí", "No"], c: 1 },
  { id: 2, p: "2. Ha notado una perdida evidente del interes o placer en las actividades cotidianas?", o: ["Sí", "No"], c: 1 },
  { id: 3, p: "3. Ha sufrido variaciones significativas en su peso o apetito habitual sin hacer dieta?", o: ["Sí", "No"], c: 1 },
  { id: 4, p: "4. Ha experimentado insomnio recurrente o somnolencia excesiva casi todos los dias?", o: ["Sí", "No"], c: 1 },
  { id: 5, p: "5. Siente una agitacion psicomotora o enlentecimiento observable por las personas del entorno?", o: ["Sí", "No"], c: 1 },
  { id: 6, p: "6. Ha tenido sensaciones persistentes de fatiga, perdida de energia o cansancio cronico?", o: ["Sí", "No"], c: 1 },
  { id: 7, p: "7. Experimenta sentimientos de inutilidad excesiva o culpa desproporcionada?", o: ["Sí", "No"], c: 1 },
  { id: 8, p: "8. Nota dificultades para concentrarse, pensar con claridad o tomar decisiones basicas?", o: ["Sí", "No"], c: 1 },
  { id: 9, p: "9. Ha pensado de manera recurrente que la vida no vale la pena o ha tenido ideas autoliticas?", o: ["Sí", "No"], c: 1 },
  { id: 10, p: "10. Ha tenido crisis repentinas de ansiedad, panico o temor intenso injustificado?", o: ["Sí", "No"], c: 1 },
  { id: 11, p: "11. Siente un temor persistente a situaciones sociales o a ser juzgado negativamente?", o: ["Sí", "No"], c: 1 },
  { id: 12, p: "12. Experimenta la necesidad incontrolable de repetir conductas o rituales de comprobacion?", o: ["Sí", "No"], c: 1 },
  { id: 13, p: "13. Ha revivido de forma involuntaria e intrusiva algun suceso altamente traumatico?", o: ["Sí", "No"], c: 1 },
  { id: 14, p: "14. Nota una tendencia marcada a preocuparse en exceso por multiples problemas cotidianos?", o: ["Sí", "No"], c: 1 },
  { id: 15, p: "15. Ha consumido sustancias o farmacos con el unico fin de mitigar su malestar emocional?", o: ["Sí", "No"], c: 1 }
];

let aciertosGlobales = 0;
let porcentajeGlobal = 0;

// Inicialización y pintado de reactivos en la interfaz HTML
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

// Procesamiento algorítmico y despliegue del dictamen médico extenso en pantalla
function procesarResultados() {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();

  if (!nombre || !edad) {
    alert("Por favor, capture el Nombre y la Edad antes de calcular el diagnóstico.");
    return;
  }

  let respuestasNo = 0; // La respuesta normativa/saludable es "No" (índice 1)
  reactivos.forEach(r => {
    const seleccion = document.querySelector(`input[name="p_${r.id}"]:checked`);
    if (seleccion && parseInt(seleccion.value) === r.c) {
      respuestasNo++;
    }
  });

  aciertosGlobales = respuestasNo;
  porcentajeGlobal = Math.round((respuestasNo / reactivos.length) * 100);

  let dictamenTexto = "";
  if (porcentajeGlobal >= 80) {
    dictamenTexto = `<strong>Dictamen: Ausencia de Indicadores Clínicos Agudos (Perfil Estable).</strong><br><br>
    El cribado algorítmico mediante la M.I.N.I. revela que el evaluado se sitúa dentro de los rangos normativos esperados. Los marcadores reactivos no reflejan sintomatología compatible con episodios afectivos mayores, trastornos de ansiedad generalizada o alteraciones del espectro fóbico-compulsivo. Muestra recursos de afrontamiento psicológico funcionales y una adecuada modulación frente a los estresores ambientales usuales.`;
  } else if (porcentajeGlobal >= 50) {
    dictamenTexto = `<strong>Dictamen: Presencia de Indicadores Clínicos Moderados (Fase de Alerta).</strong><br><br>
    Se identifican elevaciones puntuales en las dimensiones afectiva y atencional. El perfil psicométrico sugiere un estado de fatiga emocional reactivo, posiblemente ligado a contingencias del entorno laboral o personal reciente. Si bien no se consolida un diagnóstico sindromático agudo completo, se aconseja el monitoreo de los patrones higiénicos del sueño y actividades de regulación emocional adaptativa.`;
  } else {
    dictamenTexto = `<strong>Dictamen: Alerta de Alta Significancia Neuropsiquiátrica (Acción Inmediata).</strong><br><br>
    El motor analítico ha detectado múltiples indicadores de interferencia clínica activos que cumplen criterios de intensidad sustancial bajo las directrices de la M.I.N.I. Se observan afecciones marcadas en el estado del ánimo, esferas cognitivas e intrusión ansiosa generalizada que comprometen la funcionalidad cotidiana. **Recomendación Directa:** Es imperativo programar una interconsulta psicodiagnóstica profunda presencial para establecer directrices de contención terapéutica estructurada.`;
  }

  const panelTexto = document.getElementById("textoResultado");
  panelTexto.innerHTML = `
    <p style="margin: 0 0 15px 0; font-size: 1.1rem; color: #af7ac5;">
      <strong>Índice de Estabilidad Emocional:</strong> ${porcentajeGlobal}% (${respuestasNo} respuestas normativas de ${reactivos.length}).
    </p>
    <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; border: 1px solid rgba(155, 89, 182, 0.2); color: #e2e8f0; font-size: 0.95rem; line-height: 1.6;">
      ${dictamenTexto}
    </div>
  `;

  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

// Inyección de Marca de Agua Institucional (Opacidad estricta al 12% y paleta Morada)
function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 }));
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(155, 89, 182); // Identidad Morada del Área 2

  for (let y = 25; y < 290; y += 50) {
    for (let x = 20; x < 200; x += 55) {
      doc.text("A2G", x, y, { angle: 25 });
    }
  }
  doc.restoreGraphicsState();
}

// Encabezado premium e idéntico del reporte con acentos morados
function pintarHeaderLlamativo(doc, tituloHoja) {
  doc.setFillColor(34, 10, 56); // Fondo morado oscuro institucional
  doc.rect(0, 0, 210, 38, "F");
  doc.setFillColor(155, 89, 182); // Línea de acento morada brillante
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

// Compilación completa y robusta de las 5 páginas del PDF llenas de información real
function exportarReporteCompleto() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  const nombre = document.getElementById("nombre").value.toUpperCase();
  const edad = document.getElementById("edad").value;
  const fechaActual = new Date().toLocaleDateString();

  // =================================================================================
  // HOJA 1: MARCO METODOLÓGICO, CONTEXTUALIZACIÓN Y ESPECIFICACIONES M.I.N.I.
  // =================================================================================
  pintarHeaderLlamativo(doc, "Hoja 1 - Marco Teórico y Criterios Analíticos");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(14); doc.setTextColor(34, 10, 56);
  doc.text("1. Metodología de Cribado Estructurado Neuropsiquiátrico", 15, 55);
  
  doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
  let txtManual = "El presente informe ejecutivo expone los hallazgos clínicos obtenidos mediante la administración digitalizada de la Entrevista Neuropsiquiátrica Internacional M.I.N.I. Este instrumento de tamizaje explora de manera algorítmica los principales módulos clínicos del eje de salud mental, traduciendo las entradas del usuario en correlatos diagnósticos orientativos bajo las directrices estadísticas del DSM-5.";
  doc.text(txtManual, 15, 65, { maxWidth: 180, align: "justify" });

  doc.setFont("Helvetica", "bold"); doc.text("Dimensiones Exploradas en este Mapeo Automatizado:", 15, 92);
  doc.setFont("Helvetica", "normal");
  doc.text("• Esfera Afectiva: Fluctuaciones del ánimo, anhedonia reactiva y fatiga somática.\n• Esfera Ansiosa: Respuestas de pánico, conductas de evitación social e hiperalerta.\n• Ajuste de Estabilidad: Determinación y peso probabilístico de distorsiones funcionales.", 15, 100, { lineHeight: 6 });

  // Recuadro morado institucional de confidencialidad
  doc.setFillColor(250, 242, 255); doc.setDrawColor(155, 89, 182); doc.rect(15, 130, 180, 35, "FD");
  doc.setFont("Helvetica", "bold"); doc.setTextColor(125, 60, 152); doc.text("AVISO DE CONFIDENCIALIDAD Y TRATAMIENTO CLÍNICO A2G", 20, 140);
  doc.setFont("Helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(80, 80, 80);
  doc.text("Los datos psicométricos e indicadores diagnósticos contenidos en este documento digital son estrictamente confidenciales. Su uso está reservado al personal clínico autorizado y a la red de especialistas A2G.", 20, 148, { maxWidth: 170 });

  // =================================================================================
  // HOJA 2: PROTOCOLO COMPLETO DE REACTIVOS DE LA PRUEBA (INFORMACIÓN INYECTADA)
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 2 - Protocolo Completo de Reactivos M.I.N.I.");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(34, 10, 56);
  doc.text("2. Cuestionario de Tamizaje Estructurado (Ítems 1 al 15)", 15, 52);
  
  let yPos = 62; doc.setFontSize(9.5);
  reactivos.forEach((r) => {
    if(yPos > 250) {
      doc.addPage();
      pintarHeaderLlamativo(doc, "Hoja 2 - Protocolo Completo de Reactivos (Continuación)");
      pintarMarcaAguaA2G(doc);
      yPos = 62;
    }
    // Sanitización exhaustiva de caracteres especiales para blindar jsPDF contra errores internos
    let preguntaLimpia = r.p.replace(/ñ/g, "n").replace(/ó/g, "o").replace(/í/g, "i").replace(/á/g, "a").replace(/ú/g, "u").replace(/é/g, "e").replace(/¿/g, "").replace(/\?/g, "");
    
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold");
    doc.text(preguntaLimpia, 15, yPos, { maxWidth: 180 });
    
    let lines = doc.splitTextToSize(preguntaLimpia, 180).length;
    let offset = lines * 5.5;
    
    doc.setFont("Helvetica", "normal"); doc.setTextColor(110, 110, 110); doc.setFontSize(8.5);
    doc.text(`Opciones estandarizadas de respuesta: [A] ${r.o[0]}    |    [B] ${r.o[1]}`, 15, yPos + offset);
    yPos += offset + 10;
  });

  // =================================================================================
  // HOJA 3: EXPEDIENTE SÓLIDO DE SELECCIONES CAPTURADAS (DATOS EN BRUTO)
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 3 - Ficha Sociodemográfica e Historial Raw");
  pintarMarcaAguaA2G(doc);
  
  // Tabla/Ficha de datos sociodemográficos idéntica al Área 1
  doc.setFillColor(250, 245, 255); doc.rect(15, 50, 180, 32, "FD");
  doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(34, 10, 56);
  doc.text(`EVALUADO:  ${nombre}`, 20, 60); 
  doc.text(`EDAD CAPTURADA:  ${edad} AÑOS`, 20, 68); 
  doc.text(`FECHA DE GENERACIÓN:  ${fechaActual}`, 20, 76);
  
  doc.text("3. Historial de Entradas Recopiladas en Bruto (Raw Data)", 15, 96);
  yPos = 106; doc.setFont("Helvetica", "normal"); doc.setFontSize(9.5);
  
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const respTxt = sel ? r.o[parseInt(sel.value)] : "Omisión o registro en blanco";
    
    doc.setTextColor(60, 60, 60); doc.text(`Ítem de Cribado Núm. ${r.id}: `, 15, yPos);
    doc.setTextColor(125, 60, 152); doc.text(`Selección Registrada -> "${respTxt}"`, 55, yPos);
    yPos += 11;
  });

  // =================================================================================
  // HOJA 4: MATRIZ SEMÁFORO DE VALIDACIÓN CONTRA PLANTILLA CLÍNICA
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 4 - Tabla de Calificación y Validación Semáforo");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(34, 10, 56);
  doc.text("4. Análisis Contrastado contra Plantilla Normativa M.I.N.I.", 15, 52);
  
  yPos = 64; doc.setFontSize(9);
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const valUser = sel ? parseInt(sel.value) : -1;
    const correcto = valUser === r.c; // Es correcto/saludable si respondió "No" (índice 1)
    
    if(correcto) {
      // Inyección de rectángulos verdes para respuestas normativas
      doc.setFillColor(233, 247, 239); doc.setDrawColor(46, 204, 113); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(30, 130, 70); doc.text(`Filtro ${r.id}: RESPUESTA NORMATIVA / AUSENCIA`, 20, yPos + 2);
    } else {
      // Inyección de rectángulos rojos para desviaciones críticas (Indicador Activo)
      doc.setFillColor(254, 237, 235); doc.setDrawColor(231, 76, 60); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(180, 40, 30); doc.text(`Filtro ${r.id}: REACCIÓN DE ALERTA CLÍNICA`, 20, yPos + 2);
    }
    doc.setTextColor(90, 90, 90); doc.setFont("Helvetica", "normal");
    doc.text(`Criterio Esperable: [ ${r.o[r.c]} ]`, 110, yPos + 2);
    yPos += 13;
  });

  // =================================================================================
  // HOJA 5: ANALÍTICA GRÁFICA VECTORIAL, DICTAMEN Y CIERRE FORMAL
  // =================================================================================
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 5 - Conclusiones Clínicas y Gráfica de Perfil");
  pintarMarcaAguaA2G(doc);
  
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(34, 10, 56);
  doc.text("5. Diagnóstico Ejecutivo e Indicaciones Clínicas Finales", 15, 52);
  
  // Renderizado Vectorial Dinámico de la Barra Gráfica de Perfil Emocional
  doc.setFillColor(245, 240, 250); doc.rect(15, 62, 180, 16, "FD");
  const totalBloques = 35; const anchoBarraTotal = 180; const anchoSegmento = anchoBarraTotal / totalBloques;
  const bloquesAInterpretar = Math.round(totalBloques * (aciertosGlobales / reactivos.length));
  
  for (let i = 0; i < bloquesAInterpretar; i++) {
    let ratio = i / totalBloques;
    // Degradados morados de alta precisión para coincidir con la identidad visual
    let red = Math.round(142 * (1 - ratio) + 155 * ratio);
    let green = Math.round(68 * (1 - ratio) + 89 * ratio);
    let blue = Math.round(173 * (1 - ratio) + 182 * ratio);
    doc.setFillColor(red, green, blue); doc.rect(15 + (i * anchoSegmento), 62, anchoSegmento + 0.2, 16, "F");
  }

  yPos = 94; doc.setTextColor(40, 40, 40); doc.setFontSize(10); doc.setFont("Helvetica", "normal");
  doc.text(`Respuestas Adaptativas Consolidadas: ${aciertosGlobales} / ${reactivos.length} ítems dentro de la norma.`, 15, yPos);
  doc.text(`Índice General de Coherencia Emocional: ${porcentajeGlobal}%`, 15, yPos + 7);

  yPos += 20; doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(34, 10, 56);
  doc.text("CONCLUSIÓN DIAGNÓSTICA DEL MOTOR AI A2G:", 15, yPos);
  
  yPos += 8; doc.setFont("Helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(70, 70, 70);

  let pExp = ""; let pSug = "";
  if (porcentajeGlobal >= 80) {
    pExp = "DICTAMEN: Estructura neuropsiquiátrica funcional y balanceada. El tamizaje estructurado M.I.N.I. no reporta sintomatología clínica activa ni criterios sindromáticos de vulnerabilidad en las áreas afectivas exploradas.";
    pSug = "SUGERENCIAS Y ACCIONES DE INTERVENCIÓN:\n1. Continuar con sus actividades de desarrollo y hábitos saludables de autocuidado.\n2. Programar reevaluación automatizada de control en un periodo de 12 meses.";
  } else if (porcentajeGlobal >= 50) {
    pExp = "DICTAMEN: Perfil Clínico Normativo con Elevaciones Marginales. Se aprecian manifestaciones aisladas de agotamiento cognitivo y respuestas somáticas secundarias, comúnmente asociadas a picos transitorios de estrés.";
    pSug = "SUGERENCIAS Y ACCIONES DE INTERVENCIÓN:\n1. Integrar pausas psicofísicas estructuradas durante la jornada laboral diaria.\n2. Asistir a sesiones complementarias de mindfulness o regulación tensional.";
  } else {
    pExp = "DICTAMEN: Cribado Clínico con Alertas de Alta Relevancia. Se registra la activación simultánea de múltiples criterios de la escala M.I.N.I., lo que apunta a una interferencia significativa en la calidad de vida.";
    pSug = "SUGERENCIAS Y ACCIONES DE INTERVENCIÓN:\n1. Canalizar de forma prioritaria a una sesión clínica presencial de profundización.\n2. Estructurar un esquema psicoterapéutico enfocado en reestructuración cognitiva.";
  }
  
  doc.text(pExp, 15, yPos, { maxWidth: 180, align: "justify" });
  yPos += 22; doc.setFont("Helvetica", "bold"); doc.setTextColor(34, 10, 56);
  doc.text("PLAN DE ACCIÓN SUGERIDO (PAS):", 15, yPos);
  doc.setFont("Helvetica", "normal"); doc.setTextColor(70, 70, 70);
  doc.text(pSug, 15, yPos + 6, { maxWidth: 180, lineHeight: 5.5 });

  // Línea formal y firma corporativa idéntica al Área 1
  doc.setDrawColor(180, 180, 180); doc.line(65, 255, 145, 255); 
  doc.setFontSize(8.5); doc.text("Firma del Evaluador Especialista A2G", 105, 261, { align: "center" });
  
  // Disparador del guardado estructurado
  doc.save(`Cribado_MINI_A2G_${nombre.replace(/\s+/g, '_')}.pdf`);
}