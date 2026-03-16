const db = require('../../../database/connection.js')

const criar = (nome, duracao, dataLancamento, estilo) => {
    console.log('>>> lojaMusica:musica:criar > ', nome, duracao, dataLancamento, estilo)
    db.run(`INSERT INTO musica (nome, duracao, data_lancamento, estilo_id) VALUES (?, ?, ?, ?);`, [nome, duracao, dataLancamento, estilo]);
}

const listar = () => {
    console.log('>>> lojaMusica:disco:listar > ')
    return new Promise((resolve, reject) => {
      db.all(`
        SELECT
            m.musica_id,
            m.nome AS nome_musica,
            m.duracao,
            m.data_lancamento,
            e.descricao AS nome_estilo

            FROM musica m

            INNER JOIN estilo e 
            ON m.estilo_id = e.estilo_id 
        `, (erro, resposta) => {
        console.log(resposta)
        resolve(resposta )
      });
    })
}

const excluir = (id) => {
    console.log('>>> lojaMusica:disco:excluir > ', id)
    db.all(`DELETE FROM musica WHERE musica_id = (?);`, [id])
}

const editar = (id, nome, duracao, dataLancamento, estilo) => {
    console.log('>>> lojaMusica:disco:editar > ', id, nome, duracao, dataLancamento, estilo)
    db.all(`UPDATE musica SET nome = (?), duracao = (?), data_lancamento = (?), estilo_id = (?) WHERE musica_id = (?);`, [nome, duracao, dataLancamento, estilo, id])
}

module.exports = {
    criar,
    listar,
    excluir,
    editar
}