const indiceBaseSST = [
    { tema: "Carátula e Introducción", pag: 1 },
    { tema: "1. Alcance y Objetivos", pag: 3 },
    { tema: "2. Línea Base y Diagnóstico", pag: 6 },
    { tema: "3. Matriz IPERC y Controles", pag: 10 },
    { tema: "4. Programa Anual SST", pag: 15 },
    { tema: "5. Conclusiones y Anexos", pag: 20 }
];

const indiceBaseAMB = [
    { tema: "Carátula e Introducción", pag: 1 },
    { tema: "1. Marco Legal Ambiental", pag: 3 },
    { tema: "2. Identificación de Aspectos (IAA)", pag: 6 },
    { tema: "3. Plan de Manejo y Mitigación", pag: 11 },
    { tema: "4. Monitoreo y Contingencias", pag: 16 },
    { tema: "5. Conclusiones y Anexos", pag: 20 }
];

const biblioteca = [
    { id: 1, tipo: "SST", categoria: "Seguridad y Salud Ocupacional", titulo: "1.- Plan Anual de Seguridad Salud Ocupacional 2026 Lima AIRPORT PARTNERS (LAP) Aeropuerto Internacional Jorge Chávez (AIJCh).", estudiantes: ["Gonzales Aguilar Jose Luis Elias", "Hernandez Sanchez Walter Ulises", "Huamanchao Valle Gia", "Pulache Luicho Antony Brandon", "Ramirez Barrientos Freddy Sebastian"], archivoPDF: "PLAN ANUAL DE SST LIMA AIRPORT_2026-2.pdf", indice: indiceBaseSST },
    { id: 2, tipo: "AMB", categoria: "Manejo Ambiental", titulo: "2.- Plan de manejo Ambiental 2026 Lima AIRPORT PARTNERS (LAP) Aeropuerto Internacional Jorge Chávez (AIJCh).", estudiantes: ["Gonzales Aguilar Jose Luis Elias", "Hernandez Sanchez Walter Ulises", "Huamanchao Valle Gia", "Pulache Luicho Antony Brandon", "Ramirez Barrientos Freddy Sebastian"], archivoPDF: "PLAN DE MANEJO AMBIENTAL LIMA AIRPORT 2026-2.pdf", indice: indiceBaseAMB },
    { id: 3, tipo: "SST", categoria: "Seguridad y Salud en el Trabajo", titulo: "3.- Plan Anual del Sistema de Gestión de Seguridad Salud en el Trabajo de la Empresa PESCO PERU S.A.C 2026.", estudiantes: ["Bernardo Huaroc Mirella", "Huamancha Meza Bryan", "Romero Ayala Gabriel Samuel", "Jacinto Navarro Jorge Rodrigo", "Melgar Callata Yaren Silvia"], archivoPDF: "PLAN ANUAL DE SST_PESCO SAC 2026-2.pdf", indice: indiceBaseSST },
    { id: 4, tipo: "AMB", categoria: "Gestión Ambiental", titulo: "4.- Plan Anual de Gestión Ambiental de la Empresa PESCO PERU S.A.C 2026.", estudiantes: ["Bernardo Huaroc Mirella", "Huamancha Meza Bryan", "Romero Ayala Gabriel Samuel", "Jacinto Navarro Jorge Rodrigo", "Melgar Callata Yaren Silvia"], archivoPDF: "Plan_Gestion_Ambiental_PESCO SAC_2026-2.pdf", indice: indiceBaseAMB },
    { id: 5, tipo: "SST", categoria: "Seguridad y Salud en el Trabajo", titulo: "5.- Plan Anual de Seguridad Salud en el Trabajo de la Empresa ARQUITECTURA Y CONTRATISTAS GENERALES S.A.C.", estudiantes: ["Ore Llamoctanta Andy Jean Pierre", "Espinoza Contreras Arnol Yamier", "Nuñuvero Ramirez Tania Erika", "Lucero Cabudiva Martin Fernando", "Mamani Fernandez Cristian Eugenio"], archivoPDF: "Plan Anual Seguridad Arquitectura Contratistas Generales SAC 2026-2.pdf", indice: indiceBaseSST },
    { id: 6, tipo: "AMB", categoria: "Gestión Ambiental", titulo: "6.- Plan Anual Ambiental de la Empresa ARQUITECTURA Y CONTRATISTAS GENERALES S.A.C.", estudiantes: ["Espinoza Contreras Arnol Yamier", "Nuñuvero Ramirez Tania Erika", "Lucero Cabudiva Martin Fernando", "Mamani Fernandez Cristian Eugenio", "Ore Llamoctanta Andy Jean Pierre"], archivoPDF: "Plan Anual_Ambiental_Arquitectura_Contratistas Generales SAC 2026-2.pdf", indice: indiceBaseAMB },
    { id: 7, tipo: "SST", categoria: "Seguridad y Salud Ocupacional", titulo: "7.- Plan Anual de Seguridad Salud y Salud Ocupacional de CONSTRUCCIONES A. MAGGIOLO S.A. (CAMSA)", estudiantes: ["Mathias Sebastian Curi Rojas", "Danny Benjamin Farfan Hilario", "David Moises Cabello Wong", "Caleb Ryanh Chuñocca Pomalazo", "Aldo Manuel Giron Castillo", "Robinson Maki Huayas Salvatierra"], archivoPDF: "PLAN ANUAL SST_CONSTRUCCIONES MAGGIOLO SA 2026-2.pdf", indice: indiceBaseSST },
    { id: 8, tipo: "AMB", categoria: "Manejo Ambiental", titulo: "8.- Plan Anual de Manejo Ambiental de CONSTRUCCIONES A. MAGGIOLO S.A. (CAMSA)", estudiantes: ["Mathias Sebastian Curi Rojas", "Danny Benjamin Farfan Hilario", "David Moises Cabello Wong", "Caleb Ryanh Chuñocca Pomalazo", "Aldo Manuel Giron Castillo", "Robinson Maki Huayas Salvatierra"], archivoPDF: "PLAN AMBIENTAL_CONSTRUCCIONES MAGGIOLO SA 2026-2.pdf", indice: indiceBaseAMB },
    { id: 9, tipo: "SST", categoria: "Seguridad y Salud en el Trabajo", titulo: "9.- Plan Anual de Seguridad Salud y Salud en el Trabajo de la Empresa DARTE CUERO", estudiantes: ["Borja Infantes Jahir Piero", "Armijo Aldoradin Vicky Valery", "Terrones Fuentes Rivera Bryan", "Peña Dominguez Do Baruc", "Clavijo Sotelo Diego Samuel"], archivoPDF: "PG-GO-PL-01 PLAN SST Darte CUERO 2026_2.pdf", indice: indiceBaseSST },
    { id: 10, tipo: "AMB", categoria: "Gestión Ambiental", titulo: "10.- Plan Anual Ambiental de la Empresa DARTE CUERO", estudiantes: ["Borja Infantes Jahir Piero", "Armijo Aldoradin Vicky Valery", "Terrones Fuentes Rivera Bryan", "Peña Dominguez Do Baruc", "Clavijo Sotelo Diego Samuel"], archivoPDF: "PG-GO-PL-01 PLAN AMBIENTAL Darte CUERO 2026_2.pdf", indice: indiceBaseAMB },
    { id: 11, tipo: "SST", categoria: "Seguridad y Salud en el Trabajo", titulo: "11.- Plan Anual de Seguridad Salud y Salud en el Trabajo de la Empresa PACIFIC PACKAGING S.A.C.", estudiantes: ["Abanto Chavez Anabel Pamela", "Romero Cayao Ismael Andy", "Medina Puchuri Mateo Medina", "Gonzalo Ortiz Chael Dun", "Zavala Caloggero Giaccomo Daniel"], archivoPDF: "Plan Anual SST Pacific PACKAGING SAC 2026-2.pdf", indice: indiceBaseSST },
    { id: 12, tipo: "AMB", categoria: "Manejo Ambiental", titulo: "12.- Plan Anual de Manejo Ambiental de la Empresa PACIFIC PACKAGING S.A.C.", estudiantes: ["Abanto Chavez Anabel Pamela", "Romero Cayao Ismael Andy", "Medina Puchuri Mateo Medina", "Gonzalo Ortiz Chael Dun", "Zavala Caloggero Giaccomo Daniel"], archivoPDF: "Plan Anual Manejo Ambiental Pacific PACKAGING SAC 2026-2.pdf", indice: indiceBaseAMB },
    { id: 13, tipo: "SST", categoria: "Seguridad y Salud en el Trabajo", titulo: "13.- Plan Anual de Seguridad Salud y Salud en el Trabajo de la Empresa COMMUNICATIONS AND SYSTEMS DEVELOPMENT S.A.C. (COMM)", estudiantes: ["Condorcuya Flores Gerardo Manuel", "Siesquen Roman Gina Maryely", "Arias Benavidez Leonardo Miguel", "Delgado Jonis Kassandra Mirella", "Vite Pimentel Emmy Hilary"], archivoPDF: "Plan Anual de SST COMMUNICATIONS_SYSTEMS DEVELOPMENT SAC 2026-2.pdf", indice: indiceBaseSST },
    { id: 14, tipo: "AMB", categoria: "Manejo Ambiental", titulo: "14.- Plan de Manejo Ambiental de la Empresa COMMUNICATIONS AND SYSTEMS DEVELOPMENT S.A.C. (COMM)", estudiantes: ["Arias Benavidez Leonardo Miguel", "Condorcuya Flores Gerardo Manuel", "Delgado Jonis Kassandra Mirella", "Siesquen Roman Gina Maryely", "Vite Pimentel Emmy Hilary"], archivoPDF: "Plan Ambiental COMMUNICATIONS_SYSTEMS DEVELOPMENT SAC 2026-2.pdf", indice: indiceBaseAMB },
    { id: 15, tipo: "SST", categoria: "Seguridad y Salud en el Trabajo", titulo: "15.- Plan Anual de Seguridad Salud y Salud en el Trabajo de la Empresa FORCEMOVIL S.A.C. Periodo 2027", estudiantes: ["Ari Valencia Luz", "Auris Rivas Josue", "Fuentes Beraun Luis", "Lucano Albvarez Renzo", "Montoya Chacchi Cristopher"], archivoPDF: "Plan_Anual_SST_FORCEMOVIL SAC 2026-2.pdf", indice: indiceBaseSST },
    { id: 16, tipo: "AMB", categoria: "Gestión Ambiental", titulo: "16.- Plan anual de Gestión Ambiental de la Empresa FORCEMOVIL S.A.C. Periodo 2027", estudiantes: ["Ari Valencia Luz", "Auris Rivas Josue", "Fuentes Beraun Luis", "Lucano Albvarez Renzo", "Montoya Chacchi Cristopher"], archivoPDF: "Plan_Anual_MA_FORCEMOVIL SAC 2026-2.pdf", indice: indiceBaseAMB },
    { id: 17, tipo: "SST", categoria: "Seguridad y Salud en el Trabajo", titulo: "17.- Plan Anual de Seguridad Salud y Salud en el Trabajo de la Empresa MG TRANSPORTE INGENIERIA SERVICIOS S.A.C.", estudiantes: ["Atero Lopez Crinel Stalin", "Romero Rosales Eduardo Jesús", "Alvarado Casique Valeria", "Chaparrea Andrade Ivan", "Ayala Mamani Fabrizzio"], archivoPDF: "Plan Anual SST_MG Transporte Ingenieria Servicios SAC 2026-2.pdf", indice: indiceBaseSST },
    { id: 18, tipo: "AMB", categoria: "Gestión Ambiental", titulo: "18.- Plan Anual de Gestión Ambiental de la Empresa MG TRANSPORTE INGENIERIA SERVICIOS S.A.C.", estudiantes: ["Atero Lopez Crinel Stalin", "Romero Rosales Eduardo Jesús", "Alvarado Casique Valeria", "Chaparrea Andrade Ivan", "Ayala Mamani Fabrizzio"], archivoPDF: "Plan Anual AMBIENTAL_MG Transporte Ingenieria Servicios SAC 2026-2.pdf", indice: indiceBaseAMB }
];

let urlBasePDF = '';
const visor = document.getElementById('visor-pdf');
let pdfDoc = null;

function render(lista) {
    const grid = document.getElementById('grid');
    document.getElementById('contador').textContent = `Mostrando ${lista.length} de ${biblioteca.length} informes técnicos`;
    grid.innerHTML = lista.map(i => `
        <div class="card">
            <div>
                <span class="badge ${i.tipo === 'SSO' || i.tipo === 'SST' ? 'sso' : 'amb'}">${i.categoria}</span>
                <h3>${i.titulo}</h3>
                <div style="font-size: 0.8rem; font-weight: 700; color: var(--texto); margin-bottom: 4px;">Estudiantes:</div>
                <ul>${i.estudiantes.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>
            <button class="btn" style="background: #2563eb;" onmouseover="this.style.background='#1d4ed8'" onmouseout="this.style.background='#2563eb'" onmousedown="this.style.background='#1e3a8a'" onmouseup="this.style.background='#1d4ed8'" onclick="abrirTrabajo(${i.id})">📖 Abrir Informe Técnico</button>
        </div>
    `).join('');
}

function filtrar() {
    const t = document.getElementById('buscar').value.toLowerCase();
    const c = document.getElementById('cat').value;
    render(biblioteca.filter(i => (c === 'TODOS' || i.tipo === c) && (i.titulo.toLowerCase().includes(t) || i.estudiantes.some(e => e.toLowerCase().includes(t)))));
}

function limpiar() {
    document.getElementById('buscar').value = '';
    document.getElementById('cat').value = 'TODOS';
    render(biblioteca);
}

function abrirTrabajo(id) {
    const libro = biblioteca.find(l => l.id === id);
    if (!libro) return;

    document.getElementById('vista-visor').style.display = 'flex';
    document.getElementById('titulo-libro-actual').textContent = libro.titulo;

    const ul = document.getElementById('lista-indice');
    ul.innerHTML = libro.indice.map(item =>
        `<li onclick="irAPagina(${item.pag})"><span>${item.tema}</span> <span class="num-pag">Pág. ${item.pag}</span></li>`
    ).join('');

    urlBasePDF = encodeURI(libro.archivoPDF);

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
        visor.style.display = 'none';
        let canvasViejo = document.getElementById('canvas-pdf');
        if(canvasViejo) canvasViejo.remove();

        const pdfjsLib = window['pdfjs-dist/build/pdf'];
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js';

        pdfjsLib.getDocument(urlBasePDF).promise.then(function(pdf) {
            pdfDoc = pdf;
            irAPagina(1);
        });
    } else {
        visor.style.display = 'block';
        irAPagina(1);
    }
}

function volverAlCatalogo() {
    visor.src = '';
    visor.style.display = 'block';
    urlBasePDF = '';
    pdfDoc = null;
    let canvasViejo = document.getElementById('canvas-pdf');
    if(canvasViejo) canvasViejo.remove();
    document.getElementById('vista-visor').style.display = 'none';
}

function toggleIndice() {
    document.getElementById('panel-indice').classList.toggle('oculto');
}

function irAPagina(num) {
    if (!urlBasePDF) return;

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile && pdfDoc) {
        pdfDoc.getPage(num).then(function(page) {
            const viewport = page.getViewport({ scale: 2.0 });
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            canvas.id = 'canvas-pdf';
            canvas.style.maxWidth = '100%';
            canvas.style.margin = '0 auto';
            canvas.style.display = 'block';
            canvas.style.background = '#fff';

            let canvasViejo = document.getElementById('canvas-pdf');
            if(canvasViejo) canvasViejo.remove();
            
            visor.parentNode.appendChild(canvas);
            page.render({ canvasContext: context, viewport: viewport });
        });
    } else {
        visor.src = '';
        setTimeout(() => {
            visor.src = urlBasePDF + '#page=' + num + '&toolbar=0&navpanes=0&scrollbar=1';
        }, 10);
    }
}

document.addEventListener('keydown', e => {
    if (e.ctrlKey && ['s','S','p','P','u','U','c','C'].includes(e.key)) e.preventDefault();
    if (e.key === 'F12') e.preventDefault();
});

window.onblur = () => document.getElementById('zona-lectura').style.filter = 'blur(20px)';
window.onfocus = () => document.getElementById('zona-lectura').style.filter = 'none';

render(biblioteca);