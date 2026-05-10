import Processo from "../abstracoes/processo"
import Armazem from "../dominio/armazem"
import Hospedagem from "../modelos/hospedagem"
import { TipoGaragem } from "../enumeracoes/TipoGaragem"

export default class CadastroHospedagem extends Processo {
    processar(): void {
        console.clear()
        console.log('Registrando hospedagem...')

        let nomeHospede = this.entrada.receberTexto('Qual o nome do hóspede?')
        let hospede = Armazem.InstanciaUnica.Clientes.find(c =>
            c.Nome.trim().toLowerCase() === nomeHospede.trim().toLowerCase()
        )

        if (!hospede) {
            console.log('Cliente não encontrado!')
            return
        }

        let acomodacoes = Armazem.InstanciaUnica.Acomodacoes
        if (acomodacoes.length === 0) {
            console.log('Nenhuma acomodação cadastrada!')
            return
        }

        console.log('Acomodações disponíveis:')
        acomodacoes.forEach((acomodacao, index) => {
            console.log(`${index + 1} - ${acomodacao.NomeAcomadacao}`)
        })

        let indice = this.entrada.receberNumero('Qual o número da acomodação desejada?')
        let acomodacao = acomodacoes[indice - 1]

        if (!acomodacao) {
            console.log('Acomodação não encontrada!')
            return
        }

        console.log('Tipos de garagem:')
        console.log('1 - Nenhuma')
        console.log('2 - Comum')
        console.log('3 - Coberta')
        console.log('4 - Privativa')

        let tipoGaragemOpcao = this.entrada.receberNumero('Qual o tipo de garagem desejado?')
        let tipoGaragem: TipoGaragem

        switch (tipoGaragemOpcao) {
            case 2:
                tipoGaragem = TipoGaragem.Comum
                break
            case 3:
                tipoGaragem = TipoGaragem.Coberta
                break
            case 4:
                tipoGaragem = TipoGaragem.Privativa
                break
            default:
                tipoGaragem = TipoGaragem.Nenhuma
        }

        let dataEntrada = this.entrada.receberData('Qual a data de entrada?')
        let dataSaida = this.entrada.receberData('Qual a data de saída?')

        let hospedagem = new Hospedagem(hospede, acomodacao, dataEntrada, dataSaida, tipoGaragem)
        Armazem.InstanciaUnica.Hospedagens.push(hospedagem)
        console.log('Hospedagem registrada com sucesso!')
    }
}
