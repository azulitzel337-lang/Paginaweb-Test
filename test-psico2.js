// =================================================================================
// BANCO DE REACTIVOS CLÍNICOS: Test de Aptitudes Diferenciales (DAT-5)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. Complete la siguiente analogía verbal: ... es a agua como comer es a ...", o: ["Beber - Alimento", "Líquido - Hambre", "Vaso - Plato", "Sed - Almorzar"], c: 0 },
  { id: 2, p: "2. Seleccione el par de palabras que complete mejor la relación conceptual: ... es a noche como desayuno es a ...", o: ["Luna - Café", "Cena - Mañana", "Oscuridad - Alimento", "Dormir - Despertar"], c: 1 },
  { id: 3, p: "3. ¿Qué figura geométrica tridimensional se forma al doblar perfectamente un plano compuesto por 6 cuadrados idénticos dispuestos en forma de cruz?", o: ["Pirámide", "Prisma rectangular", "Cubo perfecto", "Cilindro"], c: 2 },
  { id: 4, p: "4. Si dos engranajes están perfectamente interconectados por sus dientes, y el engranaje 'A' gira en sentido de las manecillas del reloj, ¿hacia qué dirección gira el engranaje 'B'?", o: ["En el mismo sentido", "En sentido inverso / antihorario", "No se mueve", "Depende del número de dientes"], c: 1 },
  { id: 5, p: "5. Complete la serie numérica lógica de progresión geométrica exponencial: 2, 6, 18, 54, ...", o: ["108", "150", "162", "216"], c: 2 },
  { id: 6, p: "6. Identifique la opción que continúa la secuencia abstracta matricial: Círculo, Cuadrado, Triángulo, Círculo, Cuadrado, ...", o: ["Rombo", "Triángulo", "Pentágono", "Círculo"], c: 1 },
  { id: 7, p: "7. Si una palanca posee su punto de apoyo exactamente en el centro y se coloca un peso de 10 kg en el extremo izquierdo, ¿dónde se debe colocar un peso de 5 kg para equilibrar el sistema?", o: ["A la mitad de la distancia del lado derecho", "Al doble de la distancia en el lado derecho", "En el punto de apoyo", "No es posible equilibrarlo"], c: 1 },
  { id: 8, p: "8. Complete la analogía espacial: Un cuadrado es a un cubo lo que un círculo es a una...", o: ["Línea", "Esfera", "Circunferencia", "Pirámide"], c: 1 },
  { id: 9, p: "9. Si ordenamos las siguientes letras desordenadas 'R_T_E_I_A_A_N_G_L', ¿qué concepto se forma?", o: ["Un animal marítimo", "Una herramienta de taller", "Una figura geométrica", "Una ciudad europea"], c: 2 },
  { id: 10, p: "10. Encuentre el número faltante en la matriz deductiva horizontal: [4 -> 16] , [5 -> 25] , [9 -> ...]", o: ["36", "45", "81", "90"], c: 2 },
  { id: 11, p: "11. Si una cuerda de polea fija se jala hacia abajo con una fuerza constante de 20 Newtons, la carga amarrada en el extremo opuesto se desplazará hacia:", o: ["Abajo", "Arriba", "Permanecerá estática", "Hacia los lados"], c: 1 },
  { id: 12, p: "12. ¿Cuál palabra no guarda relación con la taxonomía de las demás?", o: ["Automóvil", "Motocicleta", "Avión", "Bicicleta"], c: 2 },
  { id: 13, p: "13. Resuelva la equivalencia abstracta: Si un triángulo equivale a 3 y un cuadrado equivale a 4, ¿cuánto equivale la suma de dos pentágonos?", o: ["7", "10", "12", "8"], c: 1 },
  { id: 14, p: "14. Un plano inclinado facilita el ascenso de un objeto pesado porque:", o: ["Reduce la masa neta del objeto", "Reduce la fuerza requerida a cambio de aumentar la distancia", "Elimina por completo la fricción", "Invierte la gravedad terrestre"], c: 1 },
  { id: 15, p: "15. Complete la analogía conceptual abstracta: El termómetro es a la temperatura lo que el barómetro es a la...", o: ["Humedad", "Presión atmosférica", "Velocidad del viento", "Altitud"], c: 1 }
];

let aciertosGlobales = 0;
let porcentajeGlobal = 0;

// Inicialización de tarjetas dinámicas al cargar la página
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

// Calificación e inyección del dictamen psicométrico extenso directo en la pantalla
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
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Aptitud Ejecutiva y Cognitiva Sobresaliente (Rango Superior).</strong><br><br>
    El evaluado demuestra una capacidad superior para el procesamiento neurocognitivo avanzado y aptitudes diferenciales analíticas. Presenta una alta eficiencia en la resolución de problemas de razonamiento mecánico, relaciones espaciales complejas y analogías verbales abstractas. Desde la perspectiva clínica y psicopedagógica, este perfil posee un fuerte potencial de aprendizaje, excelente adaptabilidad conceptual y un pensamiento lógico altamente estructurado, ideal para entornos de alta exigencia académica o ejecutiva. Se sugiere potenciar mediante retos intelectuales de alta complejidad estructural.`;
  } else if (porcentajeGlobal >= 50) {
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Aptitud Cognitiva Estable / Rango Normativo (Media Poblacional).</strong><br><br>
    El perfil psicométrico del evaluado se posiciona de forma equilibrada dentro de la media poblacional estándar. Manifiesta habilidades funcionales estables para realizar inferencias deductivas, comprender analogías conceptuales y resolver problemas mecánicos/espaciales bajo parámetros de tiempo regulares. No se observan indicadores de fatiga cognitiva precoz ni asimetrías críticas en los índices de razonamiento evaluados. Se recomienda estimulación constante mediante ejercicios de abstracción y lógica formal para consolidar y expandir sus competencias actuales.`;
  } else {
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Rendimiento Cognitivo Diferencial Inferior a la Norma General.</strong><br><br>
    Los resultados cuantitativos sugieren áreas críticas de oportunidad en los canales de ejecución analítica, descomposición conceptual y rotación mental espacial. El rendimiento general se sitúa por debajo del baremo estandarizado esperado, lo cual podría estar directamente asociado a bloqueos por ansiedad evaluativa, dispersión de la atención selectiva o fatiga mental. Se sugiere una revisión focalizada de los procesos de memoria de trabajo, así como un acompañamiento psicopedagógico dirigido para mitigar errores por omisión o impulsividad.`;
  }

  const panelTexto = document.getElementById("textoResultado");
  panelTexto.innerHTML = `
    <p style="margin: 0 0 15px 0; font-size: 1.1rem; color: #2ecc71;">
      <strong>Métricas Clínicas:</strong> ${aciertos} de ${reactivos.length} aciertos netos corregidos (${porcentajeGlobal}% de eficiencia cognitiva).
    </p>
    <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; border: 1px solid rgba(46, 204, 113, 0.2); color: #e2e8f0; font-size: 0.95rem; line-height: 1.6;">
      ${dictamenClinicoOcular}
    </div>
  `;

  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

// Ajuste de la marca de agua al 12% con el color azul corporativo
function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 }));
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(0, 153, 255);

  for (let y = 25; y < 290; y += 50) {
    for (let x = 20; x < 200; x += 55) {
      doc.text("A2G", x, y, { angle: 25 });
    }
  }
  doc.restoreGraphicsState();
}

// Configuración del Header en base a la línea azul
function pintarHeaderLlamativo(doc, tituloHoja) {
  doc.setFillColor(1, 35, 46);
  doc.rect(0, 0, 210, 38, "F");
  doc.setFillColor(0, 153, 255);
  doc.rect(0, 35, 210, 3, "F");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text("SISTEMA DE EVALUACIÓN PSICOMÉTRICA AI - A2G", 15, 16);

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(0, 191, 255);
  doc.text(tituloHoja.toUpperCase(), 15, 26);
}

// Generación del Reporte Técnico de 5 Hojas en formato Azul para el DAT-5
function exportarReporteCompleto() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  const nombre = document.getElementById("nombre").value.toUpperCase();
  const edad = document.getElementById("edad").value;
  const fechaActual = new Date().toLocaleDateString();

  // HOJA 1: MARCO METODOLÓGICO Y TEÓRICO DEL DAT-5
  pintarHeaderLlamativo(doc, "Hoja 1 - Manual Técnico DAT-5");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(14); doc.setTextColor(1, 35, 46);
  doc.text("1. Estructura Teórica de las Aptitudes Diferenciales", 15, 55);
  doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
  let txtManual = "El test DAT-5 es un instrumento psicométrico de alta confiabilidad diseñado para medir la capacidad de un individuo para aprender o actuar eficazmente en áreas específicas. Explora aptitudes claves como el razonamiento verbal, abstracto, mecánico y de relaciones espaciales.";
  doc.text(txtManual, 15, 65, { maxWidth: 180, align: "justify" });

  doc.setFillColor(240, 248, 255); doc.setDrawColor(0, 153, 255); doc.rect(15, 110, 180, 35, "FD");
  doc.setFont("Helvetica", "bold"); doc.setTextColor(0, 102, 204); doc.text("REGLAMENTO DE CONFIDENCIALIDAD E INTELECTUALIDAD A2G", 20, 120);
  doc.setFont("Helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(80, 80, 80);
  doc.text("Este informe es estrictamente confidencial. Los resultados automatizados sirven como soporte interpretativo clínico y deben ser validados por un profesional acreditado.", 20, 128, { maxWidth: 170 });

  // HOJA 2: PROTOCOLO COMPLETO DE REACTIVOS
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 2 - Protocolo de Ítems Aplicados (DAT-5)");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(1, 35, 46);
  doc.text("2. Cuestionario de Aptitudes Diferenciales (Ítems 1 al 15)", 15, 52);
  let yPos = 65; doc.setFontSize(9.5);
  reactivos.forEach((r) => {
    if(yPos > 245) {
      doc.addPage();
      pintarHeaderLlamativo(doc, "Hoja 2 - Protocolo de Reactivos (Continuación)");
      pintarMarcaAguaA2G(doc);
      yPos = 65;
    }
    let preguntaLimpia = r.p.replace(/ñ/g, "n").replace(/ó/g, "o").replace(/í/g, "i").replace(/á/g, "a").replace(/ú/g, "u").replace(/é/g, "e");
    doc.setTextColor(40, 40, 40); doc.setFont("Helvetica", "bold");
    doc.text(preguntaLimpia, 15, yPos, { maxWidth: 180 });
    let lines = doc.splitTextToSize(preguntaLimpia, 180).length;
    let offset = lines * 5.5;
    doc.setFont("Helvetica", "normal"); doc.setTextColor(110, 110, 110); doc.setFontSize(8.5);
    doc.text(`Opciones: [A] ${r.o[0]}  |  [B] ${r.o[1]}  |  [C] ${r.o[2]}  |  [D] ${r.o[3]}`, 15, yPos + offset, { maxWidth: 180 });
    yPos += offset + 11;
  });

  // HOJA 3: HISTORIAL DE SELECCIONES ENTRADA RAW
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 3 - Expediente de Respuestas de Entrada");
  pintarMarcaAguaA2G(doc);
  doc.setFillColor(245, 247, 250); doc.rect(15, 50, 180, 32, "FD");
  doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(1, 35, 46);
  doc.text(`EVALUADO:  ${nombre}`, 20, 60); doc.text(`EDAD REGISTRADA:  ${edad} AÑOS`, 20, 68); doc.text(`FECHA DE EMISIÓN:  ${fechaActual}`, 20, 76);
  doc.text("3. Historial de Selecciones Capturadas (DAT-5)", 15, 96);
  yPos = 106; doc.setFont("Helvetica", "normal"); doc.setFontSize(9);
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const respTxt = sel ? r.o[parseInt(sel.value)] : "No contestada";
    doc.setTextColor(50, 50, 50); doc.text(`Item Num. ${r.id}: `, 15, yPos);
    doc.setTextColor(0, 102, 204); doc.text(`Selección -> "${respTxt}"`, 42, yPos, { maxWidth: 150 });
    yPos += 11;
  });

  // HOJA 4: MATRIZ DE CALIFICACIÓN CONTRA PLANTILLA
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 4 - Matriz de Corrección y Calificación");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(1, 35, 46);
  doc.text("4. Validation Contra Plantilla Oficial DAT-5", 15, 52);
  yPos = 66; doc.setFontSize(9);
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const valUser = sel ? parseInt(sel.value) : -1;
    const correcto = valUser === r.c;
    if(correcto) {
      doc.setFillColor(230, 249, 237); doc.setDrawColor(46, 204, 113); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(30, 130, 70); doc.text(`Item ${r.id}: VALIDO (Acierto)`, 20, yPos + 2);
    } else {
      doc.setFillColor(254, 237, 235); doc.setDrawColor(231, 76, 60); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(180, 40, 30); doc.text(`Item ${r.id}: INCORRECTO (Fallo)`, 20, yPos + 2);
    }
    doc.setTextColor(80, 80, 80); doc.setFont("Helvetica", "normal");
    doc.text(`Clave Oficial Esperada: [ ${r.o[r.c]} ]`, 85, yPos + 2, { maxWidth: 100 });
    yPos += 13;
  });

  // HOJA 5: ANALÍTICA GRÁFICA VECTORIAL Y CONCLUSIÓN CLÍNICA
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 5 - Gráfica de Rendimiento y Diagnóstico");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(1, 35, 46);
  doc.text("5. Diagnóstico Clínico Final DAT-5", 15, 52);
  
  // Renderizado dinámico de la Barra Gráfica Segmentada en Azul
  doc.setFillColor(235, 240, 245); doc.rect(15, 62, 180, 16, "FD");
  const totalBloques = 35; const anchoBarraTotal = 180; const anchoSegmento = anchoBarraTotal / totalBloques;
  const bloquesAInterpretar = Math.round(totalBloques * (aciertosGlobales / reactivos.length));
  for (let i = 0; i < bloquesAInterpretar; i++) {
    let ratio = i / totalBloques;
    let r = Math.round(0 * (1 - ratio) + 10 * ratio);
    let g = Math.round(153 * (1 - ratio) + 50 * ratio);
    let b = Math.round(255 * (1 - ratio) + 120 * ratio);
    doc.setFillColor(r, g, b); doc.rect(15 + (i * anchoSegmento), 62, anchoSegmento + 0.2, 16, "F");
  }

  yPos = 94; doc.setTextColor(40, 40, 40); doc.setFontSize(10);
  doc.text(`Puntuación Natural Obtenida: ${aciertosGlobales} / ${reactivos.length} Aciertos Netos.`, 15, yPos);
  doc.text(`Porcentaje de Eficiencia en Aptitudes: ${porcentajeGlobal}%`, 15, yPos + 7);

  yPos += 18; doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.text("DIAGNÓSTICO PSICOMÉTRICO EXTENSO:", 15, yPos);
  yPos += 8; doc.setFont("Helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(70, 70, 70);

  let pExp = ""; let pSug = "";
  if (porcentajeGlobal >= 80) {
    pExp = "DICTAMEN TÉCNICO: Aptitud cognitiva y ejecutiva sobresaliente. Presenta un nivel superior para la decodificación lógica de premisas complejas, agilidad espacial y razonamiento mecánico avanzado.";
    pSug = "RECOMENDACIONES PROFESIONALES:\n1. Insertar en proyectos de alta complejidad técnica o de ingeniería.\n2. Estimular aptitudes ejecutivas mediante resolución de casos de lógica pura.";
  } else if (porcentajeGlobal >= 50) {
    pExp = "DICTAMEN TÉCNICO: Aptitud cognitiva estable en el rango normativo estándar. Muestra destrezas funcionales óptimas para resolver dilemas analíticos y mecánicos del día a día sin signos de fatiga.";
    pSug = "RECOMENDACIONES PROFESIONALES:\n1. Continuar entrenamiento y estimulación conceptual con dinámicas lógicas.\n2. Realizar seguimientos psicopedagógicos de rutina.";
  } else {
    pExp = "DICTAMEN TÉCNICO: Desempeño cognitivo diferencial por debajo de la norma esperada. Se aprecian dificultades puntuales en el razonamiento lógico inductivo y la percepción espacial tridimensional.";
    pSug = "RECOMENDACIONES PROFESIONALES:\n1. Brindar acompañamiento psicopedagógico dirigido para mitigar bloqueos por ansiedad.\n2. Ejercitar memoria de trabajo y orientación espacial diariamente.";
  }
  doc.text(pExp, 15, yPos, { maxWidth: 180, align: "justify" });
  yPos += 24; doc.setFont("Helvetica", "bold"); doc.text("SUGERENCIAS DE INTERVENCIÓN CLÍNICA:", 15, yPos);
  doc.setFont("Helvetica", "normal"); doc.text(pSug, 15, yPos + 6, { maxWidth: 180, lineHeight: 5.5 });

  doc.line(65, 254, 145, 254); doc.setFontSize(8.5); doc.text("Firma del Evaluador Especialista A2G", 105, 260, { align: "center" });
  doc.save(`Informe_DAT5_${nombre.replace(/\s+/g, '_')}.pdf`);
}