import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";
import Cliente from "../modelos/cliente";

export default class ListagemDependentes extends Processo {
    private clientes: Cliente[]
    private impressor!: Impressor

    constructor() {
        super()
        this.clientes = Armazem.InstanciaUnica.Clientes
    }

    processar(): void {
        console.clear()
        console.log('Listando dependentes de um titular...')

        let nomeTitular = this.entrada.receberTexto('Informe o nome do titular:')

        let titular = this.clientes.find(cliente => 
            cliente.Nome === nomeTitular && cliente.Titular === undefined
        )

        if (!titular) {
            console.log('Titular não encontrado!')
            return
        }

        if (titular.Dependentes.length === 0) {
            console.log('Este titular não possui dependentes.')
            return
        }

        console.log(`Dependentes de ${titular.Nome}:`)

        titular.Dependentes.forEach(dependente => {
            this.impressor = new ImpressaorCliente(dependente)
            console.log(this.impressor.imprimir())
        })
    }
}