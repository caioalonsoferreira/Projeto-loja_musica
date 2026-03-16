const db = require('../../../database/connection.js')

const criar = async (disco_id, artista_id) => {

    console.log('>>> lojaMusica:vinculos:criar > ', disco_id)

    let musicaCriada = await new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM musica ORDER BY musica_id DESC LIMIT 1;`, 
        (erro, resposta) => {
            console.log('oi', resposta)
            resolve(resposta )
        });
    })

    const idMusica = musicaCriada[0].musica_id;

    db.run(`INSERT INTO musica_disco (musica_id, disco_id) VALUES (?, ?);`, [idMusica, disco_id]);
    db.run(`INSERT INTO compositor (musica_id, artista_id) VALUES (?, ?);`, [idMusica, artista_id]);
    db.run(`INSERT INTO interprete (musica_id, artista_id) VALUES (?, ?);`, [idMusica, artista_id]);
}

module.exports = {
    criar
}