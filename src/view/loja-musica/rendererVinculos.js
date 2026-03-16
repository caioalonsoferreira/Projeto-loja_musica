const formVinculo = document.getElementById('criar-vinculo')

const listaDiscos = document.getElementById('listaDiscos')
const listaArtistas = document.getElementById('listaArtistas')

const btnMostrarDiscos = document.getElementById('btnMostrarDiscos')
const btnMostrarArtistas = document.getElementById('btnMostrarArtistas')

if (formVinculo) {
    formVinculo.addEventListener('submit', async (event) => {
        event.preventDefault()

        const inputDisco = formVinculo.querySelector('[name="idDisco"]')
        const inputInterprete = formVinculo.querySelector('[name="idInterprete"]')
        const inputCompositor = formVinculo.querySelector('[name="idCompositor"]')

        await window.lojaMusica.vinculos.criar(
            inputDisco.value,
            inputInterprete.value,
            inputCompositor.value
        )

        location.assign('musica.html')
    })
}


btnMostrarDiscos.addEventListener('click', async () => {

    listaDiscos.innerHTML = ''

    const discos = await window.lojaMusica.disco.listar()

    console.log(discos)

    for (let i = 0; i < discos.length; i++) {
        listaDiscos.innerHTML =
            'Id: ' + discos[i].musica_id +
            ' | Nome: ' + discos[i].nome_musica +
            ' | Duração: ' + discos[i].duracao +
            ' | Lançamento: ' + discos[i].data_lancamento +
            ' | Estilo: ' + discos[i].nome_estilo +
            '<br>' + listaDiscos.innerHTML
    }

})


btnMostrarArtistas.addEventListener('click', async () => {

    listaArtistas.innerHTML = ''

    const artistas = await window.lojaMusica.artista.listar()

    console.log(artistas)

    for (let i = 0; i < artistas.length; i++) {
        listaArtistas.innerHTML =
            'Id: ' + artistas[i].musica_id +
            ' | Nome: ' + artistas[i].nome_musica +
            ' | Duração: ' + artistas[i].duracao +
            ' | Lançamento: ' + artistas[i].data_lancamento +
            ' | Estilo: ' + artistas[i].nome_estilo +
            '<br>' + listaArtistas.innerHTML
    }

})