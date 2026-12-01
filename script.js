
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav");

    if (!menuToggle || !nav) return;

    // ABRIR E FECHAR MENU
    menuToggle.addEventListener("click", function () {

        const aberto = nav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", aberto);

        menuToggle.setAttribute(
            "aria-label",
            aberto ? "Fechar menu" : "Abrir menu"
        );

        menuToggle.textContent = aberto ? "✕" : "☰";

    });


    // FECHAR MENU AO CLICAR NOS LINKS
    document.querySelectorAll(".nav a").forEach(link => {

        link.addEventListener("click", function () {

            nav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Abrir menu");

            menuToggle.textContent = "☰";

        });

    });

});
