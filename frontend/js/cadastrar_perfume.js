let resposta = document.getElementById('resposta')
let cad_Perfume = document.getElementById('cad_Perfume')

cad_Perfume.addEventListener('click',(e)=>{
    e.preventDefault()

    const perfume = {
        fragrancia: document.getElementById('fragrancia').value,
        volume: Number(document.getElementById('volume').value),
        quantidade: Number(document.getElementById('quantidade').value),
        preco: Number(document.getElementById('preco').value),
        idUsuario: Number(document.getElementById('idUsuario').value),
    }

    fetch(`http://localhost:3000/perfume`,{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
    body: JSON.stringify(perfume)
})
.then(res => res.json())
.then(dados =>{

    resposta.innerHTML = ''
    resposta.innerHTML += `${dados.message}`
    resposta.innerHTML += `<br><br>`
})
.catch((err)=>{
    console.error('Não foi possivel cadastrar o Perfume',err)
     resposta.innerHTML = 'Não foi possivel cadastrar o Perfume<br><br>'
})
})