import Menu from "../interfaces/menu"

export default class MenuHospedagem implements Menu {
    mostrar(): void {
        console.clear()
        console.log(`****************************`)
        console.log(`| Hospedagem - selecione uma opção...`)
        console.log(`----------------------`)
        console.log(`| 1 - Registrar hospedagem`)
        console.log(`| 2 - Listar hospedagens`)
        console.log(`----------------------`)
    }
}
