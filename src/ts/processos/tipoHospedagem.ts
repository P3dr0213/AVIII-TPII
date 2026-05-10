import Processo from "../abstracoes/processo"
import MenuHospedagem from "../menus/menuHospedagem"
import CadastroHospedagem from "./cadastroHospedagem"
import ListagemHospedagens from "./listagemHospedagens"

export default class TipoHospedagem extends Processo {
    constructor() {
        super()
        this.menu = new MenuHospedagem()
    }

    processar(): void {
        this.menu.mostrar()
        this.opcao = this.entrada.receberNumero('Qual opção desejada?')

        switch (this.opcao) {
            case 1:
                this.processo = new CadastroHospedagem()
                this.processo.processar()
                break
            case 2:
                this.processo = new ListagemHospedagens()
                this.processo.processar()
                break
            default:
                console.log('Opção não entendida :(')
        }
    }
}
