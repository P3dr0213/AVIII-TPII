import Impressor from "../interfaces/impressor"
import Hospedagem from "../modelos/hospedagem"

export default class ImpressorHospedagem implements Impressor {
    private hospedagem: Hospedagem

    constructor(hospedagem: Hospedagem) {
        this.hospedagem = hospedagem
    }

    imprimir(): string {
        let descricao = `Hóspede: ${this.hospedagem.Hospede.Nome}\n`
            + `-- Acomodação: ${this.hospedagem.Acomodacao.NomeAcomadacao}\n`
            + `-- Tipo de garagem: ${this.hospedagem.TipoGaragem}\n`
            + `-- Data de entrada: ${this.hospedagem.DataEntrada.toLocaleDateString()}\n`
            + `-- Data de saída: ${this.hospedagem.DataSaida.toLocaleDateString()}\n`
        return descricao
    }
}
