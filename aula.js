const prompt = require("prompt-sync")()

// const pessoa = {
//     nome: "Luiz",
//     idade: 17,
//     falar: function(){
//         console.log(`O meu nome é ${this.nome}`)
//     }
// }

// console.log(pessoa)
// console.log(pessoa.nome)
// console.log(pessoa.idade)
// pessoa.falar()

// const Carro = {
//     marca: "Honda",
//     modelo: "Civic G8",
//     ano: 2010,
//     exibe: function(){
//         console.log(`A marca ${this.marca}, tem o modelo ${this.modelo} do ano ${this.ano} disponível no site!`)
//     }
// }

// Carro.exibe()

// const Aluno = {
//     nome: "Luiz",
//     idade: 17,
// }
// console.log(Aluno.idade)

// Aluno.idade = 18;
// console.log(Aluno.idade)

// const Produto = {
//     nome: "Monitor",
//     preco: 599.90,
//     exibe: function(){
//         console.log(`O produto ${this.nome} custa R$ ${this.preco}`)
//     }
// }

// Produto.exibe()

// const PessoaSync = {
//     nome: ""
// }

// let nomeNovo = prompt("Insira o nome ")

// PessoaSync.nome = nomeNovo
// console.log(PessoaSync.nome)

// nomeNovo = prompt("Insira o nome ")

// PessoaSync["nome"] = nomeNovo
// console.log(PessoaSync.nome)

// Crie um objeto pessoa com nome e idade e mostre os valores no console.

// const Pessoa = {
//     nome: "luiz",
//     idade: 17
// }

// console.log(Pessoa.nome)
// console.log(Pessoa.idade)

// Crie um objeto carro com marca, modelo e ano e mostre a frase "Carro: Ford Ka - 2015".

// const Carro = {
//     marca: "Ford",
//     modelo: "Ka",
//     ano: 2015
// }

// console.log(`Carro: ${marca} ${modelo} - ${ano}`)

// Altere o valor da propriedade preço no objeto produto de 50 para 80.

// const Produto = {
//     preco: 50
// }
// console.log(Produto.preco)

// Produto.preco = 80
// console.log(Produto.preco)

// Adicione a propriedade nota no objeto aluno que possui apenas o nome.

// const Aluno = {
//     nome: "Luiz",
//     nota: null
// }

// console.log(`Nome: ${Aluno.nome} - Nota: ${Aluno.nota}`)

// Aluno.nota = 10

// console.log(`Nome: ${Aluno.nome} - Nota: ${Aluno.nota}`)

// Acesse as propriedades de um objeto usando notação ponto e colchetes.

// const Carro = {
//     marca: "Ford",
//     modelo: "Ka",
//     ano: 2015
// }

// console.log(`Carro: ${Carro["marca"]} ${Carro["modelo"]} - ${Carro["ano"]}`)

// Crie um objeto pessoa com um método falar() que mostre "Olá!".

// const Pessoa = {
//     nome: "Luiz",
//     falar: function(){
//         console.log(`Olá! ${this.nome}`)
//     }
// }

// Crie um objeto com método usando this para mostrar "Meu nome é João".

// const Pessoa = {
//     nome: "João",
//     falar: function(){
//         console.log(`Meu nome é ${this.nome}`)
//     }
// }

// Pessoa.falar()

// Crie um objeto produto com nome, preço e método desconto(porcentagem) que diminui o preço.

// const Produto = {
//     nome: "Arroz",
//     preco: 38.9,
//     desconto: function(desconto){
//         nP = 1 - (desconto / 100)
//         return this.preco * nP
//     }
// }

// let desconto = Produto.desconto(10)
// console.log(desconto)

// Crie um objeto aluno com nome e um array de notas e mostre todas as notas.

// const aluno1 = {
//     nome: "Luiz",
//     notas: [10, 10, 10],
//     mostrarNotas: function(){
//         for(let i; i < this.notas.length; i++){
//             console.log(notas[i])
//         }
//     }
// }

// aluno.mostrarNotas()

// Percorra um objeto usando for...in e mostre suas propriedades.

// const aluno2 = {
//     nome: "Luiz",
//          notas: [10, 9, 8],
//     media: function () {
//         let soma = 0
//         for (let i = 0; i < this.notas.length; i++) {
//             soma += this.notas[i]
//         }
//         return soma / this.notas.length
//     }
// }

// for(p in aluno){
//     console.log(aluno[p])
// }

// Crie um objeto aluno com nome, array de notas e método media() que retorna a média.

// const aluno3 = {
//     nome: "Luiz",
//     notas: [10, 9, 8],
//     media: function () {
//         let soma = 0
//         for (let i = 0; i < this.notas.length; i++) {
//             soma += this.notas[i]
//         }
//         return soma / this.notas.length
//     }
// }

// let media = aluno.media()

// console.log(media)

// Crie um array de objetos alunos com nome e nota e mostre apenas os aprovados (nota maior ou igual a 7).

// const alunos = [aluno1, aluno2, aluno3]

// for(aluno in alunos){
//     if(aluno.media() >= 7){
//         console.log(alunos[aluno])
//     }
// }

// Crie um objeto contaBancaria com saldo e métodos depositar(valor) e sacar(valor).

// const contaBancaria = {
//     saldo: 3800,
//     sacar: function(valor){
//         if(this.saldo < valor){
//             console.log("Não pode realizar o saque")
//         }
//         else{
//             this.saldo -= valor
//         }
//     },
//     depositar: function(valor){
//         if(valor < 0){
//             console.log("O deposito não pode ser menor que 0")
//         }
//         else{
//             this.saldo += valor
//         }
//     }
// }

// Crie um objeto usuario com nome, logado (true/false) e métodos login() e logout().

// const usuario = {
//     nome: "Luiz",
//     logado: false,
//     login: function () {
//         this.logado = true
//         return
//     },
//     logout: function () {
//         this.logado = false
//         return
//     }
// }

// Crie um objeto pessoa com um objeto endereco dentro contendo cidade e estado e mostre a cidade.

// const pessoa = {
//     endereco: {
//         cidade: "caxias",
//         estado: "RS"
//     }
// }

// console.log(pessoa.endereco["cidade"])

// Crie um array de objetos produtos e filtre os produtos com preço maior que 100.

// const produto1 = {
//     nome: "Arroz",
//     preco: 20
// }

// const produto2 = {
//     nome: "Feijão",
//     preco: 300
// }

// const produto3 = {
//     nome: "Picanha",
//     preco: 599
// }

// const produtos = [produto1, produto2, produto3]

// for(p in produtos){
//     if(produtos[p].preco > 100){
//         console.log(produtos[p])
//     }
// }

// Crie um objeto sistema com um array usuarios e um método adicionarUsuario(nome).
// No mesmo objeto, crie um método listarUsuarios().
// Melhore o sistema para não permitir usuários duplicados.

// const sistema = {
//     user: ["luiz", "dudu"],
//     adicionarUsuario: function (nome) {
//         for (let u of this.user) {
//             if (nome == u) {
//                 console.log('Não pode ser um usuário igual ao cadastrado já! O ' + nome)
//                 return
//             }
//             else {
//                 this.user.push(nome)
//             }
//         }
//     },
//     verUser: function () {
//         for (let u in this.user) {
//             console.log(this.user[u])
//         }
//     }
// }

// sistema.adicionarUsuario("luiz")
// sistema.verUser()

// Crie um objeto carrinho com array produtos e métodos adicionar(produto), remover(nome) e total().

// const carrinho = {
//     produtos: [],
//     adicionar: function () {
//         let nome = prompt('Escreva o nome do Produto: ')
//         let preco = parseFloat(prompt('Escreva o preço do Produto: '))

//         let obj = {}
//         obj["nome"] = nome
//         obj["preco"] = preco

//         this.produtos.push(obj)
//         console.log('Produto adicionado com sucesso!')
//         return

//     },
//     remover: function () {
//         let nome = prompt('Escreva o nome do Produto: ')
//         for (let i = 0; i < this.produtos.length; i++) {
//             if (nome == this.produtos[i].nome) {
//                 this.produtos.pop(i)
//                 console.log('Removido!')
//                 return
//             }
//             else {
//                 console.log('Produto não encontrado!')
//                 return
//             }
//         }
//     },
//     verProdutos: function(){
//         for(let p of this.produtos){
//             console.log(p)
//         }
//     }
// }

// carrinho.adicionar()
// carrinho.adicionar()
// carrinho.verProdutos()
// carrinho.remover()
// carrinho.verProdutos()

// Crie um mini banco com múltiplas contas e permita transferências entre elas.

// class Conta {
//   constructor(nome, cod, saldo) {
//     this.nome = nome;
//     this.codigo = cod;
//     this.saldo = saldo;
//   }
//   retirar(valor) {
//     if (valor > this.saldo) {
//       console.log("Valor maior que o saldo:!");
//     } else {
//       this.saldo -= valor;
//     }
//   }
//   deposito(valor) {
//     if (valor > 0) {
//       this.saldo += valor;
//     } else {
//       console.log("Valor negativo nao pode");
//     }
//   }
// }
// let listaContas = [];
// function adicionarContas() {
//   let nome = prompt("Coloque o seu nome: ");
//   let cod = prompt("Coloque o seu codigo: ");
//   let saldo = parseFloat(prompt("Coloque o seu saldo: "));
//   let conta = new Conta(nome, cod, saldo);
//   listaContas.push(conta);
// }
// function transferencia() {
//   let codigoRetirada = prompt("Coloque o codigo da conta para retirada: ");
//   let codigoDeposito = prompt("Coloque o codigo da conta para deposito: ");
//   let valor = parseFloat(prompt("Coloque o valor: "));
//   let boolRetirada = false;
//   let boolDeposito = false;
//   for (c of listaContas) {
//     if (c.codigo === codigoRetirada) {
//       c.retirar(valor);
//       boolRetirada = true;
//     } else if (c.codigo === codigoDeposito) {
//       c.deposito(valor);
//       boolDeposito = true;
//     }
//     if (boolRetirada && boolDeposito) break;
//   }
//   if (boolRetirada && boolDeposito) {
//     console.log("Operação efetuada com sucesso!");
//   }
// }
// adicionarContas();
// adicionarContas();
// adicionarContas();
// transferencia();
// for (c of listaContas) {
//   console.log(conta: ${c.codigo} nome: ${c.nome} valor: ${c.saldo});
// }

// const user = {
//   nome: "luizaooooo",
//   logado: false,
//   login: function () {
//     this.logado = true;
//   },
//   logout: function () {
//     this.logado = false;
//   },
//   mostrar: function () {
//     return User: ${this.nome} Logado: ${this.logado};
//   },
// };
// console.log(user.mostrar());
// user.login();
// console.log(user.mostrar());
// user.logout();
// console.log(user.mostrar());








const carro = {
    marca: "Fiat",
    cor: "Azul",
    gastoMedio: 8,
    viagem: function (distancia, valorCombustivel) {
        return (distancia / this.gastoMedio) * valorCombustivel
    }
}

const pessoa = {
    nome: "",
    peso: 0,
    altura: 0,
    calculoIMC: function () {
        let imc = this.peso / (this.altura * this.altura)
        console.log(`O ${this.nome} tem ${this.peso}KG de peso e ${this.altura} de altura! E seu IMC é ${imc.toFixed(2)}`)
    }
}

pessoa.nome = "José"
pessoa.peso = 70
pessoa.altura = 1.75

pessoa.calculoIMC()
console.log(carro.viagem(100, 6.70))