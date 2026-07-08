// =================================================================================
// BANCO DE REACTIVOS Y PARÁMETROS CLÍNICOS - MOSS / CLEAVER (15 PREGUNTAS)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. Cuando se presenta una discusión acalorada entre colaboradores en su área, usted suele:", o: ["Intervenir de inmediato para imponer una solución", "Escuchar activamente a ambas partes y mediar un acuerdo", "Esperar a que se calme la situación de forma autónoma", "Reportar el evento a recursos humanos sin interactuar"], c: 1 },
  { id: 2, p: "2. Al asignársele una directiva técnica de un puesto jerárquico superior con la que no está de acuerdo:", o: ["La ejecuta sin chistar acatando la norma de inmediato", "Expresa sus argumentos técnicos de forma asertiva pero constructiva", "Ignora la instrucción y trabaja bajo sus propios métodos", "Muestra inconformidad abierta al resto de sus compañeros"], c: 1 },
  { id: 3, p: "3. Frente a un cambio repentino e imprevisto en los objetivos trimestrales del negocio:", o: ["Siente frustración y resistencia severa", "Analiza el nuevo escenario y reestructura su plan rápidamente", "Sigue operando igual hasta recibir llamadas de atención", "Espera a que un compañero le indique qué hacer"], c: 1 },
  { id: 4, p: "4. En las dinámicas internas de un equipo de trabajo, usted prefiere destacar por:", o: ["Su empuje y dirección para alcanzar las metas a toda costa", "Su capacidad para persuadir, motivar e integrar al grupo", "Su constancia, paciencia y ejecución metodológica", "Su meticulosidad, orden y estricto apego a los estándares"], c: 1 },
  { id: 5, p: "5. Si un subordinado entrega de forma constante reportes con errores tipográficos menores:", o: ["Lo reprende públicamente para sentar un precedente", "Programa una sesión de retroalimentación en privado para instruirlo", "Corrige los errores usted mismo para evitar contratiempos", "Ignora el detalle mientras el número macro sea correcto"], c: 1 },
  { id: 6, p: "6. Ante una situación donde los recursos económicos y de tiempo son críticamente escasos:", o: ["Toma decisiones rápidas asumiendo riesgos calculados", "Busca consensos interminables retrasando el proyecto", "Se paraliza delegando la responsabilidad por completo", "Abandona la asignación argumentando fallas de origen"], c: 0 },
  { id: 7, p: "7. ¿Cómo reacciona habitualmente cuando sus colaboradores cercanos critican sus métodos?", o: ["Escucha con apertura evaluando la validez del comentario", "Adopta una postura defensiva u hostil inmediata", "Sanciona administrativamente la falta de subordinación", "Finge estar de acuerdo pero mantiene su línea inalterada"], c: 0 },
  { id: 8, p: "8. Cuando lidera un proyecto estratégico de largo alcance, su prioridad principal es:", o: ["La velocidad de entrega por encima de cualquier estándar", "El clima laboral y el bienestar socioemocional del equipo", "El seguimiento exacto de la metodología y la calidad analítica", "La delegación total de las tareas sin monitoreo"], c: 2 },
  { id: 9, p: "9. Si un cliente corporativo se muestra sumamente agresivo por un retraso operativo:", o: ["Responde con la misma intensidadiniendo a la organización", "Mantiene la ecuanimidad, valida el malestar y propone soluciones", "Evita la llamada delegando la atención al personal operativo", "Ofrece compensaciones financieras inviables sin consultar"], c: 1 },
  { id: 10, p: "10. Se considera una persona que se siente más cómoda trabajando en entornos:", o: ["Altamente competitivos y cambiantes día con día", "Donde la interacción social y la persuasión son clave", "Estables, estructurados y con rutinas predecibles", "Rígidos, regidos por auditorías y alta precisión técnica"], c: 2 },
  { id: 11, p: "11. Ante un conflicto de intereses personales con una norma estricta de la empresa:", o: ["Aseca la norma íntegramente priorizando la ética institucional", "Busca lagunas legales en el reglamento para su beneficio", "Rompe el lineamiento asumiendo que nadie lo detectará", "Renuncia de forma inmediata sin justificar"], c: 0 },
  { id: 12, p: "12. Cuando delega una actividad crítica a un miembro del personal de operación:", o: ["Monitorea minuciosamente cada paso de forma intrusiva", "Establece objetivos claros y puntos de revisión específicos", "Abandona el seguimiento esperando el resultado final", "Le pide a otro colaborador que supervise en su lugar"], c: 1 },
  { id: 13, p: "13. Al recibir un reconocimiento o ascenso directivo relevante dentro de la estructura:", o: ["Asume todo el mérito validando su superioridad", "Comparte el logro con su equipo reconociendo el soporte", "Le resta importancia mostrando indiferencia absoluta", "Siente temor por el incremento de responsabilidades"], c: 1 },
  { id: 14, p: "14. La dimensión de 'Constancia y Estabilidad' (S) se refleja en su comportamiento cuando:", o: ["Cambia de opinión constantemente sin base sólida", "Mantiene un ritmo de trabajo metódico y apoya al grupo", "Busca confrontaciones para acelerar los procesos", "Evita todo contacto humano durante la jornada"], c: 1 },
  { id: 15, p: "15. ¿Qué describe mejor su conducta al integrarse a una organización totalmente nueva?", o: ["Modificar los procesos existentes de forma impositiva", "Observar la cultura interna y adaptarse progresivamente con empatía", "Aislarse por completo limitándose a sus tareas asignadas", "Exigir privilegios especiales desde el primer día"], c: 1 }
];

let aciertosGlobales = 0;
let porcentajeGlobal = 0;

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

function procesarResultados() {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();
  if (!nombre || !edad) { alert("Capture los datos solicitados."); return; }

  let aciertos = 0;
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    if (sel && parseInt(sel.value) === r.c) aciertos++;
  });

  aciertosGlobales = aciertos;
  porcentajeGlobal = Math.round((aciertos / reactivos.length) * 100);

  let dictamen = "";
  if (porcentajeGlobal >= 80) {
    dictamen = `<strong>Dictamen Técnico: Perfil Conductual Altamente Adaptativo y Prosocial.</strong><br><br>El reporte conductual adaptativo de <strong>${nombre}</strong> proyecta un excelente equilibrio de asertividad, mediación de conflictos y apego a lineamientos éticos organizacionales. Posee competencias críticas para el liderazgo integrador, mostrando empatía combinada con una sólida orientación a resultados sustentables. Apto para el manejo de equipos multidisciplinarios.`;
  } else if (porcentajeGlobal >= 50) {
    dictamen = `<strong>Dictamen Técnico: Perfil Conductual Normativo con Enfoque Operativo.</strong><br><br>El colaborador <strong>${nombre}</strong> se sitúa en un rango funcional adaptativo. Presenta una tendencia a responder de manera favorable ante estructuras claras y rutinas estables. Puede mostrar cierta resistencia sutil a cambios imprevistos macro o alta volatilidad ambiental, pero conserva defensas funcionales que aseguran la continuidad de sus tareas.`;
  } else {
    dictamen = `<strong>Dictamen Técnico: Indicadores de Alerta en Dinámica Laboral e Interacción.</strong><br><br>Se observan rasgos de vulnerabilidad en el manejo de la frustración y respuestas defensivas o evasivas ante figuras de autoridad o clientes. El perfil sugiere propensión al desgaste por estrés alostático acumulado, interfiriendo en su asertividad interpersonal. <strong>Sugerencia A2G:</strong> Acompañamiento en programas de inteligencia emocional y comunicación asertiva.`;
  }

  document.getElementById("textoResultado").innerHTML = `<p style="margin-bottom:15px; color:#f1c40f;"><strong>Índice de Inteligencia Conductual (A2G):</strong> ${porcentajeGlobal}% (${aciertosGlobales} de ${reactivos.length} elecciones óptimas)</p>${dictamen}`;
  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 }));
  doc.setFont("Helvetica", "bold"); doc.setFontSize(32); doc.setTextColor(241, 196, 15);
  for (let y = 40; y < 290; y += 65) {
    for (let x = 20; x < 200; x += 60) {
      doc.text("A2G", x, y, { angle: 35 });
    }
  }
  doc.restoreGraphicsState();
}

function pintarHeader(doc, titulo) {
  doc.setFillColor(15, 23, 25); doc.rect(0, 0, 210, 35, "F");
  doc.setFillColor(241, 196, 15); doc.rect(0, 35, 210, 2, "F");
  doc.setFont("Helvetica", "bold"); doc.setFontSize(14); doc.setTextColor(255, 255, 255);
  doc.text("CRIBADO DE COMPORTAMIENTO ADAPTATIVO (MOSS/CLEAVER)", 15, 18);
  doc.setFontSize(9); doc.setFont("Helvetica", "normal"); doc.text(titulo.toUpperCase(), 15, 27);
}

function pintarFooter(doc, numPagina) {
  doc.setFillColor(241, 196, 15); doc.rect(15, 282, 180, 0.5, "F");
  doc.setFont("Helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100, 100, 100);
  doc.text("A2G Behavioral System - Confidencialidad Absoluta de Datos Sometidos", 15, 288);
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
    pintarHeader(doc, `Hoja ${i} de 5 - Análisis Clínico Conductual`);
    pintarMarcaAguaA2G(doc);
    
    // Bloque institucional de datos demográficos del candidato - UBICACIÓN CORREGIDA
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold"); doc.setFontSize(10);
    doc.text(`EVALUADO: ${nombre}`, 15, 48);
    doc.text(`EDAD ANALÍTICA: ${edad} AÑOS`, 115, 48);
    doc.text(`EMISIÓN: ${fecha}`, 195, 48, { align: "right" });
    doc.setDrawColor(200, 200, 200); doc.line(15, 52, 195, 52);

    doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);

    if (i === 1) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35); // Título Gris Oscuro estilo Test 5
      doc.text("1. MARCO METODOLÓGICO DEL PERFILADO DE CONDUCTA", 15, 65);
      
      let p1 = "La autovaloración reactiva del comportamiento determina cómo interactúa el evaluado bajo condiciones normativas y contextos de alta presión. A diferencia de las habilidades intelectuales duras, este cribado proyecta las tendencias empáticas, el nivel de asertividad situacional y la capacidad interna para mitigar fricciones relacionales en los ecosistemas de la organización.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p1, 180), 15, 75);

      doc.setFont("Helvetica", "bold"); doc.text("Dimensiones Conductuales Cubiertas:", 15, 115);
      doc.setFont("Helvetica", "normal");
      doc.text("• Inteligencia Social: Capacidad de mediar desacuerdos y mantener la cohesión grupal.", 20, 125);
      doc.text("• Orientación Institucional: Apego a normativas internas y marcos éticos del negocio.", 20, 133);
      doc.text(`• Tasa de Adaptabilidad Evaluada en Sistema: ${porcentajeGlobal}%`, 20, 141);

    } else if (i === 2) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("2. REGULACIÓN INTERPERSONAL Y TRABAJO EN EQUIPO", 15, 65);

      let p2 = "Las fluctuaciones en el humor y el estilo de afrontamiento determinan directamente la permanencia y efectividad de un colaborador. La correlación de respuestas permite catalogar si los mecanismos defensivos del sujeto son maduros y asertivos o si presenta rasgos de reactividad hostil que pongan en riesgo el clima laboral de su departamento.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p2, 180), 15, 75);

    } else if (i === 3) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("3. MATRIZ DE RESPUESTAS REGISTRADAS (BLOQUE MUESTRA)", 15, 65);
      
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
      doc.text("4. SEGMENTACIÓN DE ESTADOS Y MATRIZ SEMÁFORO", 15, 65);

      doc.setFillColor(240, 240, 240); doc.rect(15, 75, 180, 10, "F");
      doc.setFont("Helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(0, 0, 0);
      doc.text("DIMENSIÓN CONDUCTUAL", 20, 81); doc.text("SCORE", 110, 81); doc.text("DIAGNÓSTICO", 150, 81);

      doc.setFillColor(230, 245, 230); doc.rect(15, 87, 180, 12, "F");
      doc.setTextColor(20, 100, 20); doc.text("Homeostasis Interpersonal", 20, 95);
      doc.text(`${porcentajeGlobal}%`, 110, 95); doc.text(porcentajeGlobal >= 50 ? "Estable / Óptimo" : "Vulnerable", 150, 95);

      doc.setFillColor(255, 230, 230); doc.rect(15, 101, 180, 12, "F");
      doc.setTextColor(150, 20, 20); doc.text("Riesgo de Fricción Operativa", 20, 109);
      doc.text(`${100 - porcentajeGlobal}%`, 110, 109); doc.text(porcentajeGlobal < 50 ? "RIESGO RELEVANTE" : "Mitigado", 150, 109);

    } else if (i === 5) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("5. DICTAMEN INTEGRAL Y LÍNEAS DE ACCIÓN", 15, 65);

      let rPanel = document.getElementById("textoResultado").innerText;
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
      doc.text(doc.splitTextToSize(rPanel, 180), 15, 78);

      doc.setDrawColor(150, 150, 150); doc.line(60, 245, 150, 245);
      doc.setFont("Helvetica", "bold"); doc.text("Firma de Certificación - Corporativo A2G System", 105, 251, { align: "center" });
    }

    pintarFooter(doc, i);
    if (i < 5) doc.addPage();
  }
  doc.save(`Reporte_Moss_Cleaver_${nombre}.pdf`);
}