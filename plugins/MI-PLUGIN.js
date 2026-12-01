// PLANTILLA - Copia este archivo para crear TU plugin externo
// 1. Cambia el nombre entre comillas
// 2. Cambia el efecto dentro de create()
// 3. Guardalo como plugins/mi-plugin.js
// 4. En el programa: Mixer -> Cargar Plugin Externo -> Elige tu archivo
window.EC_PLUGINS = window.EC_PLUGINS || {};
window.EC_PLUGINS['Mi Plugin'] = {
  name: 'Mi Plugin', desc: 'Mi primer efecto - Cambia esto',
  create: (ctx) => {
    const input = ctx.createGain();
    const filter = ctx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=2000;
    const out = ctx.createGain();
    input.connect(filter); filter.connect(out);
    return { input, output: out, setMix: (v) => { filter.frequency.value = 500 + v*5000; } };
  }
};