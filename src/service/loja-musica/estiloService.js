const db = require('../../../database/connection.js')

const criar = (descricao) => {
    console.log('>>> lojaMusica:estilo:criar > ', descricao)
    db.run(`INSERT INTO estilo (descricao) VALUES (?);`, [descricao]);
}

const listar = () => {
    console.log('>>> lojaMusica:estilo:listar > ')
    return new Promise((resolve, reject) => {
      db.all(`SELECT * FROM estilo;`, (erro, resposta) => {
        console.log(resposta)
        resolve(resposta )
      });
    })
}

const excluir = (id) => {
    console.log('>>> lojaMusica:estilo:excluir > ', id)
    db.all(`DELETE FROM estilo WHERE estilo_id = (?);`, [id])
}

const editar = (id, descricao) => {
    console.log('>>> lojaMusica:estilo:editar > ', id, descricao)
    db.all(`UPDATE estilo SET descricao = (?) WHERE estilo_id = (?);`, [descricao, id])
}

module.exports = {
    criar,
    listar,
    excluir,
    editar
}