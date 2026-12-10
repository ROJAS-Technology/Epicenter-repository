const indiceTecnico = [
    { tema: "Carátula e Introducción", pag: 1 },
    { tema: "1. Fundamento Matemático", pag: 3 },
    { tema: "2. Parámetros y Entrada", pag: 6 },
    { tema: "3. Simulación y Resultados", pag: 10 },
    { tema: "4. Validación y Gráficos", pag: 15 },
    { tema: "5. Conclusiones Técnicas", pag: 20 }
];

const trabajosInvestigacion = [
    { area: "MODELOS DE CORTE Y MALLAS", titulo: "CUT v1.0", desc: "Diseño de túneles (Holmberg) y bancos (Gustafsson y Cut Open con 16 fórmulas de piedra contrastadas).", archivo: "Informe_CUT_20261205_2222.pdf", indice: indiceTecnico },
    { area: "VIBRACIONES Y DAÑO", titulo: "Model_Sismic v2.1", desc: "Modelado de vibraciones en campo lejano (Devine) y campo cercano (Holmberg & Persson) en 2D/3D.", archivo: "Informe_SISMIC.pdf", indice: indiceTecnico },
    { area: "ENERGÍA MINA-PLANTA", titulo: "CONMINUCION v1.1", desc: "Análisis energético y reducción de tamaño (Rittinger, Kick, Bond, Yigit, Beke y Dinis da Gama).", archivo: "Informe_CONMINUCION_ejemplo.pdf", indice: indiceTecnico },
    { area: "CURVAS GRANULOMÉTRICAS", titulo: "Modelos Empíricos de Fragmentación", desc: "Simulación y contraste granulométrico mediante Kuznetsov, Kuz-Ram, Swebrec y JKMRC (TCM/CZM).", archivo: "Informe_EMPIRICOS_20261205_2057.pdf", indice: indiceTecnico },
    { area: "ESTADÍSTICA MULTIVARIANTE", titulo: "MVA v1.4", desc: "Regresión múltiple, validación cruzada (Q², PRESS), análisis cluster, ANOVA y análisis discriminante.", archivo: "Informe_MVA.pdf", indice: indiceTecnico },
    { area: "MODELOS HEURÍSTICOS / IA", titulo: "REDNET v2.0", desc: "Redes neuronales artificiales (perceptrón multicapa) para predicción de granulometría X50.", archivo: "Informe_REDNET_20261205_1935.pdf", indice: indiceTecnico },
    { area: "EVALUACIÓN AMBIENTAL", titulo: "Sistema Battelle-Columbus v1.0", desc: "Matriz interactiva de 78 parámetros ambientales con cálculo de Unidades de Impacto Ambiental (UIA).", archivo: "Modelo de Battelle-Columbus — Evaluación de Impacto Ambiental.pdf", indice: indiceTecnico },
    { area: "VISIÓN ARTIFICIAL MÉDICA", titulo: "MÁXIMO Clínico y Dental", desc: "Modelos multimodales de apoyo diagnóstico en radiografía torácica y segmentación de patologías dentales.", archivo: "MAXIMO_DENTAL_reporte_2026-11-28_1531.pdf", indice: indiceTecnico },
    { area: "AUDITORÍA CURRICULAR IA", titulo: "MAXIMO-CLAUDE v1.6 (EPISST)", desc: "Análisis bibliométrico, curricular y diseño de modelos educativos aumentados con IA para la FII-UNMSM.", archivo: "Analisis_Curricular_EPISST_FII-UNMSM_v1.6.pdf", indice: indiceTecnico }
];

let urlBasePDF = '';
const visor = document.getElementById('visor-pdf');

document.getElementById('grid-investigacion').innerHTML = trabajosInvestigacion.map((t, idx) => `
    <div class="inv-card">
        <div>
            <span class="inv-badge">${t.area}</span>
            <h3>${t.titulo}</h3>
            <p>${t.desc}</p>
        </div>
        <button class="btn-ver" onclick="abrirInforme(${idx})">📖 Abrir Informe Técnico</button>
    </div>
`).join('');

function abrirInforme(idx) {
    const doc = trabajosInvestigacion[idx];
    if (!doc) return;

    // PARCHE PARA CELULAR: Abre el PDF en pestaña nueva
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        window.open(doc.archivo, '_blank');
        return;
    }

    document.getElementById('vista-visor').style.display = 'flex';
    document.getElementById('titulo-libro-actual').textContent = doc.titulo;

    const ul = document.getElementById('lista-indice');
    ul.innerHTML = doc.indice.map(item =>
        `<li onclick="irAPagina(${item.pag}); toggleIndice();"><span>${item.tema}</span> <span class="num-pag">Pág. ${item.pag}</span></li>`
    ).join('');

    urlBasePDF = encodeURI(doc.archivo);
    irAPagina(1);
}

function volverAlCatalogo() {
    visor.src = '';
    urlBasePDF = '';
    document.getElementById('vista-visor').style.display = 'none';
}

function toggleIndice() {
    document.getElementById('panel-indice').classList.toggle('oculto');
}

function irAPagina(num) {
    if (!urlBasePDF) return;
    visor.src = '';
    setTimeout(() => {
        visor.src = urlBasePDF + '#page=' + num + '&toolbar=0&navpanes=0&scrollbar=1&view=FitH';
    }, 10);
}

document.addEventListener('keydown', e => {
    if (e.ctrlKey && ['s','S','p','P','u','U','c','C'].includes(e.key)) e.preventDefault();
    if (e.key === 'F12') e.preventDefault();
});

window.onblur = () => document.getElementById('zona-lectura').style.filter = 'blur(20px)';
window.onfocus = () => document.getElementById('zona-lectura').style.filter = 'none';