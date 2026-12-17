const menuDugmesi = document.getElementById("menu-dugmesi");

if (menuDugmesi) {
    menuDugmesi.addEventListener("click", function () {

        if (window.innerWidth <= 768) {
            document.body.classList.toggle("menu-acik");
        } else {
            document.body.classList.toggle("menu-kapali");
        }

    });
}

const sifreGoster = document.getElementById("sifre-goster");
const sifre = document.getElementById("sifre");

if (sifreGoster && sifre) {

    sifreGoster.addEventListener("click", function () {

        const simge = sifreGoster.querySelector("i");

        if (sifre.type === "password") {

            sifre.type = "text";
            simge.className = "bi bi-eye-slash";

        } else {

            sifre.type = "password";
            simge.className = "bi bi-eye";

        }

    });

}