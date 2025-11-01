const form = document.querySelector (".fale-conosco")
const background = document.querySelector (".background_formulario")

function mostrarForm(){
    form.style.left =  "50%"
    form.style.transform = "translateX(-50%)"
    background.style.visibility = "visible"
}

function esconderForm(){
    form.style.left =  "-320px"
    form.style.transform = "translateX(0)"
    background.style.visibility = "hidden"
}