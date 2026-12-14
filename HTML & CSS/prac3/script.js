function toggleMenu(menuId, element) {
    const menu = document.getElementById(menuId);
    const arrow = element.querySelector(".arrow");
    const isOpen = menu.style.display === "block";

    menu.style.display = isOpen ? "none" : "block";
    arrow.textContent = isOpen ? "▼" : "▲";
}