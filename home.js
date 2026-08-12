//Criando uma lista de nomes 
const listaCel =["Samsung","Motorola","IPhone","Nokia"]

//lista => map=> (funcao que mapeia a lista) => açao que computador vai realizar cada nome
listaCel.map( (Item)=>{
    document.getElementById("master").innerHTML += `
    
    <div class="produto">
    <img id="imgProduto" src= "Celular.webp">
    <p>${Item}</p>

    <button>Comprar</button>
    </div>
    
    `;


})