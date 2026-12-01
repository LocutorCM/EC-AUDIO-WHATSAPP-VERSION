// EC Audio 29 - Plugin Externo: De-Esser - Quita las S fuertes
window.EC_PLUGINS = window.EC_PLUGINS || {};
window.EC_PLUGINS['De-Esser'] = {
  name: 'De-Esser', desc: 'Quita S y chasquidos - Filtro 6000Hz',
  create: (ctx) => {
    const input = ctx.createGain(); const filter = ctx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=6000; filter.Q.value=1;
    const out = ctx.createGain(); input.connect(filter); filter.connect(out);
    return { input, output: out, setMix: (v) => { filter.frequency.value = 4000 + v*4000; } };
  }
};