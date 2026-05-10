# Sistema de Gerenciamento de Hospedagem

Um sistema completo de gerenciamento de hospedagem desenvolvido em **TypeScript** com padrões de design como **Builder** e **Director**, implementando uma arquitetura bem estruturada para cadastro de clientes, acomodações e hospedagens.

## 📋 Funcionalidades

### Gestão de Clientes
- ✅ Cadastrar novos clientes (titulares)
- ✅ Adicionar dependentes a clientes existentes
- ✅ Listar clientes com seus dependentes
- ✅ Registrar documentos (CPF, RG, Passaporte)
- ✅ Cadastrar endereço de clientes

### Gestão de Acomodações
- ✅ **Geração automática** de acomodações ao criar o primeiro cliente
- ✅ Tipos pré-definidos:
  - Solteiro Simples
  - Solteiro Mais (com garagem)
  - Casal Simples
  - Família Simples (até 2 crianças)
  - Família Mais (até 5 crianças)
  - Família Super (até 2 famílias)
- ✅ Configurações customizáveis por acomodação:
  - Camas de solteiro
  - Camas de casal
  - Suítes
  - Climatização
  - Garagem

### Gestão de Hospedagens
- ✅ Registrar hospedagens com:
  - Hóspede (cliente existente)
  - Acomodação disponível
  - Data de entrada e saída
  - **Tipo de garagem** (Nenhuma, Comum, Coberta, Privativa)
- ✅ Listar todas as hospedagens registradas

## 🏗️ Arquitetura

O projeto segue padrões de design consagrados:

### Padrões Utilizados

#### **Builder Pattern** (Construtor)
- Construção flexível de acomodações
- `ConstrutorAcomodacao` - permite configurar propriedades passo a passo

#### **Director Pattern**
- Diretores especializados para cada tipo de acomodação
- Encapsulam a lógica de construção de tipos específicos
- Exemplo: `DiretorSolteiroSimples`, `DiretorFamiliaSuper`

#### **Singleton Pattern**
- `Armazem` - gerencia todos os dados em uma única instância
- Garante estado global consistente

### Estrutura de Pastas

```
src/
├── ts/                          # Código TypeScript
│   ├── abstracoes/             # Classes abstratas
│   │   ├── diretor.ts
│   │   └── processo.ts
│   ├── app/
│   │   └── app.ts              # Entrada principal
│   ├── construtores/           # Padrão Builder
│   │   └── construtorAcomodacao.ts
│   ├── diretores/              # Padrão Director
│   │   ├── diretorSolteiroSimples.ts
│   │   ├── diretorCasalSimples.ts
│   │   ├── diretorFamiliaSimples.ts
│   │   ├── diretorFamiliaMais.ts
│   │   ├── diretorSolteiroMais.ts
│   │   └── diretorFamiliaSuper.ts
│   ├── dominio/
│   │   └── armazem.ts          # Padrão Singleton
│   ├── enumeracoes/            # Tipos enumerados
│   │   ├── NomeAcomodacao.ts
│   │   ├── TipoDocumento.ts
│   │   └── TipoGaragem.ts
│   ├── impressores/            # Formatadores de saída
│   │   ├── impressorAcomodacao.ts
│   │   ├── impressorCliente.ts
│   │   ├── impressorDocumento.ts
│   │   ├── impressorEndereco.ts
│   │   └── impressorHospedagem.ts
│   ├── interfaces/             # Contratos
│   │   ├── construtor.ts
│   │   ├── impressor.ts
│   │   ├── menu.ts
│   │   └── prototipo.ts
│   ├── io/
│   │   └── entrada.ts          # Entrada do usuário
│   ├── menus/                  # Menus da aplicação
│   │   ├── menuPricipal.ts
│   │   ├── menuHospedagem.ts
│   │   ├── menuTipoAcomodacao.ts
│   │   └── ...
│   ├── modelos/                # Entidades do domínio
│   │   ├── acomodacao.ts
│   │   ├── cliente.ts
│   │   ├── documento.ts
│   │   ├── endereco.ts
│   │   ├── hospedagem.ts
│   │   ├── telefone.ts
│   │   └── dependente.ts
│   └── processos/              # Fluxos da aplicação
│       ├── principal.ts
│       ├── cadastroClienteTitular.ts
│       ├── cadastroAcomodacoes.ts
│       ├── cadastroHospedagem.ts
│       ├── listagemHospedagens.ts
│       └── ...
├── js/                         # JavaScript compilado (gerado)
└── inputs_teste.txt            # Arquivo de teste
```

## 🚀 Como Usar

### Pré-requisitos
- Node.js 14+
- npm ou yarn

### Instalação

```bash
# Clonar ou copiar o projeto
cd AVII-TPII

# Instalar dependências
npm install
```

### Compilação

```bash
# Compilar TypeScript para JavaScript
cd src
tsc
```

### Execução

```bash
# Executar a aplicação
cd src
node ./js/app/app.js
```

## 📝 Fluxo Principal

1. **Menu Principal** - Escolha a operação desejada
2. **Cadastrar Cliente** 
   - Insira dados do cliente (nome, nome social, data de nascimento)
   - Adicione endereço
   - Registre documentos
   - ✅ **Acomodações são geradas automaticamente** (primeira vez)
3. **Registrar Hospedagem**
   - Selecione o cliente
   - Escolha a acomodação
   - Selecione tipo de garagem
   - Informe datas de entrada/saída
4. **Listar Informações**
   - Visualize clientes, acomodações e hospedagens

## 🔧 Tecnologias

- **TypeScript** - Tipagem forte e segurança
- **Node.js** - Runtime JavaScript
- **prompt-sync** - Entrada interativa do usuário

## 📦 Dependências

```json
{
  "dependencies": {
    "@types/node": "^18.0.0",
    "@types/prompt-sync": "^4.1.1",
    "prompt-sync": "^4.2.0"
  }
}
```

## 🎯 Características Especiais

### ✨ Geração Automática de Acomodações
- Ao criar o **primeiro cliente**, o sistema gera automaticamente um conjunto completo de acomodações (6 tipos pré-configurados)
- Elimina a necessidade de cadastro manual

### 🏠 Tipos de Garagem
- **Nenhuma** - Sem garagem
- **Comum** - Garagem descoberta padrão
- **Coberta** - Garagem com cobertura
- **Privativa** - Garagem exclusiva/privada

### 📋 Documentos Suportados
- CPF (Cadastro de Pessoas Física)
- RG (Registro Geral)
- Passaporte

## 📄 Licença

Projeto acadêmico - 3º Semestre

## 👨‍💻 Autor

Desenvolvido como atividade prática de padrões de design em Java/TypeScript

---

**Última atualização:** Maio de 2026
