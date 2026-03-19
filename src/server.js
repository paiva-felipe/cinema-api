// //importação das bibliotecas, modulos que ira usar
// const { error } = require('node:console')
// const pool = require('./config/database')
// const app = require('./app')
// const PORT = 3000

// //startar conexão e servidor
// pool.getConnection((err, connection) => {
//     if(err){
//         console.error('Erro ao conectar ao banco:', err)
//         process.exit(1) //encerrar conexão
//     } 
//     console.log('conectado ao MySQL!')
//     connection.release()
// })

// app.listen(PORT, ()=>{
//     console.log('Servidor Rodando!!!')
// })

const app = require('./app');
const pool = require('./config/database');

const PORT = 3000;

pool.getConnection((err, connection) => {
    if (err) {
        console.error('Erro ao conectar no banco:', err);
        process.exit(1);
    }

    console.log('Conectado ao MySQL com sucesso! 🎉');
    connection.release();
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});