import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";
import Cliente from "../modelos/cliente";

export default class ListagemTitularPorDependente extends Processo {
    private clientes: Cliente[]
    private impressor!: Impressor

    constructor() {
        super()
        this.clientes = Armazem.InstanciaUnica.Clientes
    }

    processar(): void {
        console.clear()
        console.log('Buscando titular do dependente...')

        let nome = this.entrada.receberTexto('Informe o nome do dependente:')

        let dependente = this.clientes.find(cliente =>
            cliente.Nome.trim().toLowerCase() === nome.trim().toLowerCase()
            && cliente.Titular !== undefined
        )

        if (!dependente) {
            console.log('Dependente não encontrado...')
            return
        }

        let titular = dependente.Titular

        if (!titular) {
            console.log('Este cliente não possui titular...')
            return
        }

        this.impressor = new ImpressaorCliente(titular)
        console.log(this.impressor.imprimir())
    }
}