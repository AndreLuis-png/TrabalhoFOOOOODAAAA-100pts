// Classe base
class ComponenteMonitor {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
    }
}

// Classe filha
class CardHardware extends ComponenteMonitor {
    constructor(elementId, valorId) {
        super(elementId);
        this.valorElemento = document.getElementById(valorId);
    }

    atualizarInterface(valor, tipo) {
        // Atualiza texto
        if (tipo === 'cpu') {
            this.valorElemento.innerText = valor + '%';
        } else if (tipo === 'ram') {
            this.valorElemento.innerText = valor + ' GB';
        } else if (tipo === 'temp') {
            this.valorElemento.innerText = valor + ' °C';
        }

        // Remove alerta antes
        this.element.classList.remove('alerta-critico');

        // Regras de negócio
        if (tipo === 'cpu' && valor > 90) {
            this.element.classList.add('alerta-critico');
        }

        if (tipo === 'temp' && valor > 75) {
            this.element.classList.add('alerta-critico');
        }
    }
}

// Instâncias
const cpuCard = new CardHardware('card-cpu', 'cpu-valor');
const ramCard = new CardHardware('card-ram', 'ram-valor');
const tempCard = new CardHardware('card-temp', 'temp-valor');

// Fetch a cada 2 segundos
setInterval(async () => {
    try {
        const response = await fetch('/api/status');
        const data = await response.json();

        cpuCard.atualizarInterface(parseFloat(data.cpu), 'cpu');
        ramCard.atualizarInterface(parseFloat(data.ram), 'ram');
        tempCard.atualizarInterface(parseFloat(data.temperatura), 'temp');

    } catch (error) {
        console.error('Erro ao buscar dados:', error);
    }
}, 2000);