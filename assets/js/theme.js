document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");

    if (!themeToggle) {
        return;
    }

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");

        localStorage.setItem(
            "darkMode",
            isDark ? "true" : "false"
        );

    });

    const savedTheme =
        localStorage.getItem("darkMode");

    if (savedTheme === "true") {
        document.body.classList.add("dark");
    }

});