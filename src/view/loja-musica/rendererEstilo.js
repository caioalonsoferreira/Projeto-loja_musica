const formCreate = document.getElementById('criar-estilo')
const formUpdate = document.getElementById('editar-estilo')
const formDelete = document.getElementById('remover-estilo')

const listaEstilos = document.getElementById('lista-estilos')
const btnListarEstilos = document.getElementById('btnListarEstilos')


function mostrarEstilos(estilos) {
    listaEstilos.innerHTML = ''

    for (let i = 0; i < estilos.length; i++) {
        listaEstilos.innerHTML =
            'Id: ' + estilos[i].estilo_id +
            ' | Descrição: ' + estilos[i].descricao +
            '<br>' + listaEstilos.innerHTML
    }
}


// CRIAR
if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputDescricao = formCreate.querySelector('[name="descricaoEstilo"]')

        await window.lojaMusica.estilo.criar(inputDescricao.value)

        const estilos = await window.lojaMusica.estilo.listar()
        mostrarEstilos(estilos)
    })
}


// EDITAR
if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formUpdate.querySelector('[name="idEstilo"]')
        const inputDescricao = formUpdate.querySelector('[name="novaDescricaoEstilo"]')

        await window.lojaMusica.estilo.editar(inputId.value, inputDescricao.value)

        const estilos = await window.lojaMusica.estilo.listar()
        mostrarEstilos(estilos)
    })
}


// EXCLUIR
if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formDelete.querySelector('[name="removerEstiloId"]')

        await window.lojaMusica.estilo.excluir(inputId.value)

        const estilos = await window.lojaMusica.estilo.listar()
        mostrarEstilos(estilos)
    })
}


// LISTAR
if (btnListarEstilos) {
    btnListarEstilos.addEventListener('click', async () => {
        const estilos = await window.lojaMusica.estilo.listar()
        console.log(estilos)
        mostrarEstilos(estilos)
    })
}