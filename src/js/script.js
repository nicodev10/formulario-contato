const formulario = document.querySelector(".formulario");

formulario.addEventListener("submit", function (e) {

    e.preventDefault();

    const campos = formulario.querySelectorAll("input, textarea");

    campos.forEach((campo) => {

        const erro = campo.parentElement.querySelector(".erro");

        if (campo.value.trim() === "") {

            campo.classList.add("erro-borda");
            campo.classList.remove("correto");

            erro.style.display = "block";

        }
        else {

            campo.classList.remove("erro-borda");
            campo.classList.add("correto");

            erro.style.display = "none";
        }

    });

});
