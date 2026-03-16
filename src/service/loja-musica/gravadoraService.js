const db = require('../../../database/connection.js')

const criar = (nome) => {
    console.log('>>> lojaMusica:gravadora:criar > ', nome)
    db.run(`INSERT INTO gravadora (nome) VALUES (?);`, [nome]);
}

const listar = () => {
    console.log('>>> lojaMusica:gravadora:listar > ')

    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM gravadora;`, (erro, resposta) => {
        console.log(resposta)
        resolve(resposta )
      });
    })
}

const editar = (id, nome) => {
    console.log('>>> lojaMusica:gravadora:editar > ', id, nome)
    db.all(`UPDATE gravadora SET nome = (?) WHERE gravadora_id = (?);`, [nome, id])
}

const excluir = (id) => {
    console.log('>>> lojaMusica:gravadora:excluir > ', id)
    db.all(`DELETE FROM gravadora WHERE gravadora_id = (?);`, [id])
}

module.exports = {
    criar,
    listar,
    editar,
    excluir
}