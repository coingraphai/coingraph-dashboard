import getChartColorsArray from "Common/ChartsDynamicColor";
import React from "react";
import ReactApexChart from "react-apexcharts";

const OverviewChart = ({ dataColors }: any) => {
    const overviewChart = getChartColorsArray(dataColors);
    var series = [{
        name: 'Website',
        data: [12, 14, 28, 25, 19, 23, 21, 23, 20, 18, 12, 28, 28, 25, 19, 23, 18, 29, 23, 27, 18, 29, 23, 25, 20, 30, 23, 29, 22, 27, 33]
    },
    {
        name: 'Social Media',
        data: [26, 24, 18, 29, 23, 27, 24, 27, 22, 25, 24, 29, 18, 29, 23, 27, 18, 29, 23, 29, 14, 14, 18, 29, 18, 29, 21, 27, 29, 23, 24]
    }
    ];
    var options: any = {
        chart: {
            type: 'bar',
            height: 250,
            stacked: true,
            toolbar: {
                show: false
            }
        },
        plotOptions: {
            bar: {
                columnWidth: '60%',
                borderRadius: 5,
                lineCap: 'round',
                borderRadiusOnAllStackedSeries: true

            },
        },
        colors: overviewChart,
        fill: {
            opacity: 1
        },
        dataLabels: {
            enabled: false,
            textAnchor: 'top',
        },
        grid: {
            padding: {
                top: -20,
                right: 0,
            }
        },
        legend: {
            show: false,
            position: 'top',
            horizontalAlign: 'right',
        },
        xaxis: {
            type: 'datetime',
            categories: ['06/01/2023 GMT', '06/02/2023 GMT', '06/03/2023 GMT', '06/04/2023 GMT',
                '06/05/2023 GMT', '06/06/2023 GMT', '06/07/2023 GMT', '06/08/2023 GMT', '06/09/2023 GMT',
                '06/10/2023 GMT', '06/11/2023 GMT', '06/12/2023 GMT', '06/13/2023 GMT', '06/14/2023 GMT', '06/15/2023 GMT', '06/16/2023 GMT', '06/17/2023 GMT',
                '06/18/2023 GMT', '06/19/2023 GMT', '06/20/2023 GMT', '06/21/2023 GMT', '06/22/2023', '06/23/2023', '06/24/2023', '06/25/2023', '06/26/2023', '06/27/2023', '06/28/2023', '06/29/2023', '06/30/2023', '06/31/2023'
            ],
            labels: {
                rotate: -90
            },
            axisTicks: {
                show: true,
            },
            axisBorder: {
                show: true,
                stroke: {
                    width: 1
                },
            },
        },
    };
    return (
        <React.Fragment>
            <ReactApexChart
                dir='ltr'
                options={options}
                series={series}
                height="250"
                type="bar"
                className="apex-charts ms-n3"
            />
        </React.Fragment>
    );
}

const WeeklyVisitorChart = ({ dataColors, series }: any) => {
    const overviewChart = getChartColorsArray(dataColors);
    const clonedSeries = series.length ? JSON.parse(JSON.stringify(series)) : [{ data: [] }];
    var options: any = {
        chart: {
            height: 335,
            type: 'radar',
            dropShadow: {
                enabled: true,
                blur: 1,
                left: 1,
                top: 1
            },
            toolbar: {
                show: false
            },
        },
        stroke: {
            width: 2
        },
        fill: {
            opacity: 0.2
        },
        markers: {
            size: 0
        },
        colors: overviewChart,
        xaxis: {
            categories: ['2017', '2018', '2019', '2020', '2022', '2023']
        }
    };
    return (
        <React.Fragment>
            <ReactApexChart
                dir='ltr'
                options={options}
                // series={series}
                series={clonedSeries}
                height="335"
                type="radar"
                className="apex-charts"
            />
        </React.Fragment>
    );
}





const SalesFunnelChart = ({ dataColors, series }: any) => {
    const funnelChart = getChartColorsArray(dataColors);
    // const clonedSeries = series.length ? JSON.parse(JSON.stringify(series)) : [{ data: [] }];
    const clonedSeries = Array.isArray(series) && series.length ? [...series] : [43, 22, 53, 21];
    var options: any = {
        chart: {
            height: 325,
            type: 'donut',
        },
        labels: ["Prospects", "Leads", "Sales", "Deals"],
        legend: {
            position: 'bottom'
        },
        dataLabels: {
            dropShadow: {
                enabled: false,
            }
        },
        colors: funnelChart
    };
    if (!series || !Array.isArray(series.data)) {
        return null;
    }
    return (
        <React.Fragment>
            <ReactApexChart
                dir='ltr'
                options={options}
                // series={series.data}
                series={clonedSeries}
                height={325}
                type="donut"
                className="apex-charts"
            />
        </React.Fragment>
    );
}

const SalesReportChart = ({ dataColors }: any) => {
    const reportChart = getChartColorsArray(dataColors);
    var series = [{
        name: 'Order',
        data: [45, 74, 36, 69, 84, 97, 92]
    }, {
        name: 'Return',
        data: [11, 18, 24, 32, 46, 65, 73]
    }];
    var options: any = {
        chart: {
            height: 225,
            type: 'area',
            toolbar: {
                show: false
            }
        },
        grid: {
            padding: {
                top: -20,
                bottom: 0,
            },
        },
        legend: {
            show: false,
            position: 'top',
            horizontalAlign: 'right',
            offsetY: "-50px",
        },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                inverseColors: false,
                opacityFrom: 0.4,
                opacityTo: 0,
            },
        },
        dataLabels: {
            enabled: false
        },
        stroke: {
            curve: 'stepline',
        },
        colors: reportChart,
        xaxis: {
            type: 'datetime',
            categories: ["02/01/2023 GMT", "02/02/2023 GMT", "02/03/2023 GMT", "02/04/2023 GMT", "02/05/2023 GMT", "02/06/2023 GMT", "02/07/2023 GMT"]
        },
    };
    return (
        <React.Fragment>
            <ReactApexChart
                dir='ltr'
                options={options}
                series={series}
                height="225"
                type="area"
                className="apex-charts ms-n3"
            />
        </React.Fragment>
    );
}

const TeamReportChart = ({ dataColors }: any) => {
    const teamChart = getChartColorsArray(dataColors);
    var series = [83];
    var options: any = {
        chart: {
            type: 'radialBar',
            height: 315,
            sparkline: {
                enabled: true
            },
        },
        plotOptions: {
            radialBar: {
                startAngle: -90,
                endAngle: 90,
                track: {
                    background: "#e7e7e7",
                    strokeWidth: '80%',
                },
                dataLabels: {
                    name: {
                        show: false
                    },
                    value: {
                        offsetY: -15,
                        fontWeight: 'bold',
                        fontSize: '18px',
                    }
                }
            }
        },
        grid: {
            padding: {
                top: -20
            }
        },
        fill: {
            type: 'gradient',
            gradient: {
                shade: 'light',
                shadeIntensity: 0.4,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 1,
                stops: [0, 50, 53, 91]
            },
        },
        labels: ['Average Results'],
        colors: teamChart
    };
    return (
        <React.Fragment>
            <ReactApexChart
                dir='ltr'
                options={options}
                series={series}
                height="315"
                type="radialBar"
                className="apex-charts"
            />
        </React.Fragment>
    );
}
export { OverviewChart, WeeklyVisitorChart, SalesFunnelChart, SalesReportChart, TeamReportChart }