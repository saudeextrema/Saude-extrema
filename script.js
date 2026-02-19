// SUA CHAVE PIX AQUI
let chavePix = "SUA-CHAVE-PIX-AQUI";

function comprar(){

mostrarPix();

}

function mostrarPix(){

let modal = document.createElement("div");

modal.className="modal";

modal.style.display="flex";

modal.innerHTML=`

<div class="modal-content">

<h2>Pagamento via Pix</h2>

<p>Copie a chave abaixo:</p>

<div class="pix-chave" id="pixChave">
${chavePix}
</div>

<button onclick="copiarPix()" class="pix-btn">
Copiar chave Pix
</button>

<button onclick="mercadoPago()" class="mp-btn">
Pagar com Mercado Pago
</button>

<button onclick="fecharPix()" class="btn mt">
Fechar
</button>

</div>

`;

document.body.appendChild(modal);

}

function copiarPix(){

let texto = document.getElementById("pixChave").innerText;

navigator.clipboard.writeText(texto);

alert("Chave Pix copiada!");

}

function fecharPix(){

document.querySelector(".modal").remove();

}

function mercadoPago(){

window.location.href="https://mpago.la/SEU-LINK";

}

function logar(){

let user = document.getElementById("usuario").value;

let senha = document.getElementById("senha").value;

if(user==="admin" && senha==="123"){

localStorage.setItem("logado","sim");

window.location.href="membros.html";

}else{

alert("Login inválido");

}

}