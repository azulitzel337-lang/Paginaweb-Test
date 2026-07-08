// =================================================================================
// BANCO DE REACTIVOS Y PARÁMETROS CLÍNICOS - ESCALA DE AUTOVALORACIÓN (AMPLIADO)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. ¿Se siente con la misma energía y vitalidad que de costumbre?", o: ["Siempre", "A veces", "Nunca"], c: 0 },
  { id: 2, p: "2. ¿Ha sentido ganas de llorar o mucha tristeza recientemente?", o: ["Nunca", "A veces", "Frecuentemente"], c: 0 },
  { id: 3, p: "3. ¿Conserva el mismo interés por convivir con sus amigos y familiares?", o: ["Siempre", "A veces", "Nunca"], c: 0 },
  { id: 4, p: "4. ¿Tiene dificultades para dormir bien durante toda la noche?", o: ["Nunca", "A veces", "Frecuentemente"], c: 0 },
  { id: 5, p: "5. ¿Se siente optimista respecto a lo que le depara el futuro?", o: ["Siempre", "A veces", "Nunca"], c: 0 },
  { id: 6, p: "6. ¿Siete que sus pensamientos se han vuelto más lentos o le cuesta concentrarse?", o: ["Nunca", "A veces", "Frecuentemente"], c: 0 },
  { id: 7, p: "7. ¿Le resulta sencillo tomar decisiones cotidianas en su entorno laboral o familiar?", o: ["Siempre", "A veces", "Nunca"], c: 0 },
  { id: 8, p: "8. ¿Ha experimentado intranquilidad, agitación o desesperación constante?", o: ["Nunca", "A veces", "Frecuentemente"], c: 0 },
  { id: 9, p: "9. ¿Disfruta de las mismas aficiones o actividades recreativas que antes?", o: ["Siempre", "A veces", "Nunca"], c: 0 },
  { id: 10, p: "10. ¿Le asaltan sentimientos de inutilidad, culpa excesiva o autorreproche?", o: ["Nunca", "A veces", "Frecuentemente"], c: 0 },
  { id: 11, p: "11. ¿Siente que el ritmo de su corazón se acelera sin causa física aparente?", o: ["Nunca", "A veces", "Frecuentemente"], c: 0 },
  { id: 12, p: "12. ¿Considera que su apetito se mantiene estable y saludable últimamente?", o: ["Siempre", "A veces", "Nunca"], c: 0 },
  { id: 13, p: "13. ¿Siente cansancio extremo o fatiga generalizada desde las primeras horas del día?", o: ["Nunca", "A veces", "Frecuentemente"], c: 0 },
  { id: 14, p: "14. ¿Mantiene la paciencia y el autocontrol ante situaciones frustrantes?", o: ["Siempre", "A veces", "Nunca"], c: 0 },
  { id: 15, p: "15. ¿Tiene la sensación de que su vida tiene un propósito claro en este momento?", o: ["Siempre", "A veces", "Nunca"], c: 0 }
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
    dictamen = `<strong>Dictamen Técnico: Estado Afectivo en Rango de Bienestar Óptimo.</strong><br><br>El reporte de autovaloración para <strong>${nombre}</strong> indica una percepción de plenitud y balance emocional significativa. No se registran síntomas de distimia o desánimo. Existe una clara armonía entre sus demandas del entorno y su capacidad de respuesta afectiva. Su actitud es predominantemente optimista y proactiva.`;
  } else if (porcentajeGlobal >= 50) {
    dictamen = `<strong>Dictamen Técnico: Estado Afectivo con Fluctuaciones Moderadas.</strong><br><br>Se observa que <strong>${nombre}</strong> experimenta picos de estrés o cansancio anímico que, aunque no inhabilitan su rutina, sí sugieren una necesidad de descompresión. Existen indicadores de fatiga reactiva y cierta rumiación ansiosa. Es un estado transitorio que requiere atención.`;
  } else {
    dictamen = `<strong>Dictamen Técnico: Estado Afectivo en Rango de Alerta Clínica.</strong><br><br>La autovaloración arroja resultados que indican un profundo desgaste anímico y sentimientos de desesperanza o aislamiento. Se constata la presencia de múltiples indicadores de alerta en la esfera del humor. <strong>Acción Sugerida:</strong> Se requiere atención profesional inmediata para evaluar a profundidad el riesgo afectivo.`;
  }

  document.getElementById("textoResultado").innerHTML = `<p style="margin-bottom:15px; color:#ff7700;"><strong>Nivel de Bienestar Percibido:</strong> ${porcentajeGlobal}% (${aciertosGlobales} de ${reactivos.length} respuestas óptimas)</p>${dictamen}`;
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
  doc.text("CRIBADO DE AUTOVALORACIÓN AFECTIVA - A2G", 15, 18);
  doc.setFontSize(9); doc.setFont("Helvetica", "normal"); doc.text(titulo.toUpperCase(), 15, 27);
}

function pintarFooter(doc, numPagina) {
  doc.setFillColor(255, 119, 0); doc.rect(15, 282, 180, 0.5, "F");
  doc.setFont("Helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(100, 100, 100);
  doc.text("A2G Autovaloración System - Confidencialidad Absoluta de Datos Sometidos", 15, 288);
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
    pintarHeader(doc, `Hoja ${i} de 5 - Análisis Clínico Subjetivo`);
    pintarMarcaAguaA2G(doc);
    
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold"); doc.setFontSize(10);
    doc.text(`EVALUADO: ${nombre}`, 15, 48);
    doc.text(`EDAD: ${edad} AÑOS`, 130, 48);
    doc.text(`EMISIÓN: ${fecha}`, 170, 48);
    doc.setDrawColor(200, 200, 200); doc.line(15, 52, 195, 52);

    doc.setFont("Helvetica", "normal"); doc.setTextColor(60, 60, 60);

    if (i === 1) {
      // Títulos unificados con la tipografía y color exacto del Test 5 (35, 35, 35)
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("1. MARCO CLÍNICO DE LA AUTOVALORACIÓN AFECTIVA", 15, 65);
      
      let p1 = "La autovaloración representa la dimensión consciente del estado anímico. A diferencia de las pruebas objetivas de personalidad, este cribado recolecta la autopercepción sintomática reciente del evaluado, mapeando la presencia de distorsiones cognitivas, somatizaciones directas y alteraciones en el patrón energético basal diario.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p1, 180), 15, 75);

      doc.setFont("Helvetica", "bold"); doc.text("Factores Analíticos Cubiertos:", 15, 115);
      doc.setFont("Helvetica", "normal");
      doc.text("• Esfera Somato-Fisiológica: Calidad de los ciclos de descanso, alimentación y respuesta motora.", 20, 125);
      doc.text("• Esfera Cognitiva-Expectativa: Nivel de optimismo disposicional frente al futuro personal.", 20, 133);
      doc.text(`• Tasa de Autovaloración Lograda en Sistema: ${porcentajeGlobal}%`, 20, 141);

    } else if (i === 2) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("2. INTERPRETACIÓN DINÁMICA DEL HUMOR Y ENERGÍA VITAL", 15, 65);

      let p2 = "El estado de ánimo fluctúa regularmente según los estresores y la carga alostática acumulada. Las respuestas obtenidas permiten discernir si las variaciones anímicas informadas por el paciente constituyen una respuesta adaptativa normal a la cotidianidad o si, por el contrario, apuntan a un cuadro distímico recurrente.";
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
      doc.text(doc.splitTextToSize(p2, 180), 15, 75);

    } else if (i === 3) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("3. BITÁCORA DE MUESTRA DE REACTIVOS Y SELECCIÓN", 15, 65);
      
      let yPos = 78;
      reactivos.slice(0, 8).forEach((r) => {
        const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
        let respuestaTexto = sel ? r.o[parseInt(sel.value)] : "No respondido";
        
        doc.setFont("Helvetica", "bold"); doc.setFontSize(9); doc.setTextColor(35, 35, 35);
        doc.text(`${r.p}`, 15, yPos);
        doc.setFont("Helvetica", "normal"); doc.setTextColor(100, 100, 100);
        doc.text(`Selección del Evaluado: ${respuestaTexto}`, 20, yPos + 4);
        yPos += 12;
      });

    } else if (i === 4) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("4. BAREMACIÓN DE RANGOS Y MATRIZ SEMÁFORO", 15, 65);

      doc.setFillColor(240, 240, 240); doc.rect(15, 75, 180, 10, "F");
      doc.setFont("Helvetica", "bold"); doc.setFontSize(10); doc.setTextColor(0, 0, 0);
      doc.text("DIMENSIÓN AFECTIVA", 20, 81); doc.text("SCORE", 110, 81); doc.text("DIAGNÓSTICO", 150, 81);

      doc.setFillColor(230, 245, 230); doc.rect(15, 87, 180, 12, "F");
      doc.setTextColor(20, 100, 20); doc.text("Homeostasis Emocional", 20, 95);
      doc.text(`${porcentajeGlobal}%`, 110, 95); doc.text(porcentajeGlobal >= 50 ? "Óptimo/Moderado" : "Bajo", 150, 95);

      doc.setFillColor(255, 230, 230); doc.rect(15, 101, 180, 12, "F");
      doc.setTextColor(150, 20, 20); doc.text("Desgaste Anímico Reactivo", 20, 109);
      doc.text(`${100 - porcentajeGlobal}%`, 110, 109); doc.text(porcentajeGlobal < 50 ? "RIESGO ELEVADO" : "Controlado", 150, 109);

    } else if (i === 5) {
      doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(35, 35, 35);
      doc.text("5. DICTAMEN FINAL Y DERIVACIÓN TERAPÉUTICA", 15, 65);

      let rPanel = document.getElementById("textoResultado").innerText;
      doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(40, 40, 40);
      doc.text(doc.splitTextToSize(rPanel, 180), 15, 78);

      doc.setDrawColor(150, 150, 150); doc.line(60, 245, 150, 245);
      doc.setFont("Helvetica", "bold"); doc.text("Firma de Certificación A2G", 105, 251, { align: "center" });
    }

    pintarFooter(doc, i);
    if (i < 5) doc.addPage();
  }
  doc.save(`Informe_Afectivo_A2G_${nombre}.pdf`);
}