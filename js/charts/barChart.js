// barChart.js - Horizontal Bar Chart: League Ranking Benchmark by Sport (Lower = Better)

function createBarChart(data) {
    const gameRanks = {};

    data.forEach(row => {
        if (!gameRanks[row.Game]) {
            gameRanks[row.Game] = {
                game: row.Game,
                ranks: [],
                totalRank: 0,
                count: 0
            };
        }
        gameRanks[row.Game].ranks.push(row.Rank);
        gameRanks[row.Game].totalRank += row.Rank;
        gameRanks[row.Game].count++;
    });

    const chartData = Object.values(gameRanks).map(gameData => ({
        game: gameData.game,
        avgRank: Number((gameData.totalRank / gameData.count).toFixed(1)),
        bestRank: Math.min(...gameData.ranks),
        worstRank: Math.max(...gameData.ranks)
    }));

    // Sort descending so best rank (smallest number) appears at the top of the Y-axis
    chartData.sort((a, b) => b.avgRank - a.avgRank);

    am5.ready(function() {
        if (window.barChart && typeof window.barChart.dispose === 'function') {
            try { window.barChart.dispose(); } catch (e) { console.warn(e); }
        }

        const theme = getChartThemeColors();
        const root = am5.Root.new("barChart");
        root.setThemes([am5themes_Animated.new(root)]);

        const chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: false,
                panY: false,
                paddingLeft: 10,
                paddingRight: 40,
                paddingTop: 10,
                paddingBottom: 10
            })
        );

        const yRenderer = am5xy.AxisRendererY.new(root, {
            minGridDistance: 25,
            cellStartLocation: 0.15,
            cellEndLocation: 0.85
        });
        yRenderer.labels.template.setAll({
            fill: theme.text,
            fontSize: 12,
            fontWeight: "600",
            paddingRight: 10
        });
        yRenderer.grid.template.setAll({
            stroke: theme.grid,
            strokeOpacity: 0.3
        });

        const yAxis = chart.yAxes.push(
            am5xy.CategoryAxis.new(root, {
                categoryField: "game",
                renderer: yRenderer
            })
        );
        yAxis.data.setAll(chartData);

        const xRenderer = am5xy.AxisRendererX.new(root, {});
        xRenderer.labels.template.setAll({
            fill: theme.mutedText,
            fontSize: 11
        });
        xRenderer.grid.template.setAll({
            stroke: theme.grid,
            strokeDasharray: [4, 4]
        });

        const xAxis = chart.xAxes.push(
            am5xy.ValueAxis.new(root, {
                min: 0,
                max: 20,
                renderer: xRenderer
            })
        );

        const series = chart.series.push(
            am5xy.ColumnSeries.new(root, {
                xAxis: xAxis,
                yAxis: yAxis,
                valueXField: "avgRank",
                categoryYField: "game",
                tooltip: am5.Tooltip.new(root, {
                    labelText: "[bold]{categoryY}[/]\nAvg Rank: #{valueX}\nBest Rank: #{bestRank} | Worst: #{worstRank}"
                })
            })
        );

        series.columns.template.setAll({
            cornerRadiusBR: 8,
            cornerRadiusTR: 8,
            strokeOpacity: 0,
            height: am5.percent(62)
        });

        // Color code by ranking tier
        series.columns.template.adapters.add("fill", function(fill, target) {
            const rank = target.dataItem.get("valueX");
            if (rank <= 6) return am5.color(0x10b981);   // Top Tier - Emerald
            if (rank <= 10) return am5.color(0x2563eb);  // Strong Tier - Royal Blue
            if (rank <= 14) return am5.color(0xf59e0b);  // Mid Tier - Amber
            return am5.color(0xef4444);                  // Needs Improvement - Coral Red
        });

        // Add Rank Badge at end of each bar
        series.bullets.push(function() {
            return am5.Bullet.new(root, {
                locationX: 1,
                sprite: am5.Label.new(root, {
                    text: "#{valueX}",
                    fill: theme.text,
                    centerY: am5.p50,
                    centerX: am5.p0,
                    populateText: true,
                    fontSize: 12,
                    fontWeight: "700",
                    dx: 6
                })
            });
        });

        series.data.setAll(chartData);
        series.appear(800);
        chart.appear(800, 100);

        window.barChart = root;
    });
}
