document.addEventListener("DOMContentLoaded", function() {
    const accordionItems = document.querySelectorAll(".accordion-item");

    accordionItems.forEach(item => {
        const button = item.querySelector("button");

        button.addEventListener("click", () => {
            const isExpanded = button.getAttribute("aria-expanded") === "true";

            // Collapse all items
            accordionItems.forEach(innerItem => {
                innerItem.querySelector("button").setAttribute("aria-expanded", "false");
                innerItem.querySelector(".accordion-content").style.maxHeight = null;
            });

            // If the clicked item was not already expanded, expand it
            if (!isExpanded) {
                button.setAttribute("aria-expanded", "true");
                const content = item.querySelector(".accordion-content");
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});