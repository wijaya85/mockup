(function () {
  const el = document.getElementById('barChart');
  if (!el) return;
  const ctx = el.getContext('2d');

  const riskLabels = ['High Risk', 'Medium Risk', 'Low Risk'];
  const riskData   = [42, 58, 95];

  const bgColors = [
    'rgba(234, 106, 95, 0.9)',
    'rgba(244, 196, 48, 0.9)',
    'rgba(101, 185, 122, 0.9)'
  ];
  const borderColors = [
    'rgba(234, 106, 95, 1)',
    'rgba(244, 196, 48, 1)',
    'rgba(101, 185, 122, 1)'
  ];

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: riskLabels,
      datasets: [{
        label: 'Jumlah Entitas',
        data: riskData,
        backgroundColor: bgColors,
        borderColor: borderColors,
        borderWidth: 1,
        borderRadius: 6
      }]
    },
    options: {
      indexAxis: 'y',                 // kunci horizontal bar di Chart.js v3
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },   // v3: di bawah plugins.legend
        title:  { display: false },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (context) => {
              const label = context.label ?? '';
              const value = context.parsed?.x ?? context.parsed; // nilai sumbu-X (horizontal)
              return `${label}: ${value}`;
            }
          }
        }
      },
      scales: {
        x: { beginAtZero: true, grid: { display: true }, ticks: { precision: 0 } },
        y: { grid: { display: false } }
      },
      layout: { padding: { top: 8, bottom: 8, left: 8, right: 8 } }
    }
  });
})();