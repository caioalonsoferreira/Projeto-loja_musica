const db = require('../../../database/connection.js')

const criar = (nome, dataLancamento, gravadora) => {
    console.log('>>> lojaMusica:disco:criar > ', nome, dataLancamento, gravadora)
    db.run(`INSERT INTO disco (nome, data_lancamento, gravadora_id) VALUES (?, ?, ?);`, [nome, dataLancamento, gravadora]);
}

const listar = () => {
    console.log('>>> lojaMusica:disco:listar > ')
    return new Promise((resolve, reject) => {
      db.all(`
        SELECT
            d.disco_id,
            d.nome AS nome_disco,
            d.data_lancamento,
            g.nome AS nome_gravadora
            FROM disco d
            INNER JOIN gravadora g 
            ON g.gravadora_id = d.gravadora_id
        `, (erro, resposta) => {
        console.log(resposta)
        resolve(resposta )
      });
    })
}

const excluir = (id) => {
    console.log('>>> lojaMusica:disco:excluir > ', id)
    db.all(`DELETE FROM disco WHERE disco_id = (?);`, [id])
}

const editar = (id, nome, dataLancamento, gravadora) => {
    console.log('>>> lojaMusica:disco:editar > ', id, nome, dataLancamento, gravadora)
    db.all(`UPDATE disco SET nome = (?), data_lancamento = (?), gravadora = (?) WHERE disco_id = (?);`, [nome, dataLancamento, gravadora, id])
}

module.exports = {
    criar,
    listar,
    excluir,
    editar
}