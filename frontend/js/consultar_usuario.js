let resposta = document.getElementById('resposta')
let con_Usuario = document.getElementById('con_Usuario')

con_Usuario.addEventListener('click',(e)=>{
    e.preventDefault()

    const idUsuario = Number(document.getElementById('idUsuario').value)

    fetch(`http://localhost:3000/usuario/${idUsuario}`)
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `
            <div>
                <p><strong>Nome:</strong> ${dados.nome}</p>
                <p><strong>CPF:</strong> ${dados.cpf}</p>
                <p><strong>E-mail:</strong> ${dados.email}</p>
                <p><strong>Telefone:</strong> ${dados.telefone}</p>
                <br>
            </div>
        `
    })
    .catch((err) => {
        console.error('Erro ao consultar os dados', err)
        resposta.innerHTML = '<p>Erro ao conectar com o servidor.</p>'
    })
})
