// EC Audio 29 - Plugin Externo: Delay / Eco
window.EC_PLUGINS = window.EC_PLUGINS || {};
window.EC_PLUGINS['Delay Eco'] = {
  name: 'Delay Eco', desc: 'Eco para coros - 0.35s',
  create: (ctx) => {
    const input = ctx.createGain(); const delay = ctx.createDelay(1.0); delay.delayTime.value = 0.35;
    const fb = ctx.createGain(); fb.gain.value = 0.3; const wet = ctx.createGain(); wet.gain.value = 0.4;
    input.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(wet);
    const out = ctx.createGain(); input.connect(out); wet.connect(out);
    return { input, output: out, setMix: (v) => { wet.gain.value = v; } };
  }
};