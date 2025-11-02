import getChartColorsArray from "Common/ChartsDynamicColor";
import ReactApexChart from "react-apexcharts";

const FileDonut = ({ dataColors }:any) => {
    var chartDonutBasicChart = getChartColorsArray(dataColors);
    const series = [44, 55, 41, 17, 15]
    var options:any = {

        chart: {
            height: 350,
            type: 'donut',
        },
        plotOptions: {
            donut: {
                size: '30%',
            }
        },
        dataLabels: {
            dropShadow: {
                enabled: false,
            }
        },
        labels: ["Images", "Documents", "Media Files", "Videos", "Others"],
        legend: {
            position: 'bottom',
            // formatter: function (val:any, opts:any) {
            //     return val + " - " + opts.w.globals.series[opts.seriesIndex]
            // }
        },
        colors: chartDonutBasicChart
    };
    return (
        <>
        
       <ReactApexChart
                dir='ltr'
            className="apex-charts"
            series={series}
            options={options}
            type="donut"
            height="350px"
        />
        
        </>

    )
}

export default FileDonut;