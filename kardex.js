let stock = [];
let kardex = [];



document.getElementById('cargar-btn').addEventListener('click', cargarStock);
document.getElementById('vender-btn').addEventListener('click', venderProducto);

function cargarStock(e) {
    e.preventDefault();

    let producto = document.getElementById('producto').value;
    let unidad = document.getElementById('unidad').value;
    let cantidad = parseInt(document.getElementById('cantidad').value);

    let productoStock = {
        producto: producto,
        unidad: unidad,
        cantidad: cantidad
    };

    stock.push(productoStock);

    mostrarStock();
    mostrarKardex();
    actualizarSelect();
}

function venderProducto(e) {
    e.preventDefault();

    let productoVenta = document.getElementById('producto-venta').value;
    let cantidadVenta = parseInt(document.getElementById('cantidad-venta').value);

    let producto = stock.find(p => p.producto === productoVenta);

    if (producto) {
        if (producto.cantidad >= cantidadVenta) {
            producto.cantidad -= cantidadVenta;

            let kardexProducto = {
                producto: productoVenta,
                unidad: producto.unidad,
                existenciaInicial: producto.cantidad + cantidadVenta,
                entradas: 0,
                salidas: cantidadVenta,
                existenciaFinal: producto.cantidad
            };

            kardex.push(kardexProducto);

            mostrarKardex();
        } else {
            alert('No hay suficiente stock');
        }
    }
}

function mostrarStock() {
    let stockBody = document.getElementById('stock-body');
    stockBody.innerHTML = '';

    stock.forEach((producto, index) => {
        let fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${producto.producto}</td>
            <td>${producto.unidad}</td>
            <td>${producto.cantidad}</td>
            <td><button class="eliminar-btn" data-index="${index}">Eliminar</button></td>
        `;
        stockBody.appendChild(fila);

        document.querySelector(`.eliminar-btn[data-index="${index}"]`).addEventListener('click', () => {
            stock.splice(index, 1);
            mostrarStock();
            mostrarKardex();
            actualizarSelect();
        });
    });
}

function mostrarKardex() {
    let kardexBody = document.getElementById('kardex-body');
    kardexBody.innerHTML = '';

    kardex.forEach((producto, index) => {
        let fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${producto.producto}</td>
            <td>${producto.unidad}</td>
            <td>${producto.existenciaInicial}</td>
            <td>${producto.entradas}</td>
            <td>${producto.salidas}</td>
            <td>${producto.existenciaFinal}</td>
        `;
        kardexBody.appendChild(fila);
    });
}

function actualizarSelect() {
    let select = document.getElementById('producto-venta');
    select.innerHTML = '';

    stock.forEach(producto => {
        let option = document.createElement('option');
        option.value = producto.producto;
        option.text = producto.producto;
        select.appendChild(option);
    });
}


