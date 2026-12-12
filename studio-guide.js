(() => {
  const store = !!document.getElementById('root');
  const paths = [
    ['discount-check/', 'Pricing', 'Precios', 'How much margin survives a discount?', '¿Qué margen queda tras un descuento?', 'A $22 sale with $18 in costs leaves $4 before other expenses.', 'Una venta de $22 con costos de $18 deja $4 antes de otros gastos.', 'Batch edition', 'Edición por lotes', 'https://payhip.com/b/TyV7b', 49],
    ['chargeback-proof/', 'Disputes', 'Disputas', 'What evidence is missing?', '¿Qué pruebas faltan?', 'Start with a sample dispute. Compare the order, delivery and refund dates.', 'Compara las fechas del pedido, la entrega y el reembolso en una disputa ficticia.', 'Defense Desk', 'Panel de defensa', 'https://buy.stripe.com/8x28wR5Nw1zl89Ya9b9bO0a', 49],
    ['freight-roi/', 'Freight', 'Carga', 'How long does manual entry take?', '¿Cuánto tarda la captura manual?', '600 invoices at four minutes each take 40 hours. Test your own assumptions before considering a pilot.', '600 facturas a cuatro minutos cada una requieren 40 horas. Comprueba tus supuestos antes del piloto.', 'Pilot details', 'Detalles del piloto', 'freight-roi/#pilot', 1500]
  ];
  const panel = document.createElement('section');
  panel.className = 'sl-guide';
  panel.innerHTML = `<div class="sl-top"><strong></strong><div class="sl-options"></div></div>
    <div class="sl-summary"><div><h2></h2><p></p></div><div class="sl-links"><a></a><a></a></div></div>
    <div class="sl-note"></div>`;
  const one = s => panel.querySelector(s);
  const local = path => (store ? '../' : '') + path;
  let choice = 0;
  const options = paths.map((row,i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.onclick = () => { choice = i; render(); };
    one('.sl-options').append(b);
    return b;
  });
  function render() {
    const lang = document.documentElement.lang;
    const es = lang === 'es' ? 1 : 0;
    panel.hidden = lang === 'ar';
    panel.lang = es ? 'es' : 'en';
    const item = paths[choice];
    one('strong').textContent = es ? 'Prueba en 60 segundos' : 'Try it in 60 seconds';
    options.forEach((b,i) => {
      b.textContent = paths[i][1+es];
      b.setAttribute('aria-pressed', String(i===choice));
    });
    one('h2').textContent = item[3+es];
    one('p').textContent = item[5+es];
    const [demo, offer] = panel.querySelectorAll('a');
    demo.href = local(item[0]) + (es && choice === 0 ? '?lang=es' : '');
    demo.textContent = es ? 'Abrir demo gratuita →' : 'Open free demo →';
    offer.href = choice === 2 ? local(item[9]) : item[9];
    offer.textContent = item[7+es] + ' · US$' + item[10].toLocaleString('en-US');
    const note = one('.sl-note');
    note.textContent = es ? 'Usa datos ficticios. Este selector funciona en tu navegador. ' : 'Use sample data. This selector runs in your browser. ';
    if (choice === 1) {
      const pilot = document.createElement('a');
      pilot.href = local('chargeback/');
      pilot.textContent = es ? 'Comparar servicios de US$125 y US$490 →' : 'Compare $125 and $490 services →';
      note.append(pilot);
    }
  }
  function mount() {
    const anchor = store ? document.querySelector('#store-title')?.closest('section') : document.querySelector('.hero');
    if (anchor && !panel.isConnected) { anchor.after(panel); render(); }
  }
  if (store) new MutationObserver(mount).observe(document.getElementById('root'), {subtree:true,childList:true});
  new MutationObserver(render).observe(document.documentElement, {attributes:true,attributeFilter:['lang']});
  mount();
})();
