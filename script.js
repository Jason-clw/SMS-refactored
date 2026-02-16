function getInputs() {
    const values = {
        precio: parseFloat(document.getElementById("precio").value) || 0,
        pies2: parseFloat(document.getElementById("pies2").value) || 0,
        instaladores: parseInt(document.getElementById("instaladores").value) || 1,
        dias: parseInt(document.getElementById("dias").value) || 1,
        skylites: parseInt(document.getElementById("skylites").value) || 0
    };
    return values;
}

function updateUI(total, daily, hasDays) {
    const mainEl = document.getElementById('main');
    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    });

    let message = `Your Estimate Payment is ${formatter.format(total)}`;
    if (hasDays && daily > 0) {
        message += ` and ${formatter.format(daily)} Daily`;
    }
    
    mainEl.innerHTML = message;
}

function calculateEstimate(type) {
    const { precio, pies2, instaladores, dias, skylites } = getInputs();
    
    // Validaciones básicas
    if (precio <= 0) {
        document.getElementById('main').innerHTML = "Please enter a valid job price.";
        return;
    }

    // 20% del precio del trabajo para el instalador
    let totalPay = precio * 0.20;

    // Lógica específica por tipo
    if (type === 'safety') {
        // Cálculo adicional para safety basado en SQFT
        const sqfExtra = (pies2 * 7 / 5) * 0.25;
        totalPay += sqfExtra;
    }

    // Dividir entre instaladores
    let perInstaller = totalPay / (instaladores || 1);

    // Añadir Skylites (25 por skylite, dividido entre instaladores)
    if (skylites > 0) {
        perInstaller += (skylites * 25) / (instaladores || 1);
    }

    // Cálculo diario
    const dailyPay = perInstaller / (dias || 1);

    updateUI(perInstaller, dailyPay, dias > 1);
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a botones (necesitamos quitar el onclick del HTML después)
    // Pero para que funcione mientras tanto, mantendremos las funciones globales
    window.sunControl = () => calculateEstimate('sun');
    window.safety = () => calculateEstimate('safety');
});
