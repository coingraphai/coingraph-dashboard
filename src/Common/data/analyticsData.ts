function generateData(count: any, yrange: any) {
    var i = 0;
    var series = [];
    while (i < count) {
        var x = (i + 1).toString();
        var y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;

        series.push({
            x: x,
            y: y
        });
        i++;
    }
    return series;
};

const generateBubbleChartData = (baseval: any, count: any, yrange: any) => {
    var i = 0;
    var series = [];
    while (i < count) {
        var x = Math.floor(Math.random() * (750 - 1 + 1)) + 1;
        var y =
            Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
        var z = Math.floor(Math.random() * (75 - 15 + 1)) + 15;

        series.push([x, y, z]);
        baseval += 86400000;
        i++;
    }
    return series;
};


const widgetData = [
    {
        id: 1,
        name: "Total Sessions",
        end: 154.79,
        icon: "arrow-up",
        color: "success",
        persent: "06.41",
        duration: "Last Month",
        img: "activity",
        imgColor: "success",
        suffix: "k",
        decimals: 2
    },
    {
        id: 2,
        name: "Avg. Visit Duration",
        end: 1.57,
        icon: "arrow-up",
        color: "success",
        persent: "17.52",
        duration: "Last Month",
        img: "magnet",
        imgColor: "primary",
        suffix: "sec",
        decimals: 2
    },
    {
        id: 3,
        name: "Impressions",
        end: 1784,
        icon: "arrow-down",
        color: "danger",
        persent: "07.26",
        duration: "Last Week",
        img: "optical-audio",
        imgColor: "info",
        decimals: 0
    },
    {
        id: 4,
        name: "Total Views",
        end: 136.19,
        icon: "arrow-up",
        color: "success",
        persent: "09.33",
        duration: "Last Month",
        img: "eye",
        imgColor: "warning",
        suffix: "k",
        decimals: 2
    },
]
// weekly visitors chart

const weeklyVisitorCurrentYear = [{
    name: 'Visitors',
    data: [80, 87, 67, 110, 40, 87],
},
{
    name: 'Returning Visitors',
    data: [20, 30, 40, 80, 20, 80],
}
];

const WeeklyVisitorLastYear = [{
    name: 'Visitors',
    data: [89, 57, 19, 96, 44, 56],
},
{
    name: 'Returning Visitors',
    data: [60, 120, 80, 20, 10, 50],
}];

//  Sales Funnel Chart

const SalesFunnelThisYear = {
    data: [44, 55, 41, 17],
};

const SalesFunnelLastYear = {
    data: [18, 44, 82, 56],
};

// Audience Sessions by Country
const AudienceThisYear = [
    {
        name: 'Jan',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'Feb',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'Mar',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'Apr',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'May',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'Jun',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'Jul',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'Aug',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    },
    {
        name: 'Nov',
        data: generateData(12, {
            min: 0,
            max: 90
        })
    }
]

const AudienceThatYear = [
    {
        name: 'Jan',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'Feb',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'Mar',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'Apr',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'May',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'Jun',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'Jul',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'Aug',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    },
    {
        name: 'Nov',
        data: generateData(12, {
            min: 0,
            max: 50
        })
    }
]

// Traffic Channel
const TrafficChannelthis = [{
    name: 'Users',
    data: generateBubbleChartData(new Date('11 Feb 2017 GMT').getTime(), 20, {
        min: 10,
        max: 60
    })
},
{
    name: 'Conversation',
    data: generateBubbleChartData(new Date('12 Feb 2017 GMT').getTime(), 20, {
        min: 10,
        max: 60
    })
}
];

const TrafficChannellast = [{
    name: 'Users',
    data: generateBubbleChartData(new Date('11 Feb 2017 GMT').getTime(), 20, {
        min: 10,
        max: 30
    })
},
{
    name: 'Conversation',
    data: generateBubbleChartData(new Date('12 Feb 2017 GMT').getTime(), 20, {
        min: 10,
        max: 30
    })
}
];


export { widgetData, weeklyVisitorCurrentYear, WeeklyVisitorLastYear, SalesFunnelThisYear, SalesFunnelLastYear, AudienceThisYear, AudienceThatYear, TrafficChannelthis, TrafficChannellast }