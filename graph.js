const ctx = document.getElementById('networkChart');

const nodes = [
  { id: 'Mining' },
  { id: 'Processing' },
  { id: 'Export' },
  { id: 'Domestic Market' },
  { id: 'China' },
  { id: 'India' }
];

const edges = [
  { source: 'Mining', target: 'Processing' },
  { source: 'Mining', target: 'Export' },
  { source: 'Processing', target: 'Domestic Market' },
  { source: 'Processing', target: 'Export' },
  { source: 'Export', target: 'China' },
  { source: 'Export', target: 'India' }
];

new Chart(ctx, {
  type: 'forceDirectedGraph',   // 🔥 ini penting
  data: {
    datasets: [{
      label: 'Network',
      data: nodes,
      edges: edges,
      borderColor: '#999',
      backgroundColor: '#1f77b4',
      pointRadius: 8
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    simulation: {
      forces: {
        repulsion: 200,
        link: 0.1
      }
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  }
});