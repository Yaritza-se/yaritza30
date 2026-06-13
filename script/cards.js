console.log("🔥 VIAJES Y AVENTURAS ");

const dataCards = [
{
  title: "COSTA RICA 🌊🏝🌞",
  url_image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  desc: "Playas, volcanes y naturaleza.",
  cta: "Ver más",
  link: "https://es.wikipedia.org/wiki/Costa_Rica"
},
{
  title: "México 🌮🍸",
  url_image: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80",
  desc: "Descubre su gastronomía, playas y antiguas civilizaciones.",
  cta: "Ver más",
  link: "https://es.wikipedia.org/wiki/M%C3%A9xico"
},
{
  title: "París🌷",
  url_image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
  desc: "La ciudad del amor.",
  cta: "Ver más",
  link: "https://es.wikipedia.org/wiki/Par%C3%ADs"
},
{
  title: "Japón🍂",
  url_image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
  desc: "Tecnología y cultura.",
  cta: "Ver más",
  link: "https://es.wikipedia.org/wiki/Jap%C3%B3n"
},
{
  title: "Italia🍃",
  url_image: "https://images.unsplash.com/photo-1525874684015-58379d421a52?auto=format&fit=crop&w=800&q=80",
  desc: "Explora Roma, Venecia y la rica cultura italiana.",
  cta: "Ver más",
  link: "https://es.wikipedia.org/wiki/Italia"
},
{
  title: "España",
  url_image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=800&q=80",
  desc: "Disfruta de ciudades históricas, gastronomía y tradiciones.",
  cta: "Ver más",
  link: "https://es.wikipedia.org/wiki/Espa%C3%B1a"
}


];


(function () {
  let CARD = {
    init: function () {
      //console.log('card module was loaded');
      let _self = this;

      //llamanos las funciones
      this.insertData(_self);
      //this.eventHandler(_self);
    },

    eventHandler: function (_self) {
      let arrayRefs = document.querySelectorAll('.accordion-title');

      for (let x = 0; x < arrayRefs.length; x++) {
        arrayRefs[x].addEventListener('click', function (event) {
          console.log('event', event);
          _self.showTab(event.target);
        });
      }
    },

   insertData: function (_self) {
  const container = document.querySelector('.card-list');

  if (!container) return;

  dataCards.map(function (item, index) {
    container.insertAdjacentHTML(
      'beforeend',
      _self.tplCardItem(item, index)
    );
  });
},

    tplCardItem: function (item, index) {
      return (`<div class='card-item' id="card-number-${index}">
            <img src="${item.url_image}"/>
            <div class="card-info">
              <p class='card-title'>${item.title}</p>
              <p class='card-desc'>${item.desc}</p>
              <div class="boton-cta">
              <a class='card-cta' target="blank" href="${item.link}">${item.cta}</a>
              </div>
            </div>
          </div>`)
    },
  }

  CARD.init();
})();