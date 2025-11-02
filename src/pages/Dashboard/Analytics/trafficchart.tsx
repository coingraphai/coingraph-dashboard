import getChartColorsArray from "Common/ChartsDynamicColor";
import React from "react";
import ReactApexChart from "react-apexcharts";

const TrafficChart = ({ dataColors, series }: any) => {
    const trafficChannel = getChartColorsArray(dataColors);
    const clonedSeries = series.length ? JSON.parse(JSON.stringify(series)) : [{ data: [] }];

    var options: any = {
        chart: {
            height: 300,
            type: 'bubble',
            toolbar: {
                show: false,
            }
        },
        dataLabels: {
            enabled: false
        },
        fill: {
            opacity: 0.8
        },
        grid: {
            padding: {
                top: -18
            }
        },
        xaxis: {
            tickAmount: 12,
            type: 'category',
        },
        yaxis: {
            max: 70
        },
        colors: trafficChannel
    };
    return (
        <React.Fragment>
            <ReactApexChart
                dir='ltr'
                options={options}
                // series={series}
                series={clonedSeries}
                height={300}
                type="bubble"
                className="apex-charts ms-n3"
            />
        </React.Fragment>
    );

}

export { TrafficChart }