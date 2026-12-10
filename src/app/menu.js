(function () {
    "use strict";

    var menu = document.getElementById("menu");

    if (!menu) {
        return;
    }

    var items = Array.prototype.slice.call(menu.querySelectorAll(".menu-item"));
    var toggles = items.map(function (item) {
        return item.querySelector(".menu-toggle");
    });

    function closeItem(item) {
        var toggle = item.querySelector(".menu-toggle");

        item.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
    }

    function closeAll(except) {
        items.forEach(function (item) {
            if (item !== except) {
                closeItem(item);
            }
        });
    }

    toggles.forEach(function (toggle) {
        toggle.addEventListener("click", function () {
            var item = toggle.closest(".menu-item");
            var isOpen = toggle.getAttribute("aria-expanded") === "true";

            closeAll(item);

            if (isOpen) {
                closeItem(item);
                return;
            }

            item.classList.add("is-open");
            toggle.setAttribute("aria-expanded", "true");
        });
    });

    menu.addEventListener("click", function (event) {
        if (event.target.closest(".submenu a")) {
            closeAll();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeAll();
        }
    });

    document.addEventListener("click", function (event) {
        if (!menu.contains(event.target)) {
            closeAll();
        }
    });
})();
