const input = document.getElementById("koule");
const bouton = document.getElementById("change");

bouton.addEventListener("click", function(){
    document.body.style.backgroundColor = input.value.trim();
});