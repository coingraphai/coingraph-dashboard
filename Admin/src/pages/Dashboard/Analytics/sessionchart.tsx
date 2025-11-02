import getChartColorsArray from "Common/ChartsDynamicColor";
import React from "react";
import ReactApexChart from "react-apexcharts";

const SessionCountryChart = ({ dataColors, series }: any) => {
    const sessionChart = getChartColorsArray(dataColors);
    const clonedSeries = series.length ? JSON.parse(JSON.stringify(series)) : [{ data: [] }];

    var options: any = {
        chart: {
            height: 300,
            type: 'heatmap',
            toolbar: {
                show: false
            }
        },
        dataLabels: {
            enabled: false
        },
        colors: [sessionChart[0]],
        grid: {
            padding: {
                top: -22,
                right: 0,
                bottom: 0,
            },
        },
        stroke: {
            colors: [sessionChart[1]]
        }
    };
    return (
        <React.Fragment>
            <ReactApexChart
                dir='ltr'
                options={options}
                // series={series}
                series={clonedSeries}
                height="300"
                type="heatmap"
                className="apex-charts ms-n3"
            />
        </React.Fragment>
    );
}

export { SessionCountryChart }