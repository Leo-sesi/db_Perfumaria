let resposta = document.getElementById('resposta')
let cad_Usuario = document.getElementById('cad_Usuario')

cad_Usuario.addEventListener('click',(e)=>{
    e.preventDefault()

    const valores = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        cpf: document.getElementById('cpf').value,
        telefone: document.getElementById('telefone').value,
    }
    
    fetch(`http://localhost:3000/usuario`,{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
    body: JSON.stringify(valores)
})
.then(res => res.json())
.then(dados =>{
    console.log(dados)

    resposta.innerHTML = ''
    resposta.innerHTML += `${dados.message}`
    resposta.innerHTML += `<br><br>`
})
.catch((err)=>{
    console.error('Não foi possivel cadastrar o Usuário',err)
     resposta.innerHTML = 'Não foi possivel cadastrar o Usuário<br><br>'
})
})