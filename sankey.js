const ctx = document.getElementById('sankeyChart');

const data = {
  datasets: [{
    label: 'Sankey Flow',
    data: [
      { from: 'Coal Mining', to: 'Processing', flow: 120 },
      { from: 'Coal Mining', to: 'Export', flow: 80 },
      { from: 'Processing', to: 'Domestic Market', flow: 60 },
      { from: 'Processing', to: 'Export', flow: 60 },
      { from: 'Export', to: 'China', flow: 70 },
      { from: 'Export', to: 'India', flow: 70 }
    ],
    colorFrom: (c) => '#4e79a7',
    colorTo: (c) => '#f28e2c',
    colorMode: 'gradient',
    borderWidth: 1
  }]
};

const config = {
  type: 'sankey',
  data: data,
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const v = context.raw;
            return `${v.from} → ${v.to}: ${v.flow}`;
          }
        }
      }
    }
  }
};

new Chart(ctx, config);