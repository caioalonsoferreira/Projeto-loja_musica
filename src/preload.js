/*
require - importar um módulo externo dentro deste arquivo,
    seja outro arquivo do projeto ou lib.

const - criar uma variavel que não terá seu valor alterado.

destructuring (desestruturação)
    const { variavel1, variavel2 } = { ... }

    const { contextBridge, ipcRenderer } = require("electron");
    mesma coisa que:
    const electron = require("electron");
*/
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("versao", {
    chrome: process.versions.chrome,
    node: process.versions.node,
    electron: process.versions.electron
});

contextBridge.exposeInMainWorld("contador", {
    incrementar: () => {
        return ipcRenderer.invoke("contador:incrementar")
    },
    zerar: () => {
        return ipcRenderer.invoke("contador:zerar")
    },
    pegarValor: () => {
        return ipcRenderer.invoke("contador:pegarValor")
    }
})

contextBridge.exposeInMainWorld("calculadora", {
    executar: (dados) => {
        console.log('>>> preload.js > calculadora.executar() ', dados)
        return ipcRenderer.invoke("calculadora:executar", dados)
    }
})

contextBridge.exposeInMainWorld("lojaMusica", {
    estilo: {
        criar: (descricao) => ipcRenderer.invoke("lojaMusica:estilo:criar", descricao),
        listar: () => ipcRenderer.invoke("lojaMusica:estilo:listar"),
        excluir: (id) => ipcRenderer.invoke("lojaMusica:estilo:excluir", id),
        editar: (id, descricao) => ipcRenderer.invoke("lojaMusica:estilo:editar", id, descricao),
    },
    artista: {
        criar: (nome) => ipcRenderer.invoke("lojaMusica:artista:criar", nome),
        listar: () => ipcRenderer.invoke("lojaMusica:artista:listar"),
        excluir: (id) => ipcRenderer.invoke("lojaMusica:artista:excluir", id),
        editar: (id, nome) => ipcRenderer.invoke("lojaMusica:artista:editar", id, nome),
    },
    gravadora: {
        criar: (nome) => ipcRenderer.invoke("lojaMusica:gravadora:criar", nome),
        listar: () => ipcRenderer.invoke("lojaMusica:gravadora:listar"),
        excluir: (id) => ipcRenderer.invoke("lojaMusica:gravadora:excluir", id),
        editar: (id, nome) => ipcRenderer.invoke("lojaMusica:gravadora:editar", id, nome),
    },
    disco: {
        criar: (nome, dataLancamento, gravadora) => ipcRenderer.invoke("lojaMusica:disco:criar", nome, dataLancamento, gravadora),
        listar: () => ipcRenderer.invoke("lojaMusica:disco:listar"),
        excluir: (id) => ipcRenderer.invoke("lojaMusica:disco:excluir", id),
        editar: (id, nome, dataLancamento, gravadora) => ipcRenderer.invoke("lojaMusica:disco:editar", id, nome, dataLancamento, gravadora),
    },
    musica: {
        criar: (nome, duracao, dataLancamento, estilo) => ipcRenderer.invoke("lojaMusica:musica:criar", nome, duracao, dataLancamento, estilo),
        listar: () => ipcRenderer.invoke("lojaMusica:musica:listar"),
        excluir: (id) => ipcRenderer.invoke("lojaMusica:musica:excluir", id),
        editar: (id, nome, duracao, dataLancamento, estilo) => ipcRenderer.invoke("lojaMusica:musica:editar", id, nome, duracao, dataLancamento, estilo),
    },
    vinculos: {
        criar: (disco_id, artista_id) => ipcRenderer.invoke("lojaMusica:vinculos:criar", disco_id, artista_id),
    }
}
)