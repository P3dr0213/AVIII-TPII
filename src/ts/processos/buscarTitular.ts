import Processo from "../abstracoes/processo";
import Armazem from "../dominio/armazem";
import ImpressaorCliente from "../impressores/impressorCliente";
import Impressor from "../interfaces/impressor";
import Cliente from "../modelos/cliente";

export default class BuscarTitular extends Processo {
    private clientes: Cliente[]
    private impressor!: Impressor

    constructor() {
        super()
        this.clientes = Armazem.InstanciaUnica.Clientes
    }

    processar(): void {
        console.clear()
        console.log('Buscando titular...')

        let nome = this.entrada.receberTexto('Informe o nome do titular:')

        let titular = this.clientes.find(cliente =>
            cliente.Nome === nome && cliente.Titular === undefined
        )

        if (!titular) {
            console.log('Titular não encontrado!')
            return
        }

        this.impressor = new ImpressaorCliente(titular)
        console.log(this.impressor.imprimir())
    }
}