const calculadoraService = require('./service/calculadora/calculadoraService.js');
const contadorService = require('./service/contador/contadorService.js');
const estiloService = require('./service/loja-musica/estiloService.js');
const artistaService = require('./service/loja-musica/artistaService.js');
const gravadoraService = require('./service/loja-musica/gravadoraService.js');
const discoService = require('./service/loja-musica/discoService.js');
const musicaService = require('./service/loja-musica/musicaService.js');
const vinculosService = require('./service/loja-musica/vinculosService.js');
const path = require('node:path')
const { app, BrowserWindow, ipcMain } = require('electron')

console.log('Estou executando no node!');

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
        preload: path.join(__dirname, "preload.js")
    }
  })

  // como criamos a pasta src, não é possivel referenciar por string o caminho
  // win.loadFile('./view/index.html')
  // deve ser feito o resolve para o node pegar o caminho completo no S.O
  console.log(path.resolve('src/view/index.html'))
  win.loadFile(path.resolve('src/view/index.html'))
}

const createIpcMain = () => {
  
  ipcMain.handle("calculadora:executar", (event, dados) => calculadoraService.executar(dados))
  
  ipcMain.handle("contador:incrementar", () => contadorService.incrementar())

  ipcMain.handle("contador:pegarValor", () => contadorService.pegarValor())
  
  ipcMain.handle("lojaMusica:estilo:criar", (event, descricao) => estiloService.criar(descricao))

  ipcMain.handle("lojaMusica:estilo:listar", () => estiloService.listar())

  ipcMain.handle("lojaMusica:estilo:editar", (event, id, descricao) => estiloService.editar(id, descricao))
  
  ipcMain.handle("lojaMusica:estilo:excluir", (event, id) => estiloService.excluir(id))


  ipcMain.handle("lojaMusica:artista:criar", (event, nome) => artistaService.criar(nome))

  ipcMain.handle("lojaMusica:artista:listar", () => artistaService.listar())

  ipcMain.handle("lojaMusica:artista:editar", (event, id, nome) => artistaService.editar(id, nome))

  ipcMain.handle("lojaMusica:artista:excluir", (event, id) => artistaService.excluir(id))


  ipcMain.handle("lojaMusica:gravadora:criar", (event, nome) => gravadoraService.criar(nome))

  ipcMain.handle("lojaMusica:gravadora:listar", () => gravadoraService.listar())
  
  ipcMain.handle("lojaMusica:gravadora:editar", (event, id, nome) => gravadoraService.editar(id, nome))

  ipcMain.handle("lojaMusica:gravadora:excluir", (event, id) => gravadoraService.excluir(id))
  

  ipcMain.handle("lojaMusica:disco:criar", (event, nome, dataLancamento, gravadora) => discoService.criar(nome, dataLancamento, gravadora))

  ipcMain.handle("lojaMusica:disco:listar", () => discoService.listar())
  
  ipcMain.handle("lojaMusica:disco:editar", (event, id, nome, dataLancamento, gravadora) => discoService.editar(id, nome, dataLancamento, gravadora))

  ipcMain.handle("lojaMusica:disco:excluir", (event, id) => discoService.excluir(id))


  ipcMain.handle("lojaMusica:musica:criar", (event, nome, duracao, dataLancamento, estilo) => musicaService.criar(nome, duracao, dataLancamento, estilo))

  ipcMain.handle("lojaMusica:musica:listar", () => musicaService.listar())
  
  ipcMain.handle("lojaMusica:musica:editar", (event, id, nome, duracao, dataLancamento, estilo) => musicaService.editar(id, nome, duracao, dataLancamento, estilo))
  
  ipcMain.handle("lojaMusica:musica:excluir", (event, id) => musicaService.excluir(id))

  
  ipcMain.handle("lojaMusica:vinculos:criar", (event, disco_id, artista_id) => vinculosService.criar(disco_id, artista_id))
  
}

// Inicializa o App Electron
app.whenReady()
  .then(() => {
    // E quando estiver pronto, registra as funções de backend e cria a janela do front
    console.log('App Electron iniciado!')
    createIpcMain()
    createWindow()
  })

