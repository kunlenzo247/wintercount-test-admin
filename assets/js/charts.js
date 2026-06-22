/* Chart.js initialization helpers */

const ChartColors = {
  primary: '#2563EB',
  primaryLight: 'rgba(37, 99, 235, 0.1)',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#06B6D4',
  grid: 'rgba(148, 163, 184, 0.15)',
  text: '#64748B',
};

function getChartDefaults() {
  const isDark = document.documentElement.classList.contains('dark');
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: isDark ? '#94A3B8' : '#64748B', font: { family: 'Inter', size: 12 } } },
      tooltip: {
        backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
        titleColor: isDark ? '#F1F5F9' : '#0F172A',
        bodyColor: isDark ? '#94A3B8' : '#64748B',
        borderColor: isDark ? '#334155' : '#E2E8F0',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
      }
    },
    scales: {
      x: { grid: { color: ChartColors.grid }, ticks: { color: ChartColors.text, font: { family: 'Inter', size: 11 } } },
      y: { grid: { color: ChartColors.grid }, ticks: { color: ChartColors.text, font: { family: 'Inter', size: 11 } }, beginAtZero: true }
    }
  };
}

function initRevenueChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      datasets: [{
        label: 'Revenue',
        data: [42000, 48000, 45000, 58000, 62000, 71000, 68000, 82000, 79000, 91000, 88000, 102000],
        borderColor: ChartColors.primary,
        backgroundColor: ChartColors.primaryLight,
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 6,
      }]
    },
    options: { ...getChartDefaults(), plugins: { ...getChartDefaults().plugins, legend: { display: false } } }
  });
}

function initUserGrowthChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [
        { label: 'New Users', data: [320, 450, 380, 520, 610, 740], backgroundColor: ChartColors.primary, borderRadius: 6 },
        { label: 'Returning', data: [280, 310, 350, 420, 480, 550], backgroundColor: ChartColors.info, borderRadius: 6 }
      ]
    },
    options: getChartDefaults()
  });
}

function initActivityChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Active', 'Idle', 'Offline'],
      datasets: [{ data: [68, 22, 10], backgroundColor: [ChartColors.success, ChartColors.warning, ChartColors.danger], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, cutout: '70%', plugins: { legend: { position: 'bottom', labels: { padding: 16, usePointStyle: true } } } }
  });
}

function initConversionChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [{ label: 'Conversion Rate', data: [2.4, 3.1, 2.8, 4.2], borderColor: ChartColors.success, backgroundColor: 'rgba(34, 197, 94, 0.1)', fill: true, tension: 0.4 }]
    },
    options: getChartDefaults()
  });
}

function initDeviceChart(canvasId) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Desktop', 'Mobile', 'Tablet'],
      datasets: [{ data: [58, 32, 10], backgroundColor: [ChartColors.primary, ChartColors.info, ChartColors.warning], borderWidth: 0 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
  });
}

function initAllCharts() {
  initRevenueChart('revenueChart');
  initUserGrowthChart('userGrowthChart');
  initActivityChart('activityChart');
  initConversionChart('conversionChart');
  initDeviceChart('deviceChart');
  initRevenueChart('analyticsRevenueChart');
  initUserGrowthChart('analyticsUserChart');
}

document.addEventListener('DOMContentLoaded', () => {
  if (typeof Chart !== 'undefined') initAllCharts();
});
