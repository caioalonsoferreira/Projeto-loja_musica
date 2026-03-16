const formCreate = document.getElementById('criar-musica')
const formUpdate = document.getElementById('editar-musica')
const formDelete = document.getElementById('remover-musica')

const listaMusicas = document.getElementById('lista-musicas')
const btnListarMusicas = document.getElementById('btnListarMusicas')


function mostrarMusicas(musicas) {
    listaMusicas.innerHTML = ''

    for (let i = 0; i < musicas.length; i++) {
        listaMusicas.innerHTML =
            'Id: ' + musicas[i].musica_id +
            ' | Nome: ' + musicas[i].nome_musica +
            ' | Duração: ' + musicas[i].duracao +
            ' | Lançamento: ' + musicas[i].data_lancamento +
            ' | Estilo: ' + musicas[i].nome_estilo +
            '<br>' + listaMusicas.innerHTML
    }
}


// CRIAR
if (formCreate) {
    formCreate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputNome = formCreate.querySelector('[name="nomeMusica"]')
        const inputDuracao = formCreate.querySelector('[name="duracaoMusica"]')
        const inputData = formCreate.querySelector('[name="dataMusica"]')
        const inputEstilo = formCreate.querySelector('[name="estiloMusica"]')

        await window.lojaMusica.musica.criar(
            inputNome.value,
            inputDuracao.value,
            inputData.value,
            inputEstilo.value
        )

        location.assign('vinculos.html')
    })
}


// EDITAR
if (formUpdate) {
    formUpdate.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formUpdate.querySelector('[name="idMusica"]')
        const inputNome = formUpdate.querySelector('[name="novoNomeMusica"]')
        const inputDuracao = formUpdate.querySelector('[name="novaDuracaoMusica"]')
        const inputData = formUpdate.querySelector('[name="novaDataMusica"]')
        const inputEstilo = formUpdate.querySelector('[name="novoEstiloMusica"]')

        await window.lojaMusica.musica.editar(
            inputId.value,
            inputNome.value,
            inputDuracao.value,
            inputData.value,
            inputEstilo.value
        )

        const musicas = await window.lojaMusica.musica.listar()
        mostrarMusicas(musicas)
    })
}


// EXCLUIR
if (formDelete) {
    formDelete.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputId = formDelete.querySelector('[name="removerMusicaId"]')

        await window.lojaMusica.musica.excluir(inputId.value)

        const musicas = await window.lojaMusica.musica.listar()
        mostrarMusicas(musicas)
    })
}


// LISTAR
if (btnListarMusicas) {
    btnListarMusicas.addEventListener('click', async () => {

        const musicas = await window.lojaMusica.musica.listar()

        console.log(musicas)

        mostrarMusicas(musicas)
    })
}