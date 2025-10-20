var React = require('react');
var Chart = require('chart.js/auto');

module.exports = function PieChart(props) {
  var canvasRef = React.useRef();

  React.useEffect(function () {
    try {
      var ctx = canvasRef.current.getContext('2d');
      var chart = new Chart(ctx, { type: 'pie', data: props.data, options: { responsive: true, plugins: { legend: { display: false } } } });
      return function () { chart.destroy(); };
    } catch (err) {
      console.error('[pieChart] init error', err);
    }
  }, [props.data]);

  return React.createElement('canvas', { ref: canvasRef });
};
