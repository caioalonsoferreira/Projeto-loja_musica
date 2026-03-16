const formCreate = document.getElementById('criar-artista')
const formUpdate = document.getElementById('editar-artista')
const formDelete = document.getElementById('remover-artista')

const listaArtistas = document.getElementById('lista-artistas')
const btnListarArtistas = document.getElementById('btnListarArtistas')


function mostrarArtistas(artistas) {
    listaArtistas.innerHTML = ''

    for (let i = 0; i < artistas.length; i++) {
        listaArtistas.innerHTML =
            'Id: ' + artistas[i].artista_id +
            ' | Nome: ' + artistas[i].nome +
            '<br>' + listaArtistas.innerHTML
    }
}


// CRIAR
if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputNome = formCreate.querySelector('[name="nomeArtista"]')

        await window.lojaMusica.artista.criar(inputNome.value)

        const artistas = await window.lojaMusica.artista.listar()
        mostrarArtistas(artistas)
    })
}


// EDITAR
if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formUpdate.querySelector('[name="idArtista"]')
        const inputNome = formUpdate.querySelector('[name="novoNomeArtista"]')

        await window.lojaMusica.artista.editar(
            inputId.value,
            inputNome.value
        )

        const artistas = await window.lojaMusica.artista.listar()
        mostrarArtistas(artistas)
    })
}


// EXCLUIR
if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formDelete.querySelector('[name="removerArtistaId"]')

        await window.lojaMusica.artista.excluir(inputId.value)

        const artistas = await window.lojaMusica.artista.listar()
        mostrarArtistas(artistas)
    })
}


// LISTAR
if (btnListarArtistas) {
    btnListarArtistas.addEventListener('click', async () => {
        const artistas = await window.lojaMusica.artista.listar()
        console.log(artistas)
        mostrarArtistas(artistas)
    })
}