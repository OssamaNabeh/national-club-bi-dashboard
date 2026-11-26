// winRateChart.js - Clustered Column & Line Chart: Wins vs Losses & Win Rate % per Sport

function createWinRateChart(data) {
    const gamePerformance = {};

    data.forEach(row => {
        if (!gamePerformance[row.Game]) {
            gamePerformance[row.Game] = {
                game: row.Game,
                wins: 0,
                losses: 0,
                matches: 0
            };
        }
        gamePerformance[row.Game].wins += row.Wins;
        gamePerformance[row.Game].losses += row.Losses;
        gamePerformance[row.Game].matches += row.Matches_Played;
    });

    const chartData = Object.values(gamePerformance).map(item => ({
        ...item,
        winRate: item.matches > 0 ? Number(((item.wins / item.matches) * 100).toFixed(1)) : 0
    }));

    chartData.sort((a, b) => b.winRate - a.winRate);

    am5.ready(function() {
        if (window.winRateChart && typeof window.winRateChart.dispose === 'function') {
            try { window.winRateChart.dispose(); } catch (e) { console.warn(e); }
        }

        const theme = getChartThemeColors();
        const root = am5.Root.new("winRateChart");
        root.setThemes([am5themes_Animated.new(root)]);

        const chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: false,
                panY: false,
                paddingLeft: 10,
                paddingRight: 15,
                paddingTop: 15,
                layout: root.verticalLayout
            })
        );

        const xRenderer = am5xy.AxisRendererX.new(root, {
            minGridDistance: 30,
            cellStartLocation: 0.15,
            cellEndLocation: 0.85
        });
        xRenderer.labels.template.setAll({
            fill: theme.text,
            fontSize: 12,
            fontWeight: "600",
            paddingTop: 8
        });
        xRenderer.grid.template.setAll({
            stroke: theme.grid,
            strokeOpacity: 0.3
        });

        const xAxis = chart.xAxes.push(
            am5xy.CategoryAxis.new(root, {
                categoryField: "game",
                renderer: xRenderer
            })
        );
        xAxis.data.setAll(chartData);

        const yRendererLeft = am5xy.AxisRendererY.new(root, {});
        yRendererLeft.labels.template.setAll({
            fill: theme.mutedText,
            fontSize: 11
        });
        yRendererLeft.grid.template.setAll({
            stroke: theme.grid,
            strokeDasharray: [4, 4]
        });

        const yAxisLeft = chart.yAxes.push(
            am5xy.ValueAxis.new(root, {
                min: 0,
                renderer: yRendererLeft
            })
        );

        const yRendererRight = am5xy.AxisRendererY.new(root, {
            opposite: true
        });
        yRendererRight.labels.template.setAll({
            fill: theme.mutedText,
            fontSize: 11
        });
        yRendererRight.grid.template.set("forceHidden", true);

        const yAxisRight = chart.yAxes.push(
            am5xy.ValueAxis.new(root, {
                min: 40,
                max: 100,
                numberFormat: "#'%'",
                renderer: yRendererRight
            })
        );

        // Wins Column Series
        const winsSeries = chart.series.push(
            am5xy.ColumnSeries.new(root, {
                name: "Matches Won",
                xAxis: xAxis,
                yAxis: yAxisLeft,
                valueYField: "wins",
                categoryXField: "game",
                fill: am5.color(0x10b981),
                tooltip: am5.Tooltip.new(root, {
                    labelText: "[bold]{categoryX}[/]\nWins: {valueY.formatNumber('#,###')}"
                })
            })
        );
        winsSeries.columns.template.setAll({
            cornerRadiusTL: 5,
            cornerRadiusTR: 5,
            strokeOpacity: 0,
            width: am5.percent(80)
        });

        // Losses Column Series
        const lossesSeries = chart.series.push(
            am5xy.ColumnSeries.new(root, {
                name: "Matches Lost",
                xAxis: xAxis,
                yAxis: yAxisLeft,
                valueYField: "losses",
                categoryXField: "game",
                fill: am5.color(0xf43f5e),
                tooltip: am5.Tooltip.new(root, {
                    labelText: "[bold]{categoryX}[/]\nLosses: {valueY.formatNumber('#,###')}"
                })
            })
        );
        lossesSeries.columns.template.setAll({
            cornerRadiusTL: 5,
            cornerRadiusTR: 5,
            strokeOpacity: 0,
            width: am5.percent(80)
        });

        // Win Rate Line Series
        const rateSeries = chart.series.push(
            am5xy.SmoothedXLineSeries.new(root, {
                name: "Win Rate (%)",
                xAxis: xAxis,
                yAxis: yAxisRight,
                valueYField: "winRate",
                categoryXField: "game",
                stroke: am5.color(0xf59e0b),
                tooltip: am5.Tooltip.new(root, {
                    labelText: "[bold]{categoryX} Win Rate[/]: {valueY}%"
                })
            })
        );
        rateSeries.strokes.template.setAll({
            strokeWidth: 3
        });
        rateSeries.bullets.push(function() {
            return am5.Bullet.new(root, {
                sprite: am5.Circle.new(root, {
                    radius: 5,
                    fill: am5.color(0xf59e0b),
                    stroke: theme.surface,
                    strokeWidth: 2
                })
            });
        });

        winsSeries.data.setAll(chartData);
        lossesSeries.data.setAll(chartData);
        rateSeries.data.setAll(chartData);

        const legend = chart.children.push(
            am5.Legend.new(root, {
                centerX: am5.p50,
                x: am5.p50,
                marginTop: 12
            })
        );
        legend.labels.template.setAll({
            fill: theme.text,
            fontSize: 11,
            fontWeight: "600"
        });
        legend.markers.template.setAll({
            width: 11,
            height: 11
        });
        legend.data.setAll(chart.series.values);

        chart.appear(800, 100);
        window.winRateChart = root;
    });
}
