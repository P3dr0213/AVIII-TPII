import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import Cliente from "../modelos/cliente";
import CadastrarDocumentosCliente from "./cadastrarDocumentosCliente";
import CadastroEnderecoTitular from "./cadastroEnderecoTitular";

export default class CadastroDependente extends Processo {
    processar(): void {
        console.log('Iniciando o cadastro de um novo dependente...')

        let armazem = Armazem.InstanciaUnica

        let nomeTitular = this.entrada.receberTexto('Qual o nome do titular?')

        let titular = armazem.Clientes.find(cliente =>
            cliente.Nome.trim().toLowerCase() === nomeTitular.trim().toLowerCase()
            && cliente.Titular === undefined
        )

        if (!titular) {
            console.log('Titular não encontrado...')
            return
        }

        let nome = this.entrada.receberTexto('Qual o nome do dependente?')
        let nomeSocial = this.entrada.receberTexto('Qual o nome social do dependente?')
        let dataNascimento = this.entrada.receberData('Qual a data de nascimento?')

        let dependente = new Cliente(nome, nomeSocial, dataNascimento)

        this.processo = new CadastroEnderecoTitular(dependente)
        this.processo.processar()

        this.processo = new CadastrarDocumentosCliente(dependente)
        this.processo.processar()

        titular.adicionarDependente(dependente)

        armazem.Clientes.push(dependente)

        console.log('Finalizando o cadastro do dependente...')
    }
}