console.log("Hamburger Icon cargado correctamente");

(function () {

    const MAIN_OBJ = {

        init: function () {
            this.eventHandlers();
        },
        eventHandlers: function () {
            document.querySelector(".hamburger-icon")
                .addEventListener("click", function () {

                    document.querySelector(".menu-derecha")  .classList.toggle("menu-derecha-open");
                   
                });
        }

    };

    MAIN_OBJ.init();

})();