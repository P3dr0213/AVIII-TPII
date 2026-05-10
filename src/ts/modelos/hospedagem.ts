import Acomodacao from "./acomodacao"
import Cliente from "./cliente"
import { TipoGaragem } from "../enumeracoes/TipoGaragem"

export default class Hospedagem {
    private hospede: Cliente
    private acomodacao: Acomodacao
    private dataEntrada: Date
    private dataSaida: Date
    private tipoGaragem: TipoGaragem

    constructor(hospede: Cliente, acomodacao: Acomodacao, dataEntrada: Date, dataSaida: Date, tipoGaragem: TipoGaragem) {
        this.hospede = hospede
        this.acomodacao = acomodacao
        this.dataEntrada = dataEntrada
        this.dataSaida = dataSaida
        this.tipoGaragem = tipoGaragem
    }

    public get Hospede() { return this.hospede }
    public get Acomodacao() { return this.acomodacao }
    public get DataEntrada() { return this.dataEntrada }
    public get DataSaida() { return this.dataSaida }
    public get TipoGaragem() { return this.tipoGaragem }
}
