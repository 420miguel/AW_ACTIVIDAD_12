class Alcancia {
    constructor() {
        this.movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    }

    agregar(cantidad) {
        this.movimientos.push({
            tipo: "Ahorro",
            cantidad,
            fecha: new Date().toLocaleString()
        });
        this.guardar();
    }

    retirar(cantidad) {
        const saldoActual = this.calcularSaldo();
        if (cantidad > saldoActual) {
            alert("No puedes retirar más de lo que tienes ahorrado.");
            return false;
        }

        this.movimientos.push({
            tipo: "Retiro",
            cantidad,
            fecha: new Date().toLocaleString()
        });
        this.guardar();
        return true;
    }

    calcularSaldo() {
        let total = 0;
        this.movimientos.forEach(m => {
            if (m.tipo === "Ahorro") total += m.cantidad;
            else total -= m.cantidad;
        });
        return total;
    }

    guardar() {
        localStorage.setItem("movimientos", JSON.stringify(this.movimientos));
    }
}

// ========== LÓGICA EN DOM ==========

const alcancia = new Alcancia();
const saldoElemento = document.getElementById("saldo");
const tabla = document.getElementById("historial");

function actualizarPantalla() {
    saldoElemento.textContent = alcancia.calcularSaldo();

    tabla.innerHTML = "";
    alcancia.movimientos.forEach(m => {
        tabla.innerHTML += `
            <tr>
                <td>${m.tipo}</td>
                <td>$${m.cantidad}</td>
                <td>${m.fecha}</td>
            </tr>
        `;
    });
}

// Eventos
document.getElementById("btnAgregar").addEventListener("click", () => {
    const cantidad = parseInt(document.getElementById("cantidadAgregar").value);
    alcancia.agregar(cantidad);
    actualizarPantalla();
});

document.getElementById("btnRetirar").addEventListener("click", () => {
    const cantidad = parseInt(document.getElementById("cantidadRetirar").value);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida para retirar.");
        return;
    }

    if (alcancia.retirar(cantidad)) {
        document.getElementById("cantidadRetirar").value = "";
        actualizarPantalla();
    }
});

// Cargar datos al abrir la página
actualizarPantalla();
