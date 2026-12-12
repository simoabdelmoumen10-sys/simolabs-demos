(() => {
  const cards = [...document.querySelectorAll('article.card')];
  const language = document.querySelector('#locale');
  const filters = document.querySelector('#topics');
  const labels = [['All','Todo'],['Pricing','Precios'],['Operations','Operaciones'],['Creative','Creatividad'],['Planning','Planes']];
  const groups = {
    'market-rebook/':1,'brow-price-check/':1,'beauty-pro/':1,'discount-check/':1,'ad-spend-check/':1,
    'chargeback/':2,'chargeback-proof/':2,'freight-roi/':2,'whatsapp-alerts/':2,'contract-studio/':2,'compliance-audit/':2,'stockout-check/':2,
    'designtoken/':3,'bloom-fete/':3,'vault-100/':3,'freelancer/':4,'2027-planner/':4,'wealth-os/':4
  };
  const translation = [
    ['Disputas · US$49 / US$125 / US$490','Compara escenarios ficticios y revisa las opciones de servicio.','Abrir calculadora','Comprar panel (US$49)'],
    ['Excel · US$9','Compara ganancias por hora en dos ferias. El libro de Excel permite registrar hasta 30 eventos.','Probar calculadora','Ver libro de Excel'],
    ['Kit bilingüe','Calcula el beneficio del salón y explora formularios y reservas.','Probar herramienta','Consultar el kit'],
    ['Precios para salones','Comprueba cuánto queda después de los materiales y el tiempo de limpieza.','Calcular precio'],
    ['Planificación · US$19','Elige una tarea según tu energía y prepara una celebración.','Abrir agenda','Ver celebración'],
    ['Trabajo independiente','Organiza proyectos, contratos y facturas.','Probar demo','Ver edición individual (US$29)'],
    ['Diseño','Extrae colores y estilos para tus proyectos.','Explorar','Ver kit (US$19)'],
    ['Solo vista previa','Prueba las herramientas para eventos. Compra no disponible.','Abrir estudio','Ver catálogo'],
    ['100 herramientas','Explora calculadoras y agendas de diez categorías.','Abrir colección','Catálogo Gumroad'],
    ['Catálogo completo','Explora las herramientas y consulta las opciones de compra.','Ver tienda','Probar DesignToken']
  ];
  const titles = {
    'chargeback/':'Simulador de disputas', 'chargeback-proof/':'Pruebas para disputas',
    'freight-roi/':'Costos de gestión de carga', 'discount-check/':'Revisión de precios',
    'ad-spend-check/':'Gasto en publicidad', 'contract-studio/':'Estudio de contratos',
    'stockout-check/':'Control de existencias', 'whatsapp-alerts/':'Avisos por WhatsApp',
    'compliance-audit/':'Lista de privacidad', 'storefront/':'Tienda SimoLabs'
  };
  let active = 0;
  let es = false;
  const copy = new Map();
  function translate(el, spanish) {
    if (!copy.has(el)) copy.set(el,el.textContent);
    el.textContent = es ? spanish : copy.get(el);
  }
  const buttons = labels.map((pair,i) => {
    const btn=document.createElement('button');
    btn.className='btn btn-outline';
    btn.onclick=()=>{active=i; update();};
    filters.append(btn);
    return btn;
  });
  function update(){
    document.documentElement.lang=es?'es':'en';
    language.textContent=es?'English':'Español';
    language.lang=es?'en':'es';
    translate(document.querySelector('h1'),'Prueba una herramienta con datos de ejemplo');
    translate(document.querySelector('.hero p'),'Elige un problema y prueba una solución antes de comprar.');
    translate(document.querySelector('header a'),'Ver tienda');
    translate(document.querySelector('header a:nth-of-type(2)'),'Catálogo Gumroad');
    translate(document.querySelector('footer'),'SimoLabs · Herramientas para negocios independientes');
    buttons.forEach((b,i)=>{b.textContent=labels[i][+es];b.setAttribute('aria-pressed',String(active===i));});
    cards.forEach((card,i)=>{
      card.hidden=!!active && groups[card.querySelector('a').getAttribute('href')]!==active;
      const title = titles[card.querySelector('a').getAttribute('href')];
      if(title) translate(card.querySelector('h2'),title);
      const words=translation[i];
      if(words)card.querySelectorAll('.card-tag,p,a').forEach((el,j)=>translate(el,words[j]));
      else {
        translate(card.querySelector('.card-tag'),'Demo gratuita');
        translate(card.querySelector('p'),card.dataset.es);
        translate(card.querySelector('a'),'Probar demo');
      }
    });
    const n=cards.filter(c=>!c.hidden).length;
    document.querySelector('#shown').textContent=n+(es?' resultados':' results');
  }
  language.onclick=()=>{es=!es;update();};
  update();
})();
