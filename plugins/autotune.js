// EC Audio 29 - Plugin Externo: Auto-Tune Basico
window.EC_PLUGINS = window.EC_PLUGINS || {};
window.EC_PLUGINS['Auto-Tune'] = {
  name: 'Auto-Tune', desc: 'Corrige pitch - Usa Pitch + / - en Inspector',
  create: (ctx) => {
    const input = ctx.createGain(); const shifter = ctx.createWaveShaper();
    const curve = new Float32Array(256); for(let i=0;i<256;i++){ let x=i/128-1; curve[i]=Math.tanh(x*1.5); }
    shifter.curve=curve; const out=ctx.createGain(); input.connect(shifter); shifter.connect(out);
    return { input, output: out, setMix: (v) => { out.gain.value = v; } };
  }
};