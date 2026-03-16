const formCreate = document.getElementById('criar-disco')
const formUpdate = document.getElementById('editar-disco')
const formDelete = document.getElementById('remover-disco')

const listaDiscos = document.getElementById('lista-discos')
const btnListarDiscos = document.getElementById('btnListarDiscos')


function mostrarDiscos(discos) {
    listaDiscos.innerHTML = ''

    for (let i = 0; i < discos.length; i++) {
        listaDiscos.innerHTML =
            'Id: ' + discos[i].disco_id +
            ' | Nome: ' + discos[i].nome_disco +
            ' | Lançamento: ' + discos[i].data_lancamento +
            ' | Gravadora: ' + discos[i].nome_gravadora +
            '<br>' + listaDiscos.innerHTML
    }
}


// CRIAR
if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputNome = formCreate.querySelector('[name="nomeDisco"]')
        const inputData = formCreate.querySelector('[name="dataDisco"]')
        const inputGravadora = formCreate.querySelector('[name="gravadoraDisco"]')

        await window.lojaMusica.disco.criar(
            inputNome.value,
            inputData.value,
            inputGravadora.value
        )

        const discos = await window.lojaMusica.disco.listar()
        mostrarDiscos(discos)
    })
}


// EDITAR
if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formUpdate.querySelector('[name="idDisco"]')
        const inputNome = formUpdate.querySelector('[name="novoNomeDisco"]')
        const inputData = formUpdate.querySelector('[name="novaDataDisco"]')
        const inputGravadora = formUpdate.querySelector('[name="novaGravadoraDisco"]')

        await window.lojaMusica.disco.editar(
            inputId.value,
            inputNome.value,
            inputData.value,
            inputGravadora.value
        )

        const discos = await window.lojaMusica.disco.listar()
        mostrarDiscos(discos)
    })
}


// EXCLUIR
if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formDelete.querySelector('[name="removerDiscoId"]')

        await window.lojaMusica.disco.excluir(inputId.value)

        const discos = await window.lojaMusica.disco.listar()
        mostrarDiscos(discos)
    })
}


// LISTAR
if (btnListarDiscos) {
    btnListarDiscos.addEventListener('click', async () => {
        const discos = await window.lojaMusica.disco.listar()
        console.log(discos)
        mostrarDiscos(discos)
    })
}