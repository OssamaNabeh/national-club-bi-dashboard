// stackedChart.js - Stacked Column Chart: Players Distribution Across Branches & Sports

function createStackedChart(data) {
    const branchGameData = {};
    const games = getUniqueValues(data, 'Game');
    const branches = getUniqueValues(data, 'Branch');

    branches.forEach(branch => {
        branchGameData[branch] = { total: 0 };
        games.forEach(game => {
            branchGameData[branch][game] = 0;
        });
    });

    data.forEach(row => {
        if (branchGameData[row.Branch] && branchGameData[row.Branch][row.Game] !== undefined) {
            branchGameData[row.Branch][row.Game] += row.Players_Count;
            branchGameData[row.Branch].total += row.Players_Count;
        }
    });

    const chartData = branches
        .map(branch => {
            const obj = { branch: branch, total: branchGameData[branch].total };
            games.forEach(game => {
                obj[game] = branchGameData[branch][game] || 0;
            });
            return obj;
        })
        .sort((a, b) => b.total - a.total);

    am5.ready(function() {
        if (window.stackedChart && typeof window.stackedChart.dispose === 'function') {
            try { window.stackedChart.dispose(); } catch (e) { console.warn(e); }
        }

        const theme = getChartThemeColors();
        const root = am5.Root.new("stackedChart");
        root.setThemes([am5themes_Animated.new(root)]);

        const chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: false,
                panY: false,
                paddingLeft: 10,
                paddingRight: 20,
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
                categoryField: "branch",
                renderer: xRenderer
            })
        );
        xAxis.data.setAll(chartData);

        const yRenderer = am5xy.AxisRendererY.new(root, {});
        yRenderer.labels.template.setAll({
            fill: theme.mutedText,
            fontSize: 11
        });
        yRenderer.grid.template.setAll({
            stroke: theme.grid,
            strokeDasharray: [4, 4]
        });

        const yAxis = chart.yAxes.push(
            am5xy.ValueAxis.new(root, {
                min: 0,
                renderer: yRenderer
            })
        );

        games.forEach((game, idx) => {
            const isTop = idx === games.length - 1;
            const series = chart.series.push(
                am5xy.ColumnSeries.new(root, {
                    name: game,
                    xAxis: xAxis,
                    yAxis: yAxis,
                    valueYField: game,
                    categoryXField: "branch",
                    stacked: true,
                    tooltip: am5.Tooltip.new(root, {
                        labelText: "[bold]{name}[/] ({categoryX})\nPlayers: {valueY.formatNumber('#,###')}"
                    })
                })
            );

            series.columns.template.setAll({
                fill: am5.color(GAME_COLORS[game] || 0x2563eb),
                stroke: theme.surface,
                strokeWidth: 1,
                width: am5.percent(62),
                cornerRadiusTL: isTop ? 6 : 0,
                cornerRadiusTR: isTop ? 6 : 0
            });

            series.data.setAll(chartData);
        });

        const legend = chart.children.push(
            am5.Legend.new(root, {
                centerX: am5.percent(50),
                x: am5.percent(50),
                marginTop: 12
            })
        );
        legend.labels.template.setAll({
            fill: theme.text,
            fontSize: 11,
            fontWeight: "500"
        });
        legend.markers.template.setAll({
            width: 11,
            height: 11
        });
        legend.data.setAll(chart.series.values);

        chart.appear(800, 100);
        window.stackedChart = root;
    });
}
