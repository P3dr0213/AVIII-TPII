import Menu from "../interfaces/menu"

export default class MenuTipoAcomodacao implements Menu {
    mostrar(): void {
        console.clear()
        console.log(`****************************`)
        console.log(`| Qual o tipo de acomodação?`)
        console.log(`----------------------`)
        console.log(`| 1 - Solteiro simples`)
        console.log(`| 2 - Casal simples`)
        console.log(`| 3 - Família simples (até 2 crianças)`)
        console.log(`| 4 - Família mais (até 5 crianças)`)
        console.log(`| 5 - Solteiro com garagem`)
        console.log(`| 6 - Família super (até 2 famílias)`)
        console.log(`----------------------`)
    }
}
