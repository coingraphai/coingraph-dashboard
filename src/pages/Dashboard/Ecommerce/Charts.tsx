import getChartColorsArray from "Common/ChartsDynamicColor";
import React from "react";
import ReactApexChart from "react-apexcharts";

const RevenueChart = ({ dataColors }: any) => {
    const revenueChart = getChartColorsArray(dataColors);
    var series = [{
        name: 'Total Revenue',
        type: 'area',
        data: [
            [1346277600000, 31.46],
            [1346364000000, 31.27],
            [1346709600000, 31.43],
            [1346796000000, 32.26],
            [1346882400000, 32.79],
            [1346968800000, 32.46],
            [1347228000000, 32.13],
            [1347314400000, 32.43],
            [1347400800000, 32.42],
            [1347487200000, 32.81],
            [1347573600000, 33.34],
            [1347832800000, 33.41],
            [1347919200000, 32.57],
            [1348005600000, 33.12],
            [1348092000000, 34.53],
            [1348178400000, 33.83],
            [1348437600000, 33.41],
            [1348524000000, 32.90],
            [1348610400000, 32.53],
            [1348696800000, 32.80],
            [1348783200000, 32.44],
            [1349042400000, 32.62],
            [1349128800000, 32.57],
            [1349215200000, 32.60],
            [1349301600000, 32.68],
            [1349388000000, 32.47],
            [1349647200000, 32.23],
            [1349733600000, 31.68],
            [1349820000000, 31.51],
            [1349906400000, 31.78],
            [1349992800000, 31.94],
            [1350252000000, 32.33],
            [1350338400000, 33.24],
            [1350424800000, 33.44],
            [1350511200000, 33.48],
            [1350597600000, 33.24],
            [1350856800000, 33.49],
            [1350943200000, 33.31],
            [1351029600000, 33.36],
            [1351116000000, 33.40],
            [1351202400000, 34.01],
            [1351638000000, 34.02],
            [1351724400000, 34.36],
            [1351810800000, 34.39],
            [1352070000000, 34.24],
            [1352156400000, 34.39],
            [1352242800000, 33.47],
            [1352329200000, 32.98],
            [1352415600000, 32.90],
            [1352674800000, 32.70],
            [1352761200000, 32.54],
            [1352847600000, 32.23],
            [1352934000000, 32.64],
            [1353020400000, 32.65],
            [1353279600000, 32.92],
            [1353366000000, 32.64],
            [1353452400000, 32.84],
            [1353625200000, 33.40],
            [1353884400000, 33.30],
            [1353970800000, 33.18],
            [1354057200000, 33.88],
            [1354143600000, 34.09],
            [1354230000000, 34.61],
            [1354489200000, 34.70],
            [1354575600000, 35.30],
            [1354662000000, 35.40],
            [1354748400000, 35.14],
            [1354834800000, 35.48],
            [1355094000000, 35.75],
            [1355180400000, 35.54],
            [1355266800000, 35.96],
            [1355353200000, 35.53],
            [1355439600000, 37.56],
            [1355698800000, 37.42],
            [1355785200000, 37.49],
            [1355871600000, 38.09],
            [1355958000000, 37.87],
            [1356044400000, 37.71],
            [1356303600000, 37.53],
            [1356476400000, 37.55],
            [1356562800000, 37.30],
            [1356649200000, 36.90],
            [1356908400000, 37.68],
            [1357081200000, 38.34],
            [1357167600000, 37.75],
            [1357254000000, 38.13],
            [1357513200000, 37.94],
            [1357599600000, 38.14],
            [1357686000000, 38.66],
            [1357772400000, 38.62],
            [1357858800000, 38.09],
            [1358118000000, 38.16],
            [1358204400000, 38.15],
            [1358290800000, 37.88],
            [1358377200000, 37.73],
            [1358463600000, 37.98],
            [1358809200000, 37.95],
            [1358895600000, 38.25],
            [1358982000000, 38.10],
            [1359068400000, 38.32],
            [1359327600000, 38.24],
            [1359414000000, 38.52],
            [1359500400000, 37.94],
            [1359586800000, 37.83],
            [1359673200000, 38.34],
            [1359932400000, 38.10],
            [1360018800000, 38.51],
            [1360105200000, 38.40],
            [1360191600000, 38.07],
            [1360278000000, 39.12],
            [1360537200000, 38.64],
            [1360623600000, 38.89],
            [1360710000000, 38.81],
            [1360796400000, 38.61],
            [1360882800000, 38.63],
            [1361228400000, 38.99],
            [1361314800000, 38.77],
            [1361401200000, 38.34],
            [1361487600000, 38.55],
            [1361746800000, 38.11],
            [1361833200000, 38.59],
            [1361919600000, 39.60],
        ]
    }, {
        name: 'Total Earnings',
        type: 'line',
        data: [
            [1346277600000, 39.60],
            [1346364000000, 38.59],
            [1346709600000, 38.11],
            [1346796000000, 38.55],
            [1346882400000, 38.34],
            [1346968800000, 38.77],
            [1347228000000, 38.99],
            [1347314400000, 38.63],
            [1347400800000, 38.61],
            [1347487200000, 38.81],
            [1347573600000, 38.89],
            [1347832800000, 38.64],
            [1347919200000, 39.12],
            [1348005600000, 38.07],
            [1348092000000, 38.40],
            [1348178400000, 38.51],
            [1348437600000, 38.10],
            [1348524000000, 38.34],
            [1348610400000, 37.83],
            [1348696800000, 37.94],
            [1348783200000, 38.52],
            [1349042400000, 38.24],
            [1349128800000, 38.32],
            [1349215200000, 38.10],
            [1349301600000, 38.25],
            [1349388000000, 37.95],
            [1349647200000, 37.98],
            [1349733600000, 37.73],
            [1349820000000, 37.88],
            [1349906400000, 38.15],
            [1349992800000, 38.16],
            [1350252000000, 38.09],
            [1350338400000, 38.62],
            [1350424800000, 38.66],
            [1350511200000, 38.14],
            [1350597600000, 37.94],
            [1350856800000, 38.13],
            [1350943200000, 37.75],
            [1351029600000, 38.34],
            [1351116000000, 37.68],
            [1351202400000, 36.90],
            [1351638000000, 37.30],
            [1351724400000, 37.55],
            [1351810800000, 37.53],
            [1352070000000, 37.71],
            [1352156400000, 37.87],
            [1352242800000, 38.09],
            [1352329200000, 37.49],
            [1352415600000, 37.42],
            [1352674800000, 37.56],
            [1352761200000, 35.53],
            [1352847600000, 35.96],
            [1352934000000, 35.54],
            [1353020400000, 35.75],
            [1353279600000, 35.48],
            [1353366000000, 35.14],
            [1353452400000, 35.40],
            [1353625200000, 35.30],
            [1353884400000, 34.70],
            [1353970800000, 34.61],
            [1354057200000, 34.09],
            [1354143600000, 33.88],
            [1354230000000, 33.18],
            [1354489200000, 33.30],
            [1354575600000, 33.40],
            [1354662000000, 32.84],
            [1354748400000, 32.64],
            [1354834800000, 32.92],
            [1355094000000, 32.65],
            [1355180400000, 32.64],
            [1355266800000, 32.23],
            [1355353200000, 32.54],
            [1355439600000, 32.70],
            [1355698800000, 32.90],
            [1355785200000, 32.98],
            [1355871600000, 33.47],
            [1355958000000, 34.39],
            [1356044400000, 34.24],
            [1356303600000, 34.39],
            [1356476400000, 34.36],
            [1356562800000, 34.02],
            [1356649200000, 34.01],
            [1356908400000, 33.40],
            [1357081200000, 33.36],
            [1357167600000, 33.31],
            [1357254000000, 33.49],
            [1357513200000, 33.24],
            [1357599600000, 33.48],
            [1357686000000, 33.44],
            [1357772400000, 33.24],
            [1357858800000, 32.33],
            [1358118000000, 31.94],
            [1358204400000, 31.78],
            [1358290800000, 31.51],
            [1358377200000, 31.68],
            [1358463600000, 32.23],
            [1358809200000, 32.47],
            [1358895600000, 32.68],
            [1358982000000, 32.60],
            [1359068400000, 32.57],
            [1359327600000, 32.62],
            [1359414000000, 32.44],
            [1359500400000, 32.80],
            [1359586800000, 32.53],
            [1359673200000, 32.90],
            [1359932400000, 33.41],
            [1360018800000, 34.53],
            [1360105200000, 33.12],
            [1360191600000, 32.57],
            [1360278000000, 33.41],
            [1360537200000, 35.34],
            [1360623600000, 37.89],
            [1360710000000, 38.81],
            [1360796400000, 38.61],
            [1360882800000, 37.63],
            [1361228400000, 38.99],
            [1361314800000, 38.77],
            [1361401200000, 38.34],
            [1361487600000, 38.55],
            [1361746800000, 34.43],
            [1361833200000, 37.27],
            [1361919600000, 35.46],
        ]
    }];
    var options: any = {
        chart: {
            id: 'area-datetime',
            type: 'line',
            height: 300,
            toolbar: {
                show: false
            },
            zoom: {
                autoScaleYaxis: true
            }
        },

        stroke: {
            width: 2,
        },
        colors: revenueChart,
        grid: {
            xaxis: {
                lines: {
                    show: false
                }
            },
            yaxis: {
                lines: {
                    show: false
                }
            },
            padding: {
                right: 0
            }
        },
        yaxis: {
            tickAmount: 4,
            min: 25,
            max: 45,
            labels: {
                formatter: function (val: any) {
                    return val + "k";
                }
            }
        },
        legend: {
            position: 'top',
            horizontalAlign: 'center',
        },
        dataLabels: {
            enabled: false
        },
        markers: {
            size: 0,
            style: 'hollow',
        },
        xaxis: {
            type: 'datetime',
            min: new Date('01 Sep 2012').getTime(),
            tickAmount: 6,
        },
        tooltip: {
            x: {
                format: 'dd MMM yyyy'
            }
        },
        fill: {
            type: ['gradient', 'solid'],
            gradient: {
                type: "vertical",
                shade: 'light',
                shadeIntensity: 1,
                inverseColors: false,
                opacityFrom: 0.3,
                opacityTo: 0.1,
                stops: [0, 100]
            },
        },
    };
    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={options}
                // series={series}
                series={series.length ? series : [{ data: [] }]}
                height="300"
                type="line"
                className="apex-charts"
            />
        </React.Fragment>
    );
}


const TrafficSource = ({ dataColors, series }: any) => {
    const trafficChart = getChartColorsArray(dataColors);
    var options: any = {
        chart: {
            height: 267,
            type: 'donut',
        },
        legend: {
            show: false
        },
        dataLabels: {
            dropShadow: {
                enabled: false,
            }
        },
        colors: trafficChart
    };

    if (!series || !Array.isArray(series.data)) {
        return null; 
      }

    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={options}
                series={series.data}
                height="267"
                type="donut"
                className="apex-charts"
            />
        </React.Fragment>
    );
}

const RealTime = ({dataColors, series}: any) => {
    const realTimeChart = getChartColorsArray(dataColors);

    const clonedSeries = series.length ? JSON.parse(JSON.stringify(series)) : [{ data: [] }];
    
    var options:any = {
        chart: {
            height: 275,
            type: 'bar',
            stacked: true,
            toolbar: {
                show: false,
            }
        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '45%',
                endingShape: 'rounded'
            },
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            show: true,
            width: 1,
            colors: ['transparent']
        },
        legend: {
            show: false,
        },
        colors: realTimeChart,
        xaxis: {
            categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        },
        yaxis: {
            show: true,
        },
        grid: {
            show: true,
            padding: {
                right: 0,
            },
            borderColor: '#000',
            xaxis: {
                lines: {
                    show: true
                }
            },
            yaxis: {
                lines: {
                    show: false
                }
            },
        },
    }
    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={options}
                // series={series}
                // series={series.length ? series : [{ data: [] }]}
                series={clonedSeries}
                height="300"
                type="bar"
                className="apex-charts ms-n3"
            />
        </React.Fragment>
    );
}

const Onlinestore = ({ dataColors }: any) => {
    const onlinechart = getChartColorsArray(dataColors);  
    var series = [{
            name: "Desktops",
            data: [10, 41, 35, 51, 49, 62]
        }];
        var options:any = {
        chart: {
            height: 290,
            type: 'line',
            zoom: {
                enabled: false
            },
            toolbar: {
                show: false
            }
        },
        markers: {
            size: 4,
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'smooth'
        },
        colors: onlinechart,
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        }
    }
    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={options}
                // series={series}
                series={series.length ? series : [{ data: [] }]}
                height="290"
                type="line"
                className="apex-charts ms-n3"
            />
        </React.Fragment>
    );
}

const ConversionChart = ({ dataColors }: any) => {
    const conversionchart = getChartColorsArray(dataColors);  
    var series = [{
        name: 'Income & Expenses',
        data: [599, 510]
    }];
    var options: any = {
        chart: {
            height: 140,
            type: 'bar',
            toolbar: {
                show: false,
            }
        },
        plotOptions: {
            bar: {
                horizontal: true,
            }
        },
        dataLabels: {
            enabled: false
        },
        
        labels: ['Income', 'Expense'],
        colors: conversionchart,
        grid: {
            padding: {
                top: -20,
                right: 0,
            }
        },
        xaxis: {
            categories: ['Income', 'Expense'],
        }
    }
    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={options}
                // series={series}
                series={series.length ? series : [{ data: [] }]}
                height="140"
                type="bar"
                className="apex-charts ms-n2"
            />
        </React.Fragment>
    );
}

const WidgetChart = ({ options, dataColors, series, type, height }: any) => {
    const conversionchart = getChartColorsArray(dataColors);  
    var optionsData: any = {
        ...options,
        colors: conversionchart,
    }

    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={optionsData}
                // series={series}
                series={series.length ? series : [{ data: [] }]}
                height={height}
                type={type}
                className="apex-charts"
            />
        </React.Fragment>
    );
}
export { RevenueChart, TrafficSource, RealTime, Onlinestore, ConversionChart, WidgetChart }