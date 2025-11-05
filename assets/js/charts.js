var options = {
  colors: ['#C98787', '#EECED3'], // الألوان الجديدة (بني محمر وزهري فاتح)
  series: [
    {
      name: 'series1',
      data: [31, 40, 28, 51, 42, 109, 100]
    }, 
    {
      name: 'series2',
      data: [11, 32, 45, 32, 34, 52, 41]
    }
  ],
  chart: {
    height: 350,
    type: 'area'
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'smooth'
  },
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.7,
      opacityTo: 0.3,
    }
  },
  xaxis: {
    type: 'datetime',
    categories: [
      "2018-09-19T00:00:00.000Z", 
      "2018-09-19T01:30:00.000Z", 
      "2018-09-19T02:30:00.000Z", 
      "2018-09-19T03:30:00.000Z", 
      "2018-09-19T04:30:00.000Z", 
      "2018-09-19T05:30:00.000Z", 
      "2018-09-19T06:30:00.000Z"
    ]
  },
  tooltip: {
    x: {
      format: 'dd/MM/yy HH:mm'
    }
  }
};

var chart = new ApexCharts(document.querySelector("#chart"), options);
chart.render();
      


          var options = {
          colors: ['#eeced3'] ,
          series: [85],
          chart: {
          height: 350,
          type: 'radialBar',
          toolbar: {
            show: true
          }
        },
        plotOptions: {
          radialBar: {
            startAngle: -135,
            endAngle: 225,
             hollow: {
              margin: 0,
              size: '70%',
              background: '#fff',
              image: undefined,
              imageOffsetX: 0,
              imageOffsetY: 0,
              position: 'front',
              dropShadow: {
                enabled: true,
                top: 3,
                left: 0,
                blur: 4,
                opacity: 0.5
              }
            },
            track: {
              background: '#fff',
              strokeWidth: '67%',
              margin: 0, // margin is in pixels
              dropShadow: {
                enabled: true,
                top: -3,
                left: 0,
                blur: 4,
                opacity: 0.7
              }
            },
        
            dataLabels: {
              show: true,
              name: {
                offsetY: -10,
                show: true,
                color: '#888888dd',
                fontSize: '17px'
              },
              value: {
                formatter: function(val) {
                  return parseInt(val);
                },
                color: '#111111d3',
                fontSize: '36px',
                show: true,
              }
            }
          }
        },
        fill: {
          type: 'gradient',
          gradient: {
            shade: 'dark',
            type: 'horizontal',
            shadeIntensity: 0.5,
            gradientToColors: ['#c98787da'],
            inverseColors: true,
            opacityFrom: 1,
            opacityTo: 1,
            stops: [0, 100]
          }
        },
        stroke: {
          lineCap: 'round'
        },
        labels: ['النسبة'],
        };

        var chart = new ApexCharts(document.querySelector("#chart1"), options);
        chart.render();
      
      
   var options = {
  series: [
    {
      data: [
        { x: '2021', y: [2800, 4500] },
        { x: '2022', y: [3200, 4100] },
        { x: '2023', y: [2950, 7800] },
        { x: '2024', y: [3000, 4600] },
        { x: '2025', y: [3500, 6100] }
      ]
    }
  ],
  chart: {
    height: 350,
    type: 'rangeBar',
    zoom: { enabled: false }
  },
  plotOptions: {
    bar: {
      isDumbbell: true,
      columnWidth: 10,
      // خليت الألوان متناسقة مع باقي المخططات
      dumbbellColors: [['#C98787', '#EECED3']],
      stroke: {
        colors: ['#EECED3'], // بدل الأسود
        width: 3
      }
    }
  },
  fill: {
    type: 'gradient',
    gradient: {
      type: 'vertical',
      gradientToColors: ['#EECED3'],
      inverseColors: true,
      stops: [0, 100]
    }
  },
  legend: {
    show: true,
    position: 'top',
    horizontalAlign: 'left',
    customLegendItems: ['القيمة الدنيا', 'القيمة العليا'],
    labels: { colors: '#C98787' }
  },
  xaxis: {
    tickPlacement: 'on',
    labels: { style: { colors: '#C98787', fontWeight: 600 } }
  },
  colors: ['#C98787'] // اللون الأساسي للبني المحمر
};

var chart = new ApexCharts(document.querySelector("#chart2"), options);
chart.render();


var options = {
  series: [14, 23, 21, 17, 15, 10, 12, 17, 21],
  chart: {
    type: 'polarArea',
  },
  colors: ['#C98787', '#EECED3', '#C98787', '#EECED3', '#C98787', '#EECED3', '#C98787', '#EECED3', '#C98787'], // نفس ألوان الداشبورد
  stroke: {
    colors: ['#fff'], // فواصل بيضاء
  },
  fill: {
    opacity: 0.8
  },
  responsive: [{
    breakpoint: 480,
    options: {
      chart: { width: 200 },
      legend: { position: 'bottom' }
    }
  }]
};

var chart = new ApexCharts(document.querySelector("#chart3"), options);
chart.render();
