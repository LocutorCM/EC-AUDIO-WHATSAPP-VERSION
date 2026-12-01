// EC Audio 29 - Plugin Externo: Reverb Vocal
// Para crear el tuyo copia este archivo y cambia el nombre
window.EC_PLUGINS = window.EC_PLUGINS || {};
window.EC_PLUGINS['Reverb Vocal'] = {
  name: 'Reverb Vocal', desc: 'Reverb para voz - Delay + Feedback',
  create: (ctx) => {
    const input = ctx.createGain(); const delay = ctx.createDelay(1.0); delay.delayTime.value = 0.25;
    const fb = ctx.createGain(); fb.gain.value = 0.35;
    const wet = ctx.createGain(); wet.gain.value = 0.35;
    const dry = ctx.createGain(); dry.gain.value = 0.8;
    input.connect(dry); input.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet);
    const out = ctx.createGain(); dry.connect(out); wet.connect(out);
    return { input, output: out, setMix: (v) => { wet.gain.value = v; } };
  }
};