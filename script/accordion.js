console.log('Cargando Accordion de viajes...');

const dataAccordion = [
{
  title: "¿Qué es Travel Adventures?",
  desc: "Es una página donde puedes descubrir destinos turísticos increíbles alrededor del mundo,te ayudaremos a vivir experiencias unicas inolvidable justos disfrutaresmos cada momento de la vidad ."
},
{
  title: "¿Qué necesito para viajar?",
  desc: "Además de un pasaporte, dinero y una buena planificación, necesitas entusiasmo, curiosidad y el deseo de vivir nuevas aventuras. Cada viaje es una oportunidad para descubrir paisajes increíbles, conocer personas especiales, crear recuerdos únicos y disfrutar cada instante como una experiencia que te acompañará para siempre."
},
{
  title: "¿Cuál es el mejor momento para viajar?",
  desc: "Depende del destino, pero muchas personas viajan en temporada baja para ahorrar dinero,sinembargo el momento exacto lo decides tu ,planealo ,hozlo no te quedes con las ganas de vivir cada momento con muchos tecuerdos,recuerda el mejor mpmento se planea con anelos y amor ."
},
{
  title: "¿Cómo puedo ahorrar en un viaje?",
  desc: "Reservando con tiempo, buscando ofertas y comparando precios de vuelos y hoteles."
}
];


(function () {

  let ACCORDION = {

    init: function () {
      let _self = this;
      this.insertData(_self);
      this.eventHandler(_self);
    },

    eventHandler: function (_self) {
      let arrayRefs = document.querySelectorAll('.accordion-title');

      for (let x = 0; x < arrayRefs.length; x++) {
        arrayRefs[x].addEventListener('click', function (event) {
          _self.showTab(event.target);
        });
      }
    },

    showTab: function (refItem) {
      const currentItem = refItem.parentElement;
      const activeTab = document.querySelector('.tab-active');

      if (activeTab && activeTab !== currentItem) {
        activeTab.classList.remove('tab-active');
      }

      currentItem.classList.toggle('tab-active');
    },

    insertData: function (_self) {
      const container = document.querySelector('.main-accordion-container');

      if (!container) return;

      dataAccordion.forEach(function (item, index) {
        container.insertAdjacentHTML(
          'beforeend',
          _self.tplAccordionItem(item, index)
        );
      });
    },

    tplAccordionItem: function (item, index) {
      return `
        <div class="accordion-item ${index === 0 ? 'tab-active' : ''}">
          <p class="accordion-title">${item.title}</p>
          <p class="accordion-desc">${item.desc}</p>
        </div>
      `;
    }

  };

  ACCORDION.init();

})();