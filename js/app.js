// Nexus IoT — lógica e interações da aplicação.
const $ = s => document.querySelector(s);
let history = [], temp = 24, hum = 55, fan = false, light = false, paused = false, heat = 0, wasAlert = false;
function log(t) {
    const p = document.createElement('p');
    p.textContent = new Date().toLocaleTimeString('pt-BR') + ' · ' + t;
    $('#logs').prepend(p);
    while ($('#logs').children.length > 50)
        $('#logs').lastChild.remove();
}
function draw(id, key, color) {
    const c = $(id), x = c.getContext('2d'), w = c.width, h = c.height, a = history.slice(-40).map(v => v[key]);
    x.clearRect(0, 0, w, h);
    const lo = Math.floor(Math.min(...a) - 2), hi = Math.ceil(Math.max(...a) + 2);
    x.font = '12px system-ui';
    for (let i = 0; i < 5; i++) {
        const y = 20 + i * (h - 40) / 4;
        x.strokeStyle = '#25453b';
        x.beginPath();
        x.moveTo(40, y);
        x.lineTo(w - 10, y);
        x.stroke();
        x.fillStyle = '#a0bcb2';
        x.fillText((hi - i * (hi - lo) / 4).toFixed(1), 5, y + 4);
    }
    x.strokeStyle = color;
    x.lineWidth = 3;
    x.beginPath();
    a.forEach((v, i) => {
        const px = 40 + i * (w - 55) / Math.max(1, a.length - 1), py = 20 + (hi - v) / (hi - lo) * (h - 40);
        i ? x.lineTo(px, py) : x.moveTo(px, py);
        if (a.length === 1)
            x.lineTo(px + 2, py);
    });
    x.stroke();
}
function check() {
    const limit = Number($('#limit').value);
    if (!$('#limit').checkValidity() || !$('#limit').value) {
        $('#alert').textContent = 'Informe um limite entre 15 e 45 °C.';
        return;
    }
    const alert = temp >= limit;
    $('#alert').textContent = alert ? '⚠ Temperatura acima ou igual ao limite.' : '✓ Temperatura dentro do limite.';
    $('#alert').className = alert ? 'warning' : '';
    if (alert !== wasAlert)
        log(alert ? 'Alerta térmico acionado' : 'Temperatura normalizada');
    wasAlert = alert;
}
function tick() {
    if (paused)
        return;
    temp = Math.max(17, Math.min(42, temp + (24 - temp) * .08 + (Math.random() - .5) * .7 + (fan ? -.45 : 0) + (heat > 0 ? 1.2 : 0)));
    if (heat > 0)
        heat--;
    hum = Math.max(30, Math.min(85, hum + (55 - hum) * .08 + (Math.random() - .5) * 2));
    history.push({
        time: new Date().toISOString(), temp: +temp.toFixed(2), hum: +hum.toFixed(2)
    });
    if (history.length > 3600)
        history.shift();
    $('#temp').textContent = temp.toFixed(1) + ' °C';
    $('#hum').textContent = hum.toFixed(1) + ' %';
    draw('#tc', 'temp', '#34d399');
    draw('#hc', 'hum', '#60a5fa');
    check();
}
$('#fan').onclick = () => {
    fan = !fan;
    $('#fan').textContent = fan ? 'Ligada' : 'Desligada';
    log('Ventilação ' + (fan ? 'ligada' : 'desligada'));
};
$('#light').onclick = () => {
    light = !light;
    $('#light').textContent = light ? 'Ligada' : 'Desligada';
    log('Iluminação ' + (light ? 'ligada' : 'desligada'));
};
$('#pause').onclick = () => {
    paused = !paused;
    $('#pause').textContent = paused ? 'Retomar' : 'Pausar';
    log(paused ? 'Telemetria pausada' : 'Telemetria retomada');
};
$('#heat').onclick = () => {
    heat = 12;
    log('Aquecimento simulado solicitado');
};
$('#limit').oninput = check;
$('#export').onclick = () => {
    const csv = 'timestamp;temperatura_c;umidade_pct\n' + history.map(v => [v.time, v.temp.toFixed(2).replace('.', ','), v.hum.toFixed(2).replace('.', ',')].join(';')).join('\n');
    const url = URL.createObjectURL(new Blob(['\ufeff', csv], {
        type: 'text/csv;charset=utf-8'
    }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nexus-telemetria.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
};
log('Ambiente simulado iniciado');
tick();
setInterval(tick, 2000);
