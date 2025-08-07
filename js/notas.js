document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('nota-form');
    const tablaNotasBody = document.getElementById('tabla-notas').getElementsByTagName('tbody')[0];
    const exportarExcelBtn = document.getElementById('exportar-excel');
    const borrarRegistrosBtn = document.getElementById('borrar-registros');

    let currentUser = null;

    window.cargarNotasDeUsuario = (username) => {
        currentUser = username;
        cargarRegistros();
    };

    function guardarRegistros() {
        if (!currentUser) return;
        const registros = [];
        for (const row of tablaNotasBody.rows) {
            const rowData = {
                nombre: row.cells[0].textContent,
                notas: [
                    parseFloat(row.cells[1].textContent),
                    parseFloat(row.cells[2].textContent),
                    parseFloat(row.cells[3].textContent),
                    parseFloat(row.cells[4].textContent)
                ],
                promedio: parseFloat(row.cells[5].textContent),
                estado: row.cells[6].textContent
            };
            registros.push(rowData);
        }
        localStorage.setItem(`notas_${currentUser}`, JSON.stringify(registros));
    }

    function cargarRegistros() {
        if (!currentUser) return;
        tablaNotasBody.innerHTML = '';
        const registrosGuardados = localStorage.getItem(`notas_${currentUser}`);
        if (registrosGuardados) {
            const registros = JSON.parse(registrosGuardados);
            registros.forEach(registro => {
                agregarFilaATabla(registro.nombre, registro.notas);
            });
        }
    }

    function agregarFilaATabla(nombre, notas) {
        const promedio = (notas.reduce((sum, nota) => sum + nota, 0) / notas.length).toFixed(2);
        const estado = promedio >= 11 ? 'Aprobado' : 'Desaprobado';
        const estadoClase = promedio >= 11 ? 'aprobado' : 'desaprobado';

        const newRow = tablaNotasBody.insertRow();
        newRow.insertCell(0).textContent = nombre;
        newRow.insertCell(1).textContent = notas[0];
        newRow.insertCell(2).textContent = notas[1];
        newRow.insertCell(3).textContent = notas[2];
        newRow.insertCell(4).textContent = notas[3];
        newRow.insertCell(5).textContent = promedio;
        
        const estadoCell = newRow.insertCell(6);
        estadoCell.textContent = estado;
        estadoCell.classList.add(estadoClase);

        const accionesCell = newRow.insertCell(7);
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Eliminar';
        deleteButton.className = 'btn-eliminar';
        deleteButton.onclick = () => {
            tablaNotasBody.removeChild(newRow);
            guardarRegistros();
        };
        accionesCell.appendChild(deleteButton);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombreAlumno = document.getElementById('nombre-alumno').value;
        const notas = [
            parseFloat(document.getElementById('parcial1').value),
            parseFloat(document.getElementById('parcial2').value),
            parseFloat(document.getElementById('parcial3').value),
            parseFloat(document.getElementById('parcial4').value)
        ];
        agregarFilaATabla(nombreAlumno, notas);
        guardarRegistros();
        form.reset();
    });
    
    // Función para borrar todos los registros
    borrarRegistrosBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres borrar todos los registros? Esta acción es irreversible.')) {
            localStorage.removeItem(`notas_${currentUser}`);
            tablaNotasBody.innerHTML = '';
            alert('Todos los registros han sido borrados.');
        }
    });

    exportarExcelBtn.addEventListener('click', () => {
        if (typeof XLSX === 'undefined') {
            alert('La librería XLSX no se ha cargado correctamente.');
            return;
        }
        
        const tabla = document.getElementById('tabla-notas');
        const ws = XLSX.utils.table_to_sheet(tabla);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Notas Alumnos");

        XLSX.writeFile(wb, "registro_de_notas.xlsx");
    });
});
