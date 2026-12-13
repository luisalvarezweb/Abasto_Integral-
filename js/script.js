
/* ==========================================
   ABASTO INTEGRAL
   Sistema de gestión empresarial
   JavaScript + jQuery + Chart.js
   ========================================== */

$(document).ready(function () {

    // ======================================
    // 1. DATOS SIMULADOS DEL NEGOCIO
    // ======================================

    const ventas = [
        { folio: "V-001", cliente: "Restaurante El Buen Sabor", fecha: "02/12/2026", total: 1850 },
        { folio: "V-002", cliente: "Cocina Doña María", fecha: "03/12/2026", total: 2450 },
        { folio: "V-003", cliente: "Eventos La Fiesta", fecha: "05/12/2026", total: 3200 },
        { folio: "V-004", cliente: "Comedor Familiar", fecha: "07/12/2026", total: 1250 },
        { folio: "V-005", cliente: "Restaurante Los Pinos", fecha: "09/12/2026", total: 4100 },
        { folio: "V-006", cliente: "Cocina Económica Lupita", fecha: "11/12/2026", total: 2750 }
    ];

    const inventario = [
        { producto: "Vasos desechables", categoria: "Desechables", existencia: 120, precio: 45 },
        { producto: "Platos de plástico", categoria: "Plásticos", existencia: 85, precio: 65 },
        { producto: "Bolsas de camiseta", categoria: "Plásticos", existencia: 30, precio: 55 },
        { producto: "Arroz", categoria: "Semillas", existencia: 150, precio: 28 },
        { producto: "Frijol", categoria: "Semillas", existencia: 18, precio: 35 },
        { producto: "Cucharas desechables", categoria: "Desechables", existencia: 95, precio: 32 },
        { producto: "Contenedores de alimentos", categoria: "Desechables", existencia: 12, precio: 75 },
        { producto: "Lenteja", categoria: "Semillas", existencia: 60, precio: 38 }
    ];

    const clientes = [
        { nombre: "Restaurante El Buen Sabor", tipo: "Restaurante", contacto: "555-100-2001" },
        { nombre: "Cocina Doña María", tipo: "Cocina económica", contacto: "555-100-2002" },
        { nombre: "Eventos La Fiesta", tipo: "Eventos", contacto: "555-100-2003" },
        { nombre: "Comedor Familiar", tipo: "Comedor", contacto: "555-100-2004" }
    ];

    const proveedores = [
        { nombre: "Distribuidora del Centro", producto: "Plásticos", estado: "Activo" },
        { nombre: "Comercializadora del Valle", producto: "Desechables", estado: "Activo" },
        { nombre: "Abastos del Sureste", producto: "Semillas", estado: "Pendiente" },
        { nombre: "Empaques Nacionales", producto: "Contenedores", estado: "Activo" }
    ];

    const empleados = [
        { nombre: "Carlos Hernández", ventas: 28, desempeno: "Excelente" },
        { nombre: "María López", ventas: 22, desempeno: "Bueno" },
        { nombre: "José Martínez", ventas: 16, desempeno: "En desarrollo" }
    ];


    // ======================================
    // 2. MOSTRAR DATOS EN LAS TABLAS
    // ======================================

    function cargarVentas() {
        let contenido = "";

        ventas.forEach(function (venta) {
            contenido += `
                <tr>
                    <td>${venta.folio}</td>
                    <td>${venta.cliente}</td>
                    <td>${venta.fecha}</td>
                    <td>$${venta.total.toLocaleString("es-MX")}</td>
                </tr>
            `;
        });

        $("#tablaVentas").html(contenido);
    }

    function cargarInventario(lista) {
        let contenido = "";

        lista.forEach(function (producto) {
            contenido += `
                <tr>
                    <td>${producto.producto}</td>
                    <td>${producto.categoria}</td>
                    <td>${producto.existencia}</td>
                    <td>$${producto.precio.toFixed(2)}</td>
                </tr>
            `;
        });

        $("#tablaInventario").html(contenido);
    }

    function cargarClientes() {
        let contenido = "";

        clientes.forEach(function (cliente) {
            contenido += `
                <tr>
                    <td>${cliente.nombre}</td>
                    <td>${cliente.tipo}</td>
                    <td>${cliente.contacto}</td>
                </tr>
            `;
        });

        $("#tablaClientes").html(contenido);
    }

    function cargarProveedores() {
        let contenido = "";

        proveedores.forEach(function (proveedor) {
            contenido += `
                <tr>
                    <td>${proveedor.nombre}</td>
                    <td>${proveedor.producto}</td>
                    <td>${proveedor.estado}</td>
                </tr>
            `;
        });

        $("#tablaProveedores").html(contenido);
    }

    function cargarEmpleados() {
        let contenido = "";

        empleados.forEach(function (empleado) {
            contenido += `
                <tr>
                    <td>${empleado.nombre}</td>
                    <td>${empleado.ventas}</td>
                    <td>${empleado.desempeno}</td>
                </tr>
            `;
        });

        $("#tablaEmpleados").html(contenido);
    }

    // Ejecutar la carga de todas las tablas
    cargarVentas();
    cargarInventario(inventario);
    cargarClientes();
    cargarProveedores();
    cargarEmpleados();


    // ======================================
    // 3. GRÁFICA DE VENTAS
    // ======================================

    const elementoVentas = document.getElementById("graficoVentas");

    if (elementoVentas) {
        new Chart(elementoVentas, {
            type: "bar",
            data: {
                labels: ["Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
                datasets: [{
                    label: "Ventas mensuales",
                    data: [18500, 22000, 27500, 31000, 39000, 48500],
                    backgroundColor: "#c9a449",
                    borderColor: "#171717",
                    borderWidth: 1,
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return "$" + context.raw.toLocaleString("es-MX");
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function (valor) {
                                return "$" + valor.toLocaleString("es-MX");
                            }
                        }
                    }
                }
            }
        });
    }


    // ======================================
    // 4. GRÁFICA DE INVENTARIO
    // ======================================

    const elementoInventario = document.getElementById("graficoInventario");

    if (elementoInventario) {
        new Chart(elementoInventario, {
            type: "doughnut",
            data: {
                labels: ["Plásticos", "Desechables", "Semillas"],
                datasets: [{
                    label: "Productos por categoría",
                    data: [2, 3, 3],
                    backgroundColor: [
                        "#c9a449",
                        "#242424",
                        "#e2c878"
                    ],
                    borderWidth: 2,+
                    borderColor: "#ffffff"
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        });
    }


    // ======================================
    // 5. BÚSQUEDA DE PRODUCTOS
    // EVENTO KEYUP
    // ======================================

    $("#buscarProducto").on("keyup", function () {

        const busqueda = $(this).val().toLowerCase();

        const resultados = inventario.filter(function (producto) {
            return producto.producto.toLowerCase().includes(busqueda) ||
                   producto.categoria.toLowerCase().includes(busqueda);
        });

        cargarInventario(resultados);
    });


    // ======================================
    // 6. EVENTO KEYDOWN
    // TECLA ESCAPE PARA LIMPIAR BÚSQUEDA
    // ======================================

    $("#buscarProducto").on("keydown", function (evento) {

        if (evento.key === "Escape") {
            $(this).val("");
            cargarInventario(inventario);
        }
    });


    // ======================================
    // 7. ATAJO DE TECLADO
    // TECLA / PARA BUSCAR PRODUCTOS
    // ======================================

    $(document).on("keydown", function (evento) {

        const elementoActivo = document.activeElement;
        const escribiendo =
            elementoActivo.tagName === "INPUT" ||
            elementoActivo.tagName === "TEXTAREA";

        if (evento.key === "/" && !escribiendo) {
            evento.preventDefault();
            $("#buscarProducto").trigger("focus");
        }
    });


    // ======================================
    // 8. EFECTO JQUERY FADEIN
    // APARICIÓN DE LOS PANELES
    // ======================================

    $(".panel").hide().each(function (indice) {
        $(this).delay(indice * 120).fadeIn(450);
    });


    // ======================================
    // 9. EFECTO JQUERY SLIDETOGGLE
    // MOSTRAR Y OCULTAR CONTENIDO
    // ======================================

    $(".panel h2").css("cursor", "pointer");

    $(".panel h2").on("click", function () {
        $(this).siblings().slideToggle(300);
    });


    // ======================================
    // 10. INTERACCIÓN CON EL MOUSE
    // SELECCIÓN DE TARJETAS
    // ======================================

    $(".tarjeta").on("click", function () {

        $(".tarjeta").css({
            "outline": "none"
        });

        $(this).css({
            "outline": "2px solid #c9a449"
        });
    });


    // ======================================
    // 11. INTERACCIÓN CON EL MOUSE
    // RESALTAR FILAS DE LAS TABLAS
    // ======================================

    $("table tbody").on("mouseenter", "tr", function () {
        $(this).css("background-color", "#fbf0d2");
    });

    $("table tbody").on("mouseleave", "tr", function () {
        $(this).css("background-color", "");
    });


    // ======================================
    // 12. MENSAJE EN CONSOLA
    // ======================================

    console.log("Abasto Integral: panel cargado correctamente.");
    console.log("Tablas, gráficas y eventos inicializados.");

});

