import getChartColorsArray from "Common/ChartsDynamicColor";
import React from "react";
import ReactApexChart from "react-apexcharts";

const RealtimeSale = ({ dataColors }: any) => {
    var realTimeSalesColors = getChartColorsArray(dataColors);

    const series = [{
        name: 'Search Engine Traffic',
        data: [74, 83, 89, 97, 97, 97, 74]
    }, {
        name: 'Direct Traffic',
        data: [46, 57, 59, 54, 97, 97, 84]
    }];
    var options: any = {
        chart: {
            height: 350,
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
        colors: realTimeSalesColors,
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
    };
    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={options}
                series={series}
                type="bar"
                height="300"
                className="apex-charts ms-n3"
              
            />
        </React.Fragment>
    );

}

//  sales_Report Charts
const SalesReportColors = ({ dataColors }: any) => {
    const SalesReportColors = getChartColorsArray(dataColors);
    const series = [{
        name: 'This Month',
        data: [45, 74, 36, 69, 84, 110, 92]
    }, {
        name: 'Last Month',
        data: [11, 18, 20, 32, 46, 65, 73]
    }];
    var options: any = {
        chart: {
            height: 333,
            type: 'area',
            toolbar: {
                show: false
            }
        },
        grid: {
            padding: {
                top: 0,
                right: 2,
                bottom: 0,
            },
        },
        legend: {
            show: true,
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
        colors: SalesReportColors,
        xaxis: {
            type: 'datetime',
            categories: ["02/01/2023 GMT", "02/02/2023 GMT", "02/03/2023 GMT", "02/04/2023 GMT", "02/05/2023 GMT", "02/06/2023 GMT", "02/07/2023 GMT"]
        },
        yaxis: {
            labels: {
                show: true,
                formatter: function (y: any) {
                    return y.toFixed(0) + "k";
                }
            },
        },
    };

    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={options}
                series={series}
                type="area"
                height="333"
                className="apex-charts"
            />
        </React.Fragment>
    );
}

// Sync Status
var SyncStatusBreakdownColors = ({ dataColors }: any) => {
    const syncStatusBreakdown = getChartColorsArray(dataColors);

    const series = [{
        name: 'Synced',
        data: [44, 55, 41, 37, 22, 43, 21]
    }, {
        name: 'Sync Needed',
        data: [53, 32, 33, 52, 13, 43, 32]
    }, {
        name: 'Never Synced',
        data: [12, 17, 11, 9, 15, 11, 20]
    }, {
        name: 'Review Needed',
        data: [9, 7, 5, 8, 6, 9, 4]
    }];
    var option: any = {
        chart: {
            type: 'bar',
            height: 365,
            stacked: true,
            toolbar: {
                show: false,
            }
        },
        plotOptions: {
            bar: {
                horizontal: true,
                columnHight: '40%',
            },
        },
        grid: {
            show: true,
            padding: {
                top: -20,
                right: 0,
                bottom: -10,
            },
        },
        dataLabels: {
            enabled: false
        },
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
        },
        yaxis: {
            title: {
                text: undefined
            },
        },
        fill: {
            opacity: 1
        },
        legend: {
            show: false,
        },
        colors: syncStatusBreakdown,
    };

    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={option}
                series={series}
                type="bar"
                height="363"
                className="apex-charts"
              
            />
        </React.Fragment>
    );

};


// realized_rate charts
var RealizedRateColors = ({ dataColors }: any) => {
    const realizedRateColors = getChartColorsArray(dataColors);

    const series = [{
        name: 'Read',
        data: [80, 50, 30, 40, 100, 20],
    },
    {
        name: 'Delivery',
        data: [20, 30, 40, 80, 20, 80],
    },
    {
        name: 'Failed',
        data: [44, 76, 78, 13, 43, 10],
    }
    ];
    var option: any = {
        chart: {
            height: 340,
            type: 'radar',
            toolbar: {
                show: false
            },
        },
        stroke: {
            width: 1
        },
        fill: {
            opacity: 0.2
        },
        markers: {
            size: 3,
            hover: {
                size: 4,
            }
        },
        tooltip: {
            y: {
                formatter: function (val: any) {
                    return val
                }
            }
        },
        colors: realizedRateColors,
        xaxis: {
            categories: ['2018', '2019', '2020', '2021', '2022', '2023'],
        }
    };

    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={option}
                series={series}
                type="radar"
                height="305"
                className="apex-charts"
            />
        </React.Fragment>
    );

}

var EmailSentColors = ({ dataColors }: any) => {
    const emailSentColors = getChartColorsArray(dataColors);


    const series = [63, 87, 33];
    var option: any = {
        chart: {
            height: 400,
            type: 'radialBar',
        },
        plotOptions: {
            radialBar: {
                track: {
                    background: ["#3762ea", "#2dcb73", "#1e1a22"],
                    opacity: 0.15,
                },
                dataLabels: {
                    name: {
                        fontSize: '22px',
                    },
                    value: {
                        fontSize: '16px',
                    },
                    total: {
                        show: true,
                        label: 'Total',
                        formatter: function (w: any) {
                            return 1793
                        }
                    }
                },
            }
        },
        legend: {
            show: true,
            position: 'bottom',
        },
        labels: ['Sent', 'Received', 'Failed'],
        colors: emailSentColors
    };

    return (
        <React.Fragment>
           <ReactApexChart
                dir='ltr'
                options={option}
                series={series}
                type="radialBar"
                height="337"
            />
        </React.Fragment>
    );

}

export { RealtimeSale, SalesReportColors, SyncStatusBreakdownColors, RealizedRateColors, EmailSentColors }