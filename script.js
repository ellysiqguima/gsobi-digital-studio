
/* =========================================
   GSOBI DIGITAL STUDIO
   JavaScript principal
========================================= */


/* =========================================
   1. MENU DE NAVEGAÇÃO MOBILE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("navigation");
const menuIcon = menuToggle?.querySelector("i");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            currentLanguage === "pt"
                ? (isOpen ? "Fechar menu" : "Abrir menu")
                : (isOpen ? "Close menu" : "Open menu")
        );

        if (menuIcon) {
            menuIcon.classList.toggle("fa-bars", !isOpen);
            menuIcon.classList.toggle("fa-xmark", isOpen);
        }

    });

}


/* =========================================
   2. FECHAR MENU AO CLICAR NUM LINK
========================================= */

const navigationItems = document.querySelectorAll(".navigation a");

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        if (!navLinks || !menuToggle) return;

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            currentLanguage === "pt" ? "Abrir menu" : "Open menu"
        );

        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }

    });

});


/* =========================================
   3. SISTEMA DE IDIOMAS
========================================= */

const languageToggle = document.getElementById("language-toggle");

let currentLanguage = "pt";


function changeLanguage(language) {

    currentLanguage = language;

    // Atualizar idioma do documento
    document.documentElement.lang = language;

    if (menuToggle) {
        const isMenuOpen = menuToggle.getAttribute("aria-expanded") === "true";
        const menuLabel = language === "pt"
            ? (isMenuOpen ? "Fechar menu" : "Abrir menu")
            : (isMenuOpen ? "Close menu" : "Open menu");

        menuToggle.setAttribute("aria-label", menuLabel);
    }

    // Atualizar todos os elementos traduzíveis
    const translatedElements = document.querySelectorAll("[data-pt][data-en]");

    translatedElements.forEach(element => {

        const translation = element.getAttribute(`data-${language}`);

        if (translation !== null) {
            element.textContent = translation;
        }

    });

    // Atualizar texto do botão
    if (languageToggle) {

        languageToggle.textContent =
            language === "pt" ? "EN" : "PT";

        languageToggle.setAttribute(
            "aria-label",
            language === "pt"
                ? "Mudar para inglês"
                : "Change to Portuguese"
        );

    }

}


// Evento do botão de idioma
if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        const newLanguage =
            currentLanguage === "pt" ? "en" : "pt";

        changeLanguage(newLanguage);

    });

}


/* =========================================
   4. ANO AUTOMÁTICO NO FOOTER
========================================= */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   5. FECHAR MENU AO CLICAR FORA
========================================= */

document.addEventListener("click", event => {

    if (!navLinks || !menuToggle) return;

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            currentLanguage === "pt" ? "Abrir menu" : "Open menu"
        );

        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }

    }

});


/* =========================================
   6. FECHAR MENU AO REDIMENSIONAR
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 768 && navLinks && menuToggle) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            currentLanguage === "pt" ? "Abrir menu" : "Open menu"
        );

        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }

    }

});


/* =========================================
   7. INICIALIZAÇÃO
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    changeLanguage("pt");

    console.log("GSOBI Digital Studio - Website iniciado!");

});
