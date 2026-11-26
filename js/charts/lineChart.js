// lineChart.js - Dual-Axis Financial Revenue & Active Players Growth (2020-2025)

function createLineChart(data) {
    const yearlyStats = {};

    data.forEach(row => {
        if (!yearlyStats[row.Year]) {
            yearlyStats[row.Year] = {
                year: row.Year.toString(),
                income: 0,
                players: 0,
                matches: 0,
                wins: 0
            };
        }
        yearlyStats[row.Year].income += row.Yearly_Income;
        yearlyStats[row.Year].players += row.Players_Count;
        yearlyStats[row.Year].matches += row.Matches_Played;
        yearlyStats[row.Year].wins += row.Wins;
    });

    const chartData = Object.values(yearlyStats).sort((a, b) =>
        parseInt(a.year, 10) - parseInt(b.year, 10)
    );

    // Compute YoY Growth %
    chartData.forEach((item, idx) => {
        if (idx > 0 && chartData[idx - 1].income > 0) {
            const prev = chartData[idx - 1].income;
            item.yoy = (((item.income - prev) / prev) * 100).toFixed(1) + '%';
        } else {
            item.yoy = 'Baseline';
        }
    });

    am5.ready(function() {
        if (window.lineChart && typeof window.lineChart.dispose === 'function') {
            try { window.lineChart.dispose(); } catch (e) { console.warn(e); }
        }

        const theme = getChartThemeColors();
        const root = am5.Root.new("lineChart");
        root.setThemes([am5themes_Animated.new(root)]);

        const chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: false,
                panY: false,
                paddingLeft: 15,
                paddingRight: 15,
                paddingTop: 20,
                layout: root.verticalLayout
            })
        );

        const xRenderer = am5xy.AxisRendererX.new(root, {
            minGridDistance: 40
        });
        xRenderer.labels.template.setAll({
            fill: theme.text,
            fontSize: 12,
            fontWeight: "600",
            paddingTop: 8
        });
        xRenderer.grid.template.setAll({
            stroke: theme.grid,
            strokeOpacity: 0.4
        });

        const xAxis = chart.xAxes.push(
            am5xy.CategoryAxis.new(root, {
                categoryField: "year",
                renderer: xRenderer,
                tooltip: am5.Tooltip.new(root, {})
            })
        );
        xAxis.data.setAll(chartData);

        // Left Y-Axis: Yearly Income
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
                renderer: yRendererLeft,
                numberFormat: "#,###.0a"
            })
        );

        // Right Y-Axis: Players Count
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
                renderer: yRendererRight,
                numberFormat: "#,###"
            })
        );

        // Series 1: Smoothed Area Line for Revenue
        const incomeSeries = chart.series.push(
            am5xy.SmoothedXLineSeries.new(root, {
                name: "Annual Revenue (EGP)",
                xAxis: xAxis,
                yAxis: yAxisLeft,
                valueYField: "income",
                categoryXField: "year",
                stroke: am5.color(0x2563eb),
                fill: am5.color(0x2563eb),
                tooltip: am5.Tooltip.new(root, {
                    labelText: "[bold]{categoryX} Revenue[/]\nEGP {valueY.formatNumber('#,###')}\nYoY Growth: {yoy}"
                })
            })
        );

        incomeSeries.strokes.template.setAll({
            strokeWidth: 3.5
        });

        incomeSeries.fills.template.setAll({
            visible: true,
            fillOpacity: 0.16
        });

        incomeSeries.bullets.push(function() {
            return am5.Bullet.new(root, {
                sprite: am5.Circle.new(root, {
                    radius: 6,
                    fill: am5.color(0x2563eb),
                    stroke: theme.surface,
                    strokeWidth: 2.5
                })
            });
        });

        // Series 2: Smoothed Line for Active Players
        const playersSeries = chart.series.push(
            am5xy.SmoothedXLineSeries.new(root, {
                name: "Registered Players",
                xAxis: xAxis,
                yAxis: yAxisRight,
                valueYField: "players",
                categoryXField: "year",
                stroke: am5.color(0x10b981),
                fill: am5.color(0x10b981),
                tooltip: am5.Tooltip.new(root, {
                    labelText: "[bold]{categoryX} Athletes[/]\nPlayers: {valueY.formatNumber('#,###')}\nMatches: {matches.formatNumber('#,###')}"
                })
            })
        );

        playersSeries.strokes.template.setAll({
            strokeWidth: 3,
            strokeDasharray: [6, 3]
        });

        playersSeries.bullets.push(function() {
            return am5.Bullet.new(root, {
                sprite: am5.Circle.new(root, {
                    radius: 5,
                    fill: am5.color(0x10b981),
                    stroke: theme.surface,
                    strokeWidth: 2
                })
            });
        });

        incomeSeries.data.setAll(chartData);
        playersSeries.data.setAll(chartData);

        const cursor = chart.set("cursor", am5xy.XYCursor.new(root, {
            behavior: "none",
            xAxis: xAxis
        }));
        cursor.lineY.set("visible", false);

        const legend = chart.children.push(
            am5.Legend.new(root, {
                centerX: am5.p50,
                x: am5.p50,
                marginTop: 12
            })
        );
        legend.labels.template.setAll({
            fill: theme.text,
            fontSize: 12,
            fontWeight: "600"
        });
        legend.data.setAll(chart.series.values);

        incomeSeries.appear(800);
        playersSeries.appear(800);
        chart.appear(800, 100);

        window.lineChart = root;
    });
}
