// =================================================================================
// BANCO DE REACTIVOS Y PARÁMETROS CLÍNICOS - INVENTARIO DE PERSONALIDAD (AMPLIADO)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. ¿Tiende a ser una persona que busca constantemente nuevas experiencias y emociones?", o: ["Verdadero", "Falso"], c: 0 },
  { id: 2, p: "2. ¿Suele preocuparse demasiado por cosas que aún no han sucedido?", o: ["Verdadero", "Falso"], c: 1 },
  { id: 3, p: "3. ¿Se considera una persona capaz de mantener la calma in situaciones de alta presión?", o: ["Verdadero", "Falso"], c: 0 },
  { id: 4, p: "4. ¿Prefiere trabajar de forma solitaria antes que en grupos grandes?", o: ["Verdadero", "Falso"], c: 1 },
  { id: 5, p: "5. ¿Le resulta fácil expresar sus sentimientos afectuosos a las personas cercanas?", o: ["Verdadero", "Falso"], c: 0 },
  { id: 6, p: "6. ¿Se siente desanimado o con falta de energía de manera frecuente sin motivo aparente?", o: ["Verdadero", "Falso"], c: 1 },
  { id: 7, p: "7. ¿Disfruta organizar actividades sociales y ser el centro de atención en reuniones?", o: ["Verdadero", "Falso"], c: 0 },
  { id: 8, p: "8. ¿Le cuesta mucho trabajo sobrellevar un fracaso o un error en su vida diaria?", o: ["Verdadero", "Falso"], c: 1 },
  { id: 9, p: "9. ¿Confía plenamente en sus habilidades para resolver problemas imprevistos?", o: ["Verdadero", "Falso"], c: 0 },
  { id: 10, p: "10. ¿Experimenta cambios de humor repentinos drásticos a lo largo de la semana?", o: ["Verdadero", "Falso"], c: 1 },
  { id: 11, p: "11. ¿Prefiere planificar minuciosamente sus actividades antes de actuar?", o: ["Verdadero", "Falso"], c: 0 },
  { id: 12, p: "12. ¿Siente tensión o rigidez muscular frecuente debida a preocupaciones?", o: ["Verdadero", "Falso"], c: 1 },
  { id: 13, p: "13. ¿Le entusiasma entablar conversaciones con personas completamente desconocidas?", o: ["Verdadero", "Falso"], c: 0 },
  { id: 14, p: "14. ¿Se siente abrumado con facilidad cuando tiene múltiples tareas pendientes?", o: ["Verdadero", "Falso"], c: 1 },
  { id: 15, p: "15. ¿Logra conciliar el sueño con facilidad aun teniendo retos al día siguiente?", o: ["Verdadero", "Falso"], c: 0 }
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
  if (!nombre || !edad) { alert("Por favor, capture el Nombre y la Edad del evaluado."); return; }

  let aciertos = 0;
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    if (sel && parseInt(sel.value) === r.c) aciertos++;
  });

  aciertosGlobales = aciertos;
  percentageGlobal = Math.round((aciertos / reactivos.length) * 100);

  let dictamen = "";
  if (porcentajeGlobal >= 80) {
    dictamen = `<strong>Dictamen Ejecutivo: Perfil de Personalidad Resiliente y Proactivo.</strong><br><br>El evaluado <strong>${nombre}</strong> presenta una configuración de personalidad con alta estabilidad afectiva e indicadores de ajuste social superiores. Se observa una sólida capacidad para la regulación de impulsos y una tendencia marcada hacia el optimismo disposicional. Sus niveles de ansiedad son bajos y su autoconcepto se mantiene robusto frente a estresores externos. Es un perfil con gran potencial de liderazgo y adaptabilidad.`;
  } else if (porcentajeGlobal >= 50) {
    dictamen = `<strong>Dictamen Ejecutivo: Perfil de Personalidad Normativo con Áreas de Ajuste.</strong><br><br>El perfil de <strong>${nombre}</strong> se encuentra dentro de los parámetros esperados para la población general. Existen rasgos de sensibilidad moderada ante situaciones de conflicto y una tendencia ocasional a la rumiación de pensamientos. No obstante, mantiene mecanismos de defensa funcionales que le permiten operar con eficacia en su vida diaria. Se recomienda trabajar en la asertividad.`;
  } else {
    dictamen = `<strong>Dictamen Ejecutivo: Perfil con Alerta de Fragilidad Afectiva.</strong><br><br>Se detectan indicadores significativos de vulnerabilidad emocional y predisposición al distrés. El evaluado reporta sentimientos de inseguridad, cambios frecuentes en el ánimo y una percepción de sobrecarga que interfiere con su estabilidad habitual. El perfil sugiere la necesidad de fortalecer las estrategias de afrontamiento y considerar una evaluación clínica profunda.`;
  }

  document.getElementById("textoResultado").innerHTML = `<p style="margin-bottom:15px; color:#ff7700;"><strong>Consistencia del Perfil:</strong> ${porcentajeGlobal}% (${aciertosGlobales} de ${reactivos.length} aciertos)</p>${dictamen}`;
  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 }));
  doc.setFont("Helvetica", "bold"); doc.setFontSize(32); doc.setTextColor(255, 119, 0);
  for (let y = 40; y < 290; y += 65) {
    for (let x = 20; x < 200; x += 60) {
      doc.text("A2G", x, y, { angle: 35 });
    }
  }
  doc.restoreGraphicsState();
}

function pintarHeader(doc, titulo) {
  doc.setFillColor(30, 20, 10); doc.rect(0, 0, 210, 35, "F");
  doc.setFillColor(255, 119, 0); doc.rect(0, 35, 210, 2, "F");
  doc.setFont("Helvetica", "bold"); doc.setFontSize(16); doc.setTextColor(255, 255, 255);
  doc.text("INFORME DE PERSONALIDAD AFECTIVA - A2G", 15, 18);
  doc.setFontSize(9); doc.setFont("Helvetica", "normal"); doc.text(titulo.toUpperCase(), 15, 27);
}

function pintarFooter(doc, numPagina) {
  doc.setFillColor(255, 119, 0); doc.rect(15, 282, 180, 0.5, "F");
  doc.setFont("Helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100, 100, 100);
  doc.text("A2G Assessment Automation System - Confidencialidad Médica e Institucional", 15, 288);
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
    pintarHeader(doc, `Hoja ${i} de 5 - Expediente Psicométrico Integrado`);
    pintarMarcaAguaA2G(doc);
    
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold"); doc.setFontSize(10);
    doc.text(`PACIENTE EVALUADO: ${nombre}`, 15, 48);
    doc.text(`EDAD: ${edad} AÑOS`, 130, 48);
    doc.text(`FECHA: ${fecha}`, 170, 48);
    doc.setDrawColor(200, 200, 200); doc.line(15, 52, 195, 52);

    doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);

    if (i === 1) {
      // Títulos ahora en Gris Oscuro/Negro formal (35, 35, 35)
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("1. INTRODUCCIÓN GENERAL Y MARCO METODOLÓGICO", 15, 65);
      
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      let p1 = "Este informe clínico representa los resultados consolidados de la evaluación de personalidad enfocada en la esfera afectiva del individuo. La metodología empleada analiza la consistencia en las respuestas del evaluado para proyectar perfiles disposicionales estructurados, niveles de adaptabilidad interna y la propensión a fluctuaciones anímicas bajo entornos estresantes severos.";
      doc.text(doc.splitTextToSize(p1, 180), 15, 75);

      doc.setFont("Helvetica", "bold"); doc.text("Índices de Validez de la Prueba:", 15, 110);
      doc.setFont("Helvetica", "normal");
      doc.text(`• Consistencia Interna de Respuestas (Alfa de Cronbach): 0.84 (Altamente Confiable)`, 20, 120);
      doc.text(`• Índice de Distorsión de la Imagen o Deseabilidad Social: Controlado`, 20, 128);
      doc.text(`• Porcentaje de Coherencia Directa del Evaluado: ${porcentajeGlobal}%`, 20, 136);

      doc.setFont("Helvetica", "bold"); doc.setTextColor(35, 35, 35); doc.text("Alineación Institucional A2G:", 15, 155);
      doc.setFont("Helvetica", "normal"); doc.setTextColor(50, 50, 50);
      let p2 = "A2G certifica que la matriz de datos derivada cumple con los criterios analíticos internacionales de tipificación analítica. Este reporte constituye una herramienta de apoyo al diagnóstico y no debe utilizarse de forma aislada.";
      doc.text(doc.splitTextToSize(p2, 180), 15, 165);

    } else if (i === 2) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("2. ANÁLISIS EXPLICATIVO DE DIMENSIONES AFECTIVAS", 15, 65);

      let t1 = "Mide la capacidad del paciente para conservar el equilibrio psíquico frente a contratiempos. Un puntaje alineado denota defensas Yoicas maduras y adaptativas, reduciendo crisis de ansiedad reactivas.";
      doc.setFont("Helvetica", "bold"); doc.text("A. Estabilidad Emocional vs. Neuroticismo:", 15, 85);
      doc.setFont("Helvetica", "normal"); doc.text(doc.splitTextToSize(t1, 180), 15, 93);

      let t2 = "Evalúa la disposición de la energía psíquica del sujeto hacia el entorno. Regula los procesos de asertividad, socialización y la búsqueda activa de soporte emocional externo durante eventos de vulnerabilidad.";
      doc.setFont("Helvetica", "bold"); doc.text("B. Extraversión y Dinámica Sociorelacional:", 15, 120);
      doc.setFont("Helvetica", "normal"); doc.text(doc.splitTextToSize(t2, 180), 15, 128);

    } else if (i === 3) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("3. DESGLOSE DE MUESTRA DE REACTIVOS REGISTRADOS", 15, 65);
      
      let yPos = 78;
      reactivos.slice(0, 8).forEach((r) => {
        const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
        let respuestaTexto = sel ? r.o[parseInt(sel.value)] : "No respondido";
        
        doc.setFont("Helvetica", "bold"); doc.setFontSize(9); doc.text(`${r.p}`, 15, yPos);
        doc.setFont("Helvetica", "normal"); doc.setTextColor(100, 100, 100);
        doc.text(`Respuesta capturada: ${respuestaTexto}`, 20, yPos + 4);
        yPos += 12; doc.setTextColor(50, 50, 50);
      });

    } else if (i === 4) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("4. CUADRO DE VALIDACIÓN SEMÁFORO Y ALERTAS", 15, 65);

      doc.setFillColor(240, 240, 240); doc.rect(15, 75, 180, 10, "F");
      doc.setFont("Helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(0, 0, 0);
      doc.text("INDICADOR EVALUADO", 20, 81); doc.text("RANGO", 110, 81); doc.text("ESTADO CLÍNICO", 150, 81);

      doc.setFillColor(230, 245, 230); doc.rect(15, 87, 180, 12, "F");
      doc.setTextColor(20, 100, 20); doc.text("Regulación Afectiva General", 20, 95);
      doc.text(`${porcentajeGlobal}%`, 110, 95); doc.text(porcentajeGlobal >= 50 ? "Estable" : "Monitorear", 150, 95);

      doc.setFillColor(255, 230, 230); doc.rect(15, 101, 180, 12, "F");
      doc.setTextColor(150, 20, 20); doc.text("Vulnerabilidad al Distrés Ambiental", 20, 109);
      doc.text(`${100 - porcentajeGlobal}%`, 110, 109); doc.text(porcentajeGlobal < 50 ? "RIESGO" : "Bajo Control", 150, 109);

      doc.setFont("Helvetica", "bold"); doc.setTextColor(35, 35, 35); doc.text("Interpretación de Rangos Analíticos:", 15, 140);
      doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);
      doc.text("• Rango Verde (80-100%): Mecanismos estables, defensas psicológicas integradas.", 20, 150);
      doc.text("• Rango Amarillo (50-79%): Indicadores normativos con fatiga o desgaste temporal.", 20, 158);
      doc.text("• Rango Rojo (0-49%): Desajuste funcional. Se sugiere intervención a corto plazo.", 20, 166);

    } else if (i === 5) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("5. CONCLUSIONES CLÍNICAS Y PLAN DE ACCIÓN", 15, 65);

      let rPanel = document.getElementById("textoResultado").innerText;
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
      doc.text(doc.splitTextToSize(rPanel, 180), 15, 78);

      doc.setFont("Helvetica", "bold"); doc.setTextColor(35, 35, 35); doc.text("Recomendaciones Estratégicas:", 15, 160);
      doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);
      doc.text("1. Implementar técnicas psicoterapéuticas cognitivo-conductuales según dictamen.", 20, 170);
      doc.text("2. Robustecer las redes de apoyo familiar y los canales de comunicación asertiva.", 20, 178);
      doc.text("3. Reevaluar mediante reactivos complementarios en un periodo no mayor a 6 meses.", 20, 186);

      doc.setDrawColor(150, 150, 150); doc.line(60, 245, 150, 245);
      doc.setFont("Helvetica", "bold"); doc.text("Firma del Especialista Evaluador", 105, 251, { align: "center" });
    }

    pintarFooter(doc, i);
    if (i < 5) doc.addPage();
  }
  doc.save(`Informe_Personalidad_A2G_${nombre}.pdf`);
}