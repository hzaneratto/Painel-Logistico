// ==========================================
// RELÓGIO DIGITAL DE PRECISÃO + DATA
// ==========================================
setInterval(() => {
    const agora = new Date();
    const hora = agora.toLocaleTimeString('pt-BR');
    
    const opcoesData = { day: '2-digit', month: 'short', year: 'numeric' };
    let dataFormatada = agora.toLocaleDateString('pt-BR', opcoesData).toUpperCase().replace(' DE ', ' ').replace('.','');
    
    document.getElementById('relogio-global').innerHTML = `
        <div style="font-size: 1rem; color: #8da2c0; font-weight: 600; letter-spacing: 2px; margin-bottom: -5px;">${dataFormatada}</div>
        <div style="font-size: 2.6rem; color: #e0e6ed; font-weight: 300; letter-spacing: 4px;">${hora}</div>
    `;
}, 1000);

// ==========================================
// CONFIG GLOBAL E DICIONÁRIO DE COORDENADAS
// ==========================================
Chart.defaults.color = '#8da2c0';
Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";

const coordenadasUF = {
    "AC": [-9.0238, -70.8120], "AL": [-9.5328, -36.6666], "AM": [-3.4168, -65.8561],
    "AP": [1.4195, -51.7704], "BA": [-12.5797, -41.7007], "CE": [-5.4984, -39.3206],
    "DF": [-15.7998, -47.8645], "ES": [-19.1834, -40.3089], "GO": [-15.8270, -49.8362],
    "MA": [-4.9609, -45.2744], "MG": [-18.5122, -44.5550], "MS": [-20.7722, -54.3677],
    "MT": [-12.6819, -56.9211], "PA": [-3.7023, -51.4289], "PB": [-7.2400, -36.7820],
    "PE": [-8.8137, -36.9541], "PI": [-7.7183, -42.7289], "PR": [-25.2521, -52.0215],
    "RJ": [-22.9094, -43.2094], "RN": [-5.7945, -36.6053], "RO": [-11.5057, -63.5806],
    "RR": [2.7376, -62.0751], "RS": [-30.0346, -51.2177], "SC": [-27.2423, -50.2189],
    "SE": [-10.5741, -37.3857], "SP": [-23.5505, -46.6333], "TO": [-10.1753, -48.2982]
};

function normalizarUF(uf) {
    if (!uf) return "";
    return uf.toUpperCase().trim().substring(0, 2); 
}

const centerTextPlugin = {
    id: 'centerText',
    beforeDraw(chart) {
        if (chart.config.type !== 'doughnut') return; 
        const { width, height, ctx } = chart;
        const data = chart.data.datasets[0].data;
        const total = data.reduce((a, b) => a + b, 0);
        const percent = total ? Math.round((data[0] / total) * 100) : 0;

        ctx.save();
        ctx.font = "bold 34px monospace";
        ctx.fillStyle = "#00e5ff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(0, 229, 255, 0.8)";
        ctx.shadowBlur = 15;
        ctx.fillText(percent + "%", width / 2, height / 2);
        ctx.restore();
    }
};
Chart.register(centerTextPlugin);

function animateValue(id, end) {
    const el = document.getElementById(id);
    const start = parseInt(el.innerText.replace(/\D/g,'')) || 0;
    const duration = 800;
    let startTime = null;

    function animate(t) {
        if (!startTime) startTime = t;
        const progress = Math.min((t - startTime) / duration, 1);
        const value = Math.floor(start + (end - start) * progress);
        el.innerText = value.toLocaleString('pt-BR');
        if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

// ==========================================
// INICIALIZAÇÃO DOS GRÁFICOS
// ==========================================
const ctxTimeline = document.getElementById('chartTimeline').getContext('2d');
let gradient1 = ctxTimeline.createLinearGradient(0, 0, 0, 250);
gradient1.addColorStop(0, 'rgba(0,229,255,0.6)'); gradient1.addColorStop(1, 'rgba(0,229,255,0)');
let gradient2 = ctxTimeline.createLinearGradient(0, 0, 0, 250);
gradient2.addColorStop(0, 'rgba(0,255,157,0.4)'); gradient2.addColorStop(1, 'rgba(0,255,157,0)');

const chartTimeline = new Chart(ctxTimeline, {
    type: 'line',
    data: {
        labels: [], datasets: [
            { label: 'Entregues', data: [], borderColor: '#00e5ff', backgroundColor: gradient1, borderWidth: 3, fill: true, tension: 0.4, pointRadius: 0 },
            { label: 'Em Trânsito', data: [], borderColor: '#00ff9d', backgroundColor: gradient2, borderWidth: 3, fill: true, tension: 0.4, pointRadius: 0 }
        ]
    },
    options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'top', labels: {color: '#e0e6ed'} } },
        scales: { y: { beginAtZero: true, grid: {display: false}, border: {display: false}, ticks: {color: '#8da2c0', font: {size: 10}} }, x: { grid: {display: false}, border: {display: false}, ticks: {color: '#8da2c0', font: {size: 10}} } }
    }
});

const chartAgendamentos = new Chart(document.getElementById('chartAgendamentos'), {
    type: 'doughnut',
    data: { datasets: [{ data: [0,0], backgroundColor: ['#00e5ff','rgba(0,229,255,0.1)'], borderColor: 'transparent', hoverOffset: 4 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: '82%', plugins: { legend: { display: false } } }
});

const ctxBarra = document.getElementById('chartBarra').getContext('2d');
let gradienteBarra = ctxBarra.createLinearGradient(0, 0, 0, 200);
gradienteBarra.addColorStop(0, '#00e5ff');
gradienteBarra.addColorStop(1, 'rgba(0,229,255,0.2)');

const chartBarra = new Chart(ctxBarra, {
    type: 'bar',
    data: { labels: [], datasets: [{ label: 'Volume', data: [], backgroundColor: gradienteBarra, borderRadius: 6, borderWidth: 0 }] },
    options: {
        responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, 
        scales: { y: { beginAtZero: true, grid: {display: false}, border: {display: false}, ticks: {color: '#8da2c0', font: {size: 10}} }, x: { grid: {display: false}, border: {display: false}, ticks: {font: {size: 10}, color: '#8da2c0'} } }
    }
});

// ==========================================
// MAPA + ROTAS + HEATMAP
// ==========================================
const map = L.map('map', { zoomControl:false }).setView([-16.00, -51.92], 4.4);
L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(map);
let rotasLayer = L.layerGroup().addTo(map);
let pontosLayer = L.layerGroup().addTo(map);
let heatLayer = null;
let mapIntervals = []; 

function criarCurva(origem, destino){
    const latlngs = [];
    const offsetX = destino[1] - origem[1], offsetY = destino[0] - origem[0];
    const r = Math.sqrt(Math.pow(offsetX,2) + Math.pow(offsetY,2)), theta = Math.atan2(offsetY, offsetX);
    const thetaOffset = (Math.PI / 10);
    const r2 = (r / 2) / Math.cos(thetaOffset), theta2 = theta + thetaOffset;
    const midpointX = r2 * Math.cos(theta2) + origem[1], midpointY = r2 * Math.sin(theta2) + origem[0];
    latlngs.push(origem); latlngs.push([midpointY, midpointX]); latlngs.push(destino);
    return latlngs;
}

function animarFluxo(curva){
    let t = 0;
    const marker = L.circleMarker(curva[0], { radius:3, color:'#fff', fillOpacity:1, shadowBlur: 10, shadowColor: '#fff' }).addTo(map);
    function animate(){
        t += 0.015;
        if(t > 1) {
            map.removeLayer(marker); 
            return; 
        }
        const lat = (1-t)*(1-t)*curva[0][0] + 2*(1-t)*t*curva[1][0] + t*t*curva[2][0];
        const lng = (1-t)*(1-t)*curva[0][1] + 2*(1-t)*t*curva[1][1] + t*t*curva[2][1];
        marker.setLatLng([lat,lng]);
        requestAnimationFrame(animate);
    }
    animate();
}

function atualizarMapa(unidades){
    rotasLayer.clearLayers(); 
    pontosLayer.clearLayers();
    mapIntervals.forEach(clearInterval); 
    mapIntervals = [];

    if(!unidades || unidades.length === 0) {
        if(heatLayer) map.removeLayer(heatLayer);
        return;
    }

    const unidadesConhecidas = unidades.filter(u => coordenadasUF[normalizarUF(u.uf)] !== undefined);

    for(let i=0; i<unidadesConhecidas.length-1; i++){
        const chaveOrigem = normalizarUF(unidadesConhecidas[i].uf);
        const chaveDestino = normalizarUF(unidadesConhecidas[i+1].uf);
        const o = coordenadasUF[chaveOrigem];
        const d = coordenadasUF[chaveDestino];
        
        if(o && d){
            const curva = criarCurva(o,d);
            L.polyline(curva,{ color:'#00e5ff', weight:2, opacity:0.3 }).addTo(rotasLayer);
            let particulaInterval = setInterval(() => animarFluxo(curva), 3000); 
            mapIntervals.push(particulaInterval);
        }
    }

    unidadesConhecidas.forEach(u=>{
        const chave = normalizarUF(u.uf);
        const coord = coordenadasUF[chave];
        
        if(coord){
            const baseRadius = 6 + Math.min(u.qtd / 50, 6);
            const marker = L.circleMarker(coord,{ radius: baseRadius, color:'#00e5ff', fillOpacity:0.8 }).addTo(pontosLayer);
            marker.bindTooltip(`<b>ESTADO: ${chave}</b><br>${u.qtd} entregas`, {direction: 'top', className: 'map-tooltip'});
            
            let growing = true;
            let currentRadius = baseRadius;
            
            let pulseInterval = setInterval(()=>{
                const maxPulse = baseRadius + 3;
                const minPulse = baseRadius;
                if (growing) { currentRadius += 0.2; if (currentRadius >= maxPulse) growing = false; } 
                else { currentRadius -= 0.2; if (currentRadius <= minPulse) growing = true; }
                marker.setRadius(currentRadius);
            }, 50);
            mapIntervals.push(pulseInterval);
        }
    });

    if(heatLayer) map.removeLayer(heatLayer);
    const pontos = unidadesConhecidas.map(u=>{
        const coord = coordenadasUF[normalizarUF(u.uf)];
        return coord ? [coord[0], coord[1], u.qtd] : null;
    });
    heatLayer = L.heatLayer(pontos, { radius: 35, blur: 25, gradient: { 0.4: '#00e5ff', 0.7: '#00ff9d', 1.0: '#ff8c00' } }).addTo(map);
}

// ==========================================
// ROTINA INTELIGENTE: GLOBAL (1 min) -> CIDADES (20s cada)
// ==========================================
let indexCidadeAtual = -1; 
let topCidadesLista = [];

async function varreduraDashboard() {
    try {
        while(true) {
            let tempoEspera = 60000; 
            let url = '/api/kpis';
            let cidadeFoco = null;

            if (indexCidadeAtual !== -1 && topCidadesLista.length > 0) {
                cidadeFoco = topCidadesLista[indexCidadeAtual];
                url = `/api/kpis?cidade=${encodeURIComponent(cidadeFoco)}`;
                tempoEspera = 20000; 
            }

            const resposta = await fetch(url);
            const dados = await resposta.json();

            if (indexCidadeAtual === -1 && dados.cidades) {
                topCidadesLista = dados.cidades.map(c => c.cidade);
            }

            animateValue('kpi-entregas', dados.kpis.quantidade_entregas);
            animateValue('kpi-entregues', dados.kpis.entregues_hoje);
            animateValue('kpi-transito', dados.kpis.em_transito);
            animateValue('kpi-agendadas', dados.kpis.entregas_agendadas);

            chartBarra.data.labels = dados.cidades.map(u => u.cidade);
            chartBarra.data.datasets[0].data = dados.cidades.map(u => u.qtd);
            
            const corDestaque = '#00e5ff'; 
            const coresRastreadas = dados.cidades.map(u => {
                return (indexCidadeAtual !== -1 && u.cidade === cidadeFoco) ? corDestaque : gradienteBarra;
            });
            chartBarra.data.datasets[0].backgroundColor = coresRastreadas;
            chartBarra.update();

            const concluidas = dados.kpis.agendas_hoje_concluidas;
            const pendentes = Math.max(dados.kpis.total_agendas_hoje - concluidas, 0);
            if (dados.kpis.total_agendas_hoje === 0) {
                chartAgendamentos.data.datasets[0].data = [0, 1]; 
            } else {
                chartAgendamentos.data.datasets[0].data = [concluidas, pendentes];
            }
            chartAgendamentos.update();

            const nomesMeses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
            const mesAtual = new Date().getMonth(); 
            const labelsMeses = [];
            const dataEntregues = [];
            const dataTransito = [];

            for (let i = 0; i <= mesAtual; i++) {
                labelsMeses.push(nomesMeses[i]);
                const registroMes = dados.linha_tempo.find(r => parseInt(r.mes_num) === (i + 1));
                dataEntregues.push(registroMes ? registroMes.qtd_entregue : 0);
                dataTransito.push(registroMes ? registroMes.qtd_transito : 0);
            }
            chartTimeline.data.labels = labelsMeses;
            chartTimeline.data.datasets[0].data = dataEntregues;
            chartTimeline.data.datasets[1].data = dataTransito;
            chartTimeline.update();

            atualizarMapa(dados.locais);

            const rotuloDestino = (indexCidadeAtual === -1) ? "VISÃO GLOBAL" : cidadeFoco.toUpperCase();

            document.getElementById('ticker-text-1').innerHTML = 
                `<span style="display:inline-block; transform: scaleX(-1);">✈</span>&nbsp;&nbsp;&nbsp; ` +
                `DESTINO: ${rotuloDestino} &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; ` +
                `QUANTIDADE DE ENTREGAS: ${dados.kpis.quantidade_entregas.toLocaleString('pt-BR')} &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; ` +
                `EM TRÂNSITO: ${dados.kpis.em_transito.toLocaleString('pt-BR')} &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; ` +
                `AGENDAS: ${dados.kpis.entregas_agendadas.toLocaleString('pt-BR')} &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; ` +
                `AGENDAS HOJE: ${dados.kpis.total_agendas_hoje.toLocaleString('pt-BR')} &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; ` +
                `ENTREGUES HOJE: ${dados.kpis.entregues_hoje.toLocaleString('pt-BR')}`;
const terminal = document.getElementById('terminal-feed');
            
            // Textos menores para caber perfeitamente no Card DESTINO
            terminal.innerHTML = `
                <div style="margin-bottom: 5px; animation: fadeInTerminal 0.3s forwards; display: flex; align-items: center; justify-content: center; gap: 8px;">
                    <span style="font-size: 0.8rem; color: #8da2c0; text-transform: uppercase;">ROTA EM EXIBIÇÃO:</span>
                    <span style="font-size: 1.3rem; font-weight: 800; color: #00e5ff; letter-spacing: 2px; text-shadow: 0 0 10px rgba(0, 229, 255, 0.8);">${rotuloDestino}</span>
                    <span style="display: inline-block; width: 8px; height: 8px; background-color: #ff3333; border-radius: 50%; box-shadow: 0 0 8px #ff3333; animation: piscarLive 1.5s infinite;" title="Conexão Ativa"></span>
                </div>
                <div style="font-size: 0.75rem; color: #e0e6ed; animation: fadeInTerminal 0.6s forwards; background: rgba(0, 0, 0, 0.3); padding: 4px 15px; border-radius: 15px;">
                    AGENDAS HOJE: <span style="color: #ff8c00; font-weight: bold; font-size: 0.95rem;">${dados.kpis.total_agendas_hoje.toLocaleString('pt-BR')}</span> &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; 
                    ENTREGUES HOJE: <span style="color: #00ff9d; font-weight: bold; font-size: 0.95rem;">${dados.kpis.entregues_hoje.toLocaleString('pt-BR')}</span>
                </div>
            `;

            await new Promise(resolve => setTimeout(resolve, tempoEspera));
            
            indexCidadeAtual++;
            if (indexCidadeAtual >= topCidadesLista.length) {
                indexCidadeAtual = -1; 
            }
        }
    } catch (erro) {
        console.error("Erro no Loop do Dashboard: ", erro);
        setTimeout(varreduraDashboard, 10000); 
    }
}

// Inicialização com atraso de meio segundo para o mapa carregar a div corretamente
setTimeout(() => { 
    map.invalidateSize(); 
    varreduraDashboard(); 
}, 500);