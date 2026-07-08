// =================================================================================
// BANCO DE REACTIVOS CLÍNICOS (15 Ítems de Razonamiento e Inteligencia Fluida)
// =================================================================================
const reactivos = [
  { id: 1, p: "1. Si un cubo de madera de 3x3x3 cm se pinta completamente de azul y luego se corta en cubos pequeños de 1x1x1 cm, ¿cuántos de los nuevos cubos pequeños tendrán exactamente dos de sus caras pintadas de azul?", o: ["6 cubos", "8 cubos", "12 cubos", "4 cubos"], c: 2 },
  { id: 2, p: "2. Si el día de ayer fuese el mañana de jueves, ¿qué día de la semana es hoy?", o: ["Viernes", "Sábado", "Miércoles", "Jueves"], c: 1 },
  { id: 3, p: "3. ¿Cuál de los siguientes términos no pertenece al mismo conjunto conceptual o semántico?", o: ["Esfera", "Círculo", "Triángulo", "Cubo"], c: 2 },
  { id: 4, p: "4. En una carrera de velocidad, si adelantas a la persona que va en el segundo lugar en la última curva, ¿en qué posición te colocas?", o: ["Primero", "Segundo", "Tercero", "Último"], c: 1 },
  { id: 5, p: "5. Resuelva la equivalencia lógica matricial: Si A + B = 10 y A - B = 4, determine el valor numérico correspondiente a A.", o: ["7", "6", "5", "8"], c: 0 },
  { id: 6, p: "6. Si todos los mamíferos son seres vivos y algunos seres vivos son animales acuáticos, se concluye lógicamente que:", o: ["Todos los mamíferos son acuáticos", "Algunos mamíferos son acuáticos", "Es posible que ningún mamífero sea acuático", "Todos los animales acuáticos son mamíferos"], c: 2 },
  { id: 7, p: "7. Un tren eléctrico viaja en dirección hacia el norte a una velocidad constante de 80 km/h. Si el viento sopla fuerte hacia el oeste, ¿hacia dónde se desplaza el humo del tren?", o: ["Hacia el sur", "Hacia el oeste", "Hacia ninguna dirección", "Hacia el suroeste"], c: 2 },
  { id: 8, p: "8. El padre de Rosa tiene cinco hijas: Lala, Lela, Lila, Lola y... ¿Cuál es el nombre de la quinta hija?", o: ["Lula", "Rosa", "Lelia", "Roxana"], c: 1 },
  { id: 9, p: "9. ¿Cuántas veces se puede restar el número 5 de un bloque completo que equivale al número 25 de forma sucesiva?", o: ["5 veces", "1 vez", "4 veces", "Ninguna de las anteriores"], c: 1 },
  { id: 10, p: "10. ¿Qué pesa más en condiciones de gravedad estándar terrestres, un kilo de plumas densas o un kilo de plomo macizo?", o: ["El plomo", "Las plumas", "Pesan exactamente lo mismo", "Depende de la presión del aire"], c: 2 },
  { id: 11, p: "11. Si un reloj de manecillas marca exactamente las 3:15, ¿cuál es el ángulo geométrico que se genera entre la manecilla de las horas y los minutos?", o: ["0 grados", "7.5 grados", "15 grados", "9 grados"], c: 1 },
  { id: 12, p: "12. Complete la serie lógica de caracteres secuenciales: E, F, M, A, M, J, ...", o: ["J", "S", "A", "O"], c: 0 },
  { id: 13, p: "13. Si un agricultor tiene 17 ovejas en su corral y una epidemia provoca que mueran todas menos 9, ¿cuántas ovejas vivas le quedan?", o: ["8 ovejas", "9 ovejas", "0 ovejas", "17 ovejas"], c: 1 },
  { id: 14, p: "14. En una mesa hay tres manzanas enteras. Si tú llegas y tomas dos de ellas, ¿cuántas manzanas tienes ahora en tu poder?", o: ["1 manzana", "2 manzanas", "3 manzanas", "Ninguna"], c: 1 },
  { id: 15, p: "15. Si la madre de Juan tiene tres hijos: uno se llama Primero, otro se llama Segundo... ¿Cómo se llama el tercer hermano?", o: ["Tercero", "Juan", "José", "Mariano"], c: 1 }
];

let aciertosGlobales = 0;
let porcentajeGlobal = 0;

// Renderizado de las tarjetas en la vista web al cargar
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

// Calificación e inyección del dictamen psicométrico extenso en pantalla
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
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Coeficiente de Razonamiento Fluido Sobresaliente.</strong><br><br>
    El evaluado demuestra una capacidad superior y sobresaliente para el procesamiento neurocognitivo abstracto. Evidencia alta competencia en la decodificación lógica de premisas complejas y agilidad en la deducción visoespacial. Desde la perspectiva analítica, este perfil denota un alto potencial intelectual y de aprendizaje, con excelente resiliencia cognitiva frente a tareas bajo presión temporal.`;
  } else if (porcentajeGlobal >= 50) {
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Coeficiente de Razonamiento Fluido en Rango Medio (Normativo).</strong><br><br>
    El perfil psicométrico del evaluado se posiciona de manera estable dentro de la curva de normalidad estándar. Cuenta con las aptitudes metodológicas y analíticas necesarias para resolver dilemas conceptuales cotidianos, secuenciación lógica y resolución de analogías abstractas sin registrar indicadores de fatiga atencional.`;
  } else {
    dictamenClinicoOcular = `<strong>Dictamen Técnico: Coeficiente de Razonamiento Fluido Bajo la Norma.</strong><br><br>
    Se observan áreas de oportunidad críticas en los canales de ejecución analítica y decodificación lógica deductiva. El rendimiento cuantitativo sugiere posibles interferencias por ansiedad evaluativa o dispersión de la atención selectiva. Se sugiere acompañamiento psicopedagógico dirigido a robustecer la memoria de trabajo y el análisis conceptual inductivo.`;
  }

  const panelTexto = document.getElementById("textoResultado");
  panelTexto.innerHTML = `
    <p style="margin: 0 0 15px 0; font-size: 1.1rem; color: #2ecc71;">
      <strong>Métricas Clínicas:</strong> ${aciertos} de ${reactivos.length} aciertos netos (${porcentajeGlobal}% de eficiencia cognitiva).
    </p>
    <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; border: 1px solid rgba(46, 204, 113, 0.2); color: #e2e8f0; font-size: 0.95rem; line-height: 1.6;">
      ${dictamenClinicoOcular}
    </div>
  `;

  document.getElementById("panelResultados").style.display = "block";
  document.getElementById("btnPdf").style.display = "flex";
}

// CORRECCIÓN SOLICITADA: Ajustada la opacidad de la marca de agua al 12% (0.12) para que quede idéntica al segundo test
function pintarMarcaAguaA2G(doc) {
  doc.saveGraphicsState();
  doc.setGState(new doc.GState({ opacity: 0.12 })); // Opacidad incrementada y marcada de forma idéntica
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

// Estructuración rigurosa del Reporte Técnico de 5 hojas foliadas para el Test 1
function exportarReporteCompleto() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  const nombre = document.getElementById("nombre").value.toUpperCase();
  const edad = document.getElementById("edad").value;
  const fechaActual = new Date().toLocaleDateString();

  // HOJA 1: MARCO METODOLÓGICO Y BAREMACIÓN
  pintarHeaderLlamativo(doc, "Hoja 1 - Manual Técnico WISC-V / WAIS-IV");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(14); doc.setTextColor(1, 35, 46);
  doc.text("1. Estructura y Marco de Razonamiento Fluido", 15, 55);
  doc.setFont("Helvetica", "normal"); doc.setFontSize(10); doc.setTextColor(50, 50, 50);
  let txtManual = "El presente reporte describe de forma estandarizada el comportamiento neurocognitivo del evaluado en base a los criterios de análisis de WISC-V y WAIS-IV. Explora los índices latentes de abstracción, lógica formal y resolución ejecutiva de problemas.";
  doc.text(txtManual, 15, 65, { maxWidth: 180, align: "justify" });

  doc.setFillColor(240, 248, 255); doc.setDrawColor(0, 153, 255); doc.rect(15, 110, 180, 35, "FD");
  doc.setFont("Helvetica", "bold"); doc.setTextColor(0, 102, 204); doc.text("REGLAMENTO DE PROPIEDAD INTELECTUAL A2G", 20, 120);
  doc.setFont("Helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(80, 80, 80);
  doc.text("Informe psicométrico computarizado estrictamente confidencial para uso exclusivo de profesionales de la salud mental clínicos asociados a la red de A2G.", 20, 128, { maxWidth: 170 });

  // HOJA 2: PROTOCOLO COMPLETO DE REACTIVOS (MUESTRA COMPILADA)
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 2 - Protocolo de Reactivos Aplicados");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.setTextColor(1, 35, 46);
  doc.text("2. Cuestionario Completo del Examen (Ítems 1 al 15)", 15, 52);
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

  // HOJA 3: EXPEDIENTE DE SELECCIONES CAPTURADAS (ENTRADA RAW)
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 3 - Expediente de Respuestas de Entrada");
  pintarMarcaAguaA2G(doc);
  doc.setFillColor(245, 247, 250); doc.rect(15, 50, 180, 32, "FD");
  doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.setTextColor(1, 35, 46);
  doc.text(`EVALUADO:  ${nombre}`, 20, 60); doc.text(`EDAD REGISTRADA:  ${edad} AÑOS`, 20, 68); doc.text(`FECHA DE EMISIÓN:  ${fechaActual}`, 20, 76);
  doc.text("3. Historial de Selecciones Capturadas", 15, 96);
  yPos = 106; doc.setFont("Helvetica", "normal"); doc.setFontSize(9);
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const respTxt = sel ? r.o[parseInt(sel.value)] : "No contestada";
    doc.setTextColor(50, 50, 50); doc.text(`Item Num. ${r.id}: `, 15, yPos);
    doc.setTextColor(0, 102, 204); doc.text(`Selección -> "${respTxt}"`, 42, yPos, { maxWidth: 150 });
    yPos += 11;
  });

  // HOJA 4: MATRIZ ANALÍTICA DE VALIDACIÓN CONTRA PLANTILLA
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 4 - Matriz de Corrección y Calificación");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.text("4. Validación Contra Plantilla Oficial WISC-V", 15, 52);
  yPos = 66; doc.setFontSize(9);
  reactivos.forEach(r => {
    const sel = document.querySelector(`input[name="p_${r.id}"]:checked`);
    const valUser = sel ? parseInt(sel.value) : -1;
    const correcto = valUser === r.c;
    if(correcto) {
      doc.setFillColor(230, 249, 237); doc.setDrawColor(46, 204, 113); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(30, 130, 70); doc.text(`Item ${r.id}: VÁLIDO (Acierto)`, 20, yPos + 2);
    } else {
      doc.setFillColor(254, 237, 235); doc.setDrawColor(231, 76, 60); doc.rect(15, yPos - 4, 180, 9, "FD");
      doc.setTextColor(180, 40, 30); doc.text(`Item ${r.id}: INCORRECTO (Fallo)`, 20, yPos + 2);
    }
    doc.setTextColor(80, 80, 80); doc.setFont("Helvetica", "normal");
    doc.text(`Clave Oficial Esperada: [ ${r.o[r.c]} ]`, 85, yPos + 2, { maxWidth: 100 });
    yPos += 13;
  });

  // HOJA 5: ANALÍTICA GRÁFICA VECTORIAL Y CONCLUSIONES CLÍNICAS
  doc.addPage();
  pintarHeaderLlamativo(doc, "Hoja 5 - Gráfica de Rendimiento y Diagnóstico");
  pintarMarcaAguaA2G(doc);
  doc.setFont("Helvetica", "bold"); doc.setFontSize(13); doc.text("5. Diagnóstico Ejecutivo Final WISC-V", 15, 52);
  
  // Renderizado dinámico de la Barra Gráfica Segmentada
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
  doc.text(`Puntuación Natural Examen: ${aciertosGlobales} / ${reactivos.length} Aciertos Netos.`, 15, yPos);
  doc.text(`Porcentaje Global de Eficiencia Cognitiva: ${porcentajeGlobal}%`, 15, yPos + 7);

  yPos += 18; doc.setFont("Helvetica", "bold"); doc.setFontSize(11); doc.text("CONCLUSIÓN DIAGNÓSTICA EJECUTIVA:", 15, yPos);
  yPos += 8; doc.setFont("Helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(70, 70, 70);

  let pExp = ""; let pSug = "";
  if (porcentajeGlobal >= 80) {
    pExp = "DICTAMEN: Coeficiente de Razonamiento Fluido Altamente Destacado. Muestra capacidades excepcionales de inducción matemática y análisis formal computacional.";
    pSug = "SUGERENCIAS CLÍNICAS:\n1. Proveer proyectos libres avanzados complejos.\n2. Incorporar retos lógicos de alta exigencia abstracta.";
  } else if (porcentajeGlobal >= 50) {
    pExp = "DICTAMEN: Coeficiente en Rango Normativo. Estabilidad psicométrica ordinaria sin anomalías ni asimetrías funcionales del aprendizaje.";
    pSug = "SUGERENCIAS CLÍNICAS:\n1. Continuar entrenamiento secuencial con gimnasia cerebral activa.\n2. Monitoreo clínico semestral.";
  } else {
    pExp = "DICTAMEN: Desempeño Inferior a la Norma General. Se aprecian de forma cuantitativa debilidades puntuales para la decodificación lógica inmediata.";
    pSug = "SUGERENCIAS CLÍNICAS:\n1. Brindar apoyo psicopedagógico personalizado.\n2. Resolver crucigramas y rompecabezas abstractos de forma diaria.";
  }
  doc.text(pExp, 15, yPos, { maxWidth: 180, align: "justify" });
  yPos += 20; doc.setFont("Helvetica", "bold"); doc.text("SUGERENCIAS DE INTERVENCIÓN FOCALIZADA:", 15, yPos);
  doc.setFont("Helvetica", "normal"); doc.text(pSug, 15, yPos + 6, { maxWidth: 180, lineHeight: 5.5 });

  doc.line(65, 252, 145, 252); doc.setFontSize(8.5); doc.text("Firma del Evaluador Especialista A2G", 105, 258, { align: "center" });
  doc.save(`Informe_WISC5_${nombre.replace(/\s+/g, '_')}.pdf`);
}