/**
 * A2G MASTER PDF ENGINE - PEDAGOGÍA (6 ÁREAS)
 * Desarrollado para corregir errores de renderizado y cortes de página en html2pdf.js
 */
 
function procesarYDescargarPDF(moduloNumero) {
    console.log(`Iniciando motor de renderizado A2G para Módulo Pedagógico: ${moduloNumero}`);
 
    // --- CONFIGURACIÓN DE COLORES Y TÍTULOS SEGÚN CADA UNA DE LAS 6 TARJETAS ---
    let colorPrimario = '#dc2626'; // Rojo por defecto
    let colorSecundario = '#991b1b'; // Vino por defecto
    let tituloModulo = '';
    let camposHTML = '';
 
    // Variables comunes recopiladas de los formularios dinámicos
    const proyecto = document.getElementById('proyecto-name')?.value || document.getElementById('proyecto-alternativo')?.value || 'Proyecto Académico Institucional';
    const consultor = document.getElementById('consultor-name')?.value || 'Consultor Especialista A2G';
    const fechaHoy = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    
    // Configuración de descarga
    const formatoPagina = document.getElementById('formato-pagina')?.value || 'a4';
    const modoLlenado = document.getElementById('modo-llenado')?.value || 'lleno';
    const esVacio = (modoLlenado === 'vacio');
 
    // Adaptamos el diseño estético de forma dinámica para las 6 áreas
    switch(moduloNumero) {
        case 1:
            // MÓDULO 1: INVENTARIO DE ESTILOS DE APRENDIZAJE (VAK)
            colorPrimario = '#2980b9';
            colorSecundario = '#1b4f72';
            tituloModulo = document.getElementById('pdf-modulo-titulo')?.value || 'Inventario de Estilos de Aprendizaje (Modelo VAK)';
 
            const pctV = document.getElementById('pct-v')?.innerText || '0%';
            const pctA = document.getElementById('pct-a')?.innerText || '0%';
            const pctK = document.getElementById('pct-k')?.innerText || '0%';
            const interpretacionVAK = document.getElementById('interpretation-text')?.innerText || 'El diagnóstico aún no ha sido calculado. Presione "Calcular Diagnóstico" antes de exportar el PDF.';
 
            camposHTML = `
                <tr><td colspan="2" style="padding:10px; background:${colorPrimario}; color:#ffffff; font-weight:bold; text-transform:uppercase; font-size:11px;">Resultados del Inventario VAK</td></tr>
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Visual (V):</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb; color:#2980b9; font-weight:bold;">${esVacio ? '___________________' : pctV}</td></tr>
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Auditivo (A):</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb; color:#9b59b6; font-weight:bold;">${esVacio ? '___________________' : pctA}</td></tr>
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Kinestésico (K):</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb; color:#e67e22; font-weight:bold;">${esVacio ? '___________________' : pctK}</td></tr>
                <tr><td colspan="2" style="padding:10px; background:${colorPrimario}; color:#ffffff; font-weight:bold; text-transform:uppercase; font-size:11px;">Interpretación del Diagnóstico</td></tr>
                <tr><td colspan="2" style="padding:12px; border:1px solid #e5e7eb; font-size:12px; background:#ffffff;">${esVacio ? '<br><br>' : interpretacionVAK}</td></tr>
            `;
            break;
        case 2:
            colorPrimario = '#0284c7'; // Azul Estructura Institucional
            colorSecundario = '#075985';
            tituloModulo = 'Diseñador de Currículum Institucional (Macro-Planeación)';
            camposHTML = `
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Filosofía Institucional (Misión/Visión):</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb;">${esVacio ? '___________________' : (document.getElementById('filosofia-content')?.value || 'No especificado')}</td></tr>
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Justificación Social de Carreras:</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb;">${esVacio ? '___________________' : (document.getElementById('justificacion-content')?.value || 'No especificado')}</td></tr>
            `;
            break;
        case 6:
            // ROJO INTENSO PERFECTO PARA TU CONFIGURACIÓN
            colorPrimario = '#dc2626'; 
            colorSecundario = '#991b1b';
            tituloModulo = 'Modelos y Plantillas de Diseño Curricular Alternativo';
            
            // Recolección de tus variables expandidas del archivo 6
            const esquemas = document.getElementById('esquemas-content')?.value || 'Sin layouts registrados.';
            const presentacion = document.getElementById('presentacion-content')?.value || 'Sin detalles de alineación.';
            const perfil = document.getElementById('perfil-ingreso')?.value || 'General';
            const duracion = document.getElementById('duracion-programa')?.value || 'Por definir';
            const fundamentacion = document.getElementById('fundamentacion-pedagogica')?.value || 'No registrada';
            const desglose = document.getElementById('desglose-modulos')?.value || 'No registrado';
            const autoridad = document.getElementById('autoridad-firma')?.value || 'Dirección de Acreditación';
            const clave = document.getElementById('clave-registro')?.value || 'A2G-MOD6-2026';
 
            camposHTML = `
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Perfil de Ingreso Sugerido:</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb;">${esVacio ? '___________________' : perfil}</td></tr>
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Duración y Carga Cronológica:</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb;">${esVacio ? '___________________' : duracion}</td></tr>
                <tr><td style="padding:10px; background:#f9fafb; border:1px solid #e5e7eb;"><strong>Clave de Registro Técnico:</strong></td>
                <td style="padding:10px; border:1px solid #e5e7eb; color:${colorPrimario}; font-weight:bold;">${esVacio ? '___________________' : clave}</td></tr>
                <tr><td colspan="2" style="padding:10px; background:${colorPrimario}; color:#ffffff; font-weight:bold; text-transform:uppercase; font-size:11px;">Esquemas de Mapas de Calor y Rúbricas</td></tr>
                <tr><td colspan="2" style="padding:12px; border:1px solid #e5e7eb; font-size:12px; background:#ffffff;">${esVacio ? '<br><br>' : esquemas.replace(/\n/g, '<br>')}</td></tr>
                <tr><td colspan="2" style="padding:10px; background:${colorPrimario}; color:#ffffff; font-weight:bold; text-transform:uppercase; font-size:11px;">Fundamentación Pedagógica Alternativa</td></tr>
                <tr><td colspan="2" style="padding:12px; border:1px solid #e5e7eb; font-size:12px; background:#fffafb;">${esVacio ? '<br><br>' : fundamentacion.replace(/\n/g, '<br>')}</td></tr>
                <tr><td colspan="2" style="padding:10px; background:${colorPrimario}; color:#ffffff; font-weight:bold; text-transform:uppercase; font-size:11px;">Desglose Analítico de Módulos</td></tr>
                <tr><td colspan="2" style="padding:12px; border:1px solid #e5e7eb; font-size:12px; background:#ffffff;">${esVacio ? '<br><br>' : desglose.replace(/\n/g, '<br>')}</td></tr>
                <tr><td colspan="2" style="padding:10px; background:${colorPrimario}; color:#ffffff; font-weight:bold; text-transform:uppercase; font-size:11px;">Alineación y Presentación del Plan</td></tr>
                <tr><td colspan="2" style="padding:12px; border:1px solid #e5e7eb; font-size:12px; background:#ffffff;">${esVacio ? '<br><br>' : presentacion.replace(/\n/g, '<br>')}</td></tr>
            `;
            break;
            
        default:
            // Configuración genérica inteligente para los módulos 3, 4 y 5 si no se han mapeado individualmente
            colorPrimario = '#4f46e5'; // Indigo de control pedagógico
            colorSecundario = '#312e81';
            tituloModulo = `Módulo Pedagógico Avanzado ${moduloNumero}`;
            camposHTML = `<tr><td colspan="2" style="padding:10px; border:1px solid #e5e7eb; font-size:12px;">Datos de control del módulo de innovación educativa.</td></tr>`;
    }
 
    // --- CONSTRUCCIÓN ESTRUCTURAL COMPLETA DEL REPORTE CON MARCAS DE AGUA INTEGRADAS ---
    const estructuraHTML = `
        <div style="position: relative; padding: 50px 45px; font-family: 'Arial', sans-serif; color: #333333; line-height: 1.6; background-color: #ffffff; box-sizing: border-box; overflow: hidden;">
            
            <div style="position: absolute; top: 40%; left: 5%; width: 90%; text-align: center; font-size: 100px; font-weight: 900; color: rgba(220, 38, 38, 0.035); transform: rotate(-35deg); pointer-events: none; z-index: 0; font-family: 'Georgia', serif; letter-spacing: 6px;">
                A2G CONSULTORÍA <br> CURRICULAR
            </div>
 
            <div style="position: relative; z-index: 10;">
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 35px; border-bottom: 3px solid ${colorPrimario}; padding-bottom: 15px;">
                    <tr>
                        <td>
                            <h1 style="margin: 0; color: ${colorSecundario}; font-size: 24px; font-family: 'Georgia', serif; letter-spacing: 1px;">A2G CONSULTORÍA CURRICULAR</h1>
                            <p style="margin: 4px 0 0 0; color: #555555; font-size: 11px; text-transform: uppercase; font-weight: bold;">Suite de Innovación Pedagógica</p>
                        </td>
                        <td style="text-align: right; vertical-align: middle;">
                            <div style="display: inline-block; padding: 6px 14px; background-color: #fef2f2; border: 1px solid #fee2e2; border-radius: 4px;">
                                <span style="color: ${colorPrimario}; font-weight: bold; font-size: 11px;">MÓDULO ${moduloNumero}: EXPORTABLE</span>
                            </div>
                            <p style="margin: 6px 0 0 0; color: #666666; font-size: 11px;">Emisión: ${fechaHoy}</p>
                        </td>
                    </tr>
                </table>
 
                <div style="text-align: center; margin-bottom: 35px;">
                    <h2 style="margin: 0; color: #111111; font-size: 18px; text-transform: uppercase; font-family: 'Georgia', serif; letter-spacing: 0.5px;">${tituloModulo}</h2>
                    <div style="width: 70px; height: 3px; background-color: ${colorPrimario}; margin: 12px auto 0 auto;"></div>
                </div>
 
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px; font-size: 12px;">
                    <tr>
                        <td style="width: 40%; padding: 10px; background-color: #f9fafb; border: 1px solid #e5e7eb;"><strong>Proyecto Registrado:</strong></td>
                        <td style="width: 60%; padding: 10px; border: 1px solid #e5e7eb; color: #111827; font-weight: bold;">${esVacio ? '___________________' : proyecto}</td>
                    </tr>
                    <tr>
                        <td style="padding: 10px; background-color: #f9fafb; border: 1px solid #e5e7eb;"><strong>Consultor Firmante:</strong></td>
                        <td style="padding: 10px; border: 1px solid #e5e7eb; color: #111827;">${esVacio ? '___________________' : consultor}</td>
                    </tr>
                    ${camposHTML}
                </table>
 
                <table style="width: 100%; margin-top: 60px; border-collapse: collapse;">
                    <tr>
                        <td style="width: 45%; text-align: center; font-size: 11px;">
                            <div style="width: 80%; margin: 0 auto; border-top: 1px solid #888888; padding-top: 6px;">
                                <strong>${esVacio ? '___________________________' : consultor}</strong><br>Especialista de Diseño Técnico
                            </div>
                        </td>
                        <td style="width: 10%;"></td>
                        <td style="width: 45%; text-align: center; font-size: 11px;">
                            <div style="width: 80%; margin: 0 auto; border-top: 1px solid #888888; padding-top: 6px;">
                                <strong>${esVacio ? '___________________________' : 'Comité de Acreditación A2G'}</strong><br>Validador de Sistema Institucional
                            </div>
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    `;
 
    // --- EJECUCIÓN INYECTADA AUTÓNOMA (EVITA CORTES DE PÁGINA Y RENDERIZADOS VACÍOS) ---
    let renderArea = document.getElementById('wrapper-pdf-render');
    if (!renderArea) {
        // Corrección de contingencia: Si no existe el div en el formulario, el script lo genera solo.
        renderArea = document.createElement('div');
        renderArea.id = 'wrapper-pdf-render';
        renderArea.style.display = 'none';
        document.body.appendChild(renderArea);
    }
    
    renderArea.innerHTML = estructuraHTML;
 
    const opciones = {
        margin: [10, 10, 10, 10],
        filename: `A2G_Modulo_${moduloNumero}_Reporte.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true, scrollX: 0, scrollY: 0 },
        jsPDF: { unit: 'mm', format: formatoPagina, orientation: 'portrait' }
    };
 
    html2pdf().set(opciones).from(renderArea).save().then(() => {
        renderArea.innerHTML = ''; // Limpieza de caché de memoria
        console.log("PDF generado de forma exitosa por el motor A2G.");
    }).catch(err => {
        console.error("Error crítico en el motor de renderizado:", err);
    });
}