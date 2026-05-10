import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"
import ImpressorHospedagem from "../impressores/impressorHospedagem"
import Impressor from "../interfaces/impressor"

export default class ListagemHospedagens extends Processo {
    private impressor!: Impressor

    processar(): void {
        console.clear()
        console.log('Listando hospedagens...')
        console.log(`-------------------------------------------------`)

        let hospedagens = Armazem.InstanciaUnica.Hospedagens

        if (hospedagens.length === 0) {
            console.log('Nenhuma hospedagem registrada.')
            return
        }

        hospedagens.forEach(hospedagem => {
            this.impressor = new ImpressorHospedagem(hospedagem)
            console.log(this.impressor.imprimir())
            console.log(`-------------------------------------------------`)
        })
    }
}
