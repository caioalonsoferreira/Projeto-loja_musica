const formCreate = document.getElementById('criar-gravadora')
const formUpdate = document.getElementById('editar-gravadora')
const formDelete = document.getElementById('remover-gravadora')

const listaGravadoras = document.getElementById('lista-gravadoras')
const btnListarGravadoras = document.getElementById('btnListarGravadoras')


function mostrarGravadoras(gravadoras) {
    listaGravadoras.innerHTML = ''

    for (let i = 0; i < gravadoras.length; i++) {
        listaGravadoras.innerHTML =
            'Id: ' + gravadoras[i].gravadora_id +
            ' | Nome: ' + gravadoras[i].nome +
            '<br>' + listaGravadoras.innerHTML
    }
}


// CRIAR
if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputNome = formCreate.querySelector('[name="nomeGravadora"]')

        await window.lojaMusica.gravadora.criar(inputNome.value)

        const gravadoras = await window.lojaMusica.gravadora.listar()
        mostrarGravadoras(gravadoras)
    })
}


// EDITAR
if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formUpdate.querySelector('[name="idGravadora"]')
        const inputNome = formUpdate.querySelector('[name="novoNomeGravadora"]')

        await window.lojaMusica.gravadora.editar(
            inputId.value,
            inputNome.value
        )

        const gravadoras = await window.lojaMusica.gravadora.listar()
        mostrarGravadoras(gravadoras)
    })
}


// EXCLUIR
if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formDelete.querySelector('[name="removerGravadoraId"]')

        await window.lojaMusica.gravadora.excluir(inputId.value)

        const gravadoras = await window.lojaMusica.gravadora.listar()
        mostrarGravadoras(gravadoras)
    })
}


// LISTAR
if (btnListarGravadoras) {
    btnListarGravadoras.addEventListener('click', async () => {

        const gravadoras = await window.lojaMusica.gravadora.listar()

        console.log(gravadoras)

        mostrarGravadoras(gravadoras)
    })
}