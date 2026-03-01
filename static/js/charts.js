document.addEventListener('DOMContentLoaded', function () {
    // Función para generar colores bonitos
    function getColor(index) {
        const colors = [
            '#28a745', '#007bff', '#ffc107', '#dc3545', '#6f42c1',
            '#20c997', '#fd7e14', '#e83e8c', '#17a2b8', '#343a40',
            '#f8c146', '#d63384', '#198754', '#0d6efd', '#6c757d'
        ];
        return colors[index % colors.length];
    }

    // === INGRESOS ===
    const ingresosCtx = document.getElementById('chartIngresos').getContext('2d');
    const ingresosData = window.chartData.ingresos.data;
    const ingresosLabels = window.chartData.ingresos.labels;

    // Ordenar de mayor a menor
    const ingresosCombined = ingresosLabels.map((label, i) => ({
        label, value: ingresosData[i]
    })).sort((a, b) => b.value - a.value);

    const ingresosSortedLabels = ingresosCombined.map(x => x.label);
    const ingresosSortedData = ingresosCombined.map(x => x.value);

    new Chart(ingresosCtx, {
        type: 'doughnut',
        data: {
            labels: ingresosSortedLabels,
            datasets: [{
                data: ingresosSortedData,
                backgroundColor: ingresosSortedData.map((_, i) => getColor(i)),
                borderColor: '#fff',
                borderWidth: 3,
                hoverBorderWidth: 6
            }]
        },
        options: {
            responsive: true,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: { size: 13, weight: 'bold' },
                        color: '#333',
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                                    const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                    return {
                                        text: `${label}: $${value.toLocaleString()} (${percentage}%)`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        strokeStyle: '#fff',
                                        lineWidth: 3,
                                        hidden: false,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                            return `${context.label}: $${value.toLocaleString()} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });

    // === GASTOS (igual pero en tonos rojos) ===
    const gastosCtx = document.getElementById('chartGastos').getContext('2d');
    const gastosData = window.chartData.gastos.data;
    const gastosLabels = window.chartData.gastos.labels;

    const gastosCombined = gastosLabels.map((label, i) => ({
        label, value: gastosData[i]
    })).sort((a, b) => b.value - a.value);

    const gastosSortedLabels = gastosCombined.map(x => x.label);
    const gastosSortedData = gastosCombined.map(x => x.value);

    new Chart(gastosCtx, {
        type: 'doughnut',
        data: {
            labels: gastosSortedLabels,
            datasets: [{
                data: gastosSortedData,
                backgroundColor: gastosSortedData.map((_, i) => 
                    ['#dc3545', '#e83e8c', '#fd7e14', '#ffc107', '#6f42c1', '#198754', '#0d6efd'][i] || '#888'
                ),
                borderColor: '#fff',
                borderWidth: 3,
                hoverBorderWidth: 6
            }]
        },
        options: {
            responsive: true,
            cutout: '65%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: { size: 13, weight: 'bold' },
                        color: '#333',
                        generateLabels: function(chart) {
                            const data = chart.data;
                            if (data.labels.length && data.datasets.length) {
                                return data.labels.map((label, i) => {
                                    const value = data.datasets[0].data[i];
                                    const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                                    const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                    return {
                                        text: `${label}: $${value.toLocaleString()} (${percentage}%)`,
                                        fillStyle: data.datasets[0].backgroundColor[i],
                                        strokeStyle: '#fff',
                                        lineWidth: 3,
                                        index: i
                                    };
                                });
                            }
                            return [];
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                            return `${context.label}: $${value.toLocaleString()} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
});