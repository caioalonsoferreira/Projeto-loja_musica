const db = require('../../../database/connection.js')

const criar = (nome) => {
    console.log('>>> lojaMusica:artista:criar > ', nome)
    db.run(`INSERT INTO artista (nome) VALUES (?);`, [nome]);
}

const listar = () => {
    console.log('>>> lojaMusica:artista:listar > ')

    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM artista;`, (erro, resposta) => {
        console.log(resposta)
        resolve(resposta)
      });
    })
}

const editar = (id, nome) => {
    console.log('>>> lojaMusica:artista:editar > ', id, nome)
    db.all(`UPDATE artista SET nome = (?) WHERE artista_id = (?);`, [nome, id])
}

const excluir = (id) => {
    console.log('>>> lojaMusica:artista:excluir > ', id)
    db.all(`DELETE FROM artista WHERE artista_id = (?);`, [id])
}

module.exports = {
    criar,
    listar,
    editar,
    excluir
}