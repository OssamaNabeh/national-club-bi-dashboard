// columnChart.js - Players per Game with Trend & Distinct Game Colors

function createColumnChart(data) {
    const gamePlayers = {};
    const gameMatches = {};

    data.forEach(row => {
        if (!gamePlayers[row.Game]) {
            gamePlayers[row.Game] = 0;
            gameMatches[row.Game] = 0;
        }
        gamePlayers[row.Game] += row.Players_Count;
        gameMatches[row.Game] += row.Matches_Played;
    });

    const chartData = Object.keys(gamePlayers).map(game => ({
        game: game,
        players: gamePlayers[game],
        matches: gameMatches[game],
        color: am5.color(GAME_COLORS[game] || 0x2563eb)
    }));

    chartData.sort((a, b) => b.players - a.players);

    am5.ready(function() {
        if (window.columnChart && typeof window.columnChart.dispose === 'function') {
            try { window.columnChart.dispose(); } catch (e) { console.warn(e); }
        }

        const theme = getChartThemeColors();
        const root = am5.Root.new("columnChart");
        root.setThemes([am5themes_Animated.new(root)]);

        const chart = root.container.children.push(
            am5xy.XYChart.new(root, {
                panX: false,
                panY: false,
                paddingLeft: 10,
                paddingRight: 20,
                paddingTop: 20,
                paddingBottom: 10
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
            strokeOpacity: 0.4
        });

        const xAxis = chart.xAxes.push(
            am5xy.CategoryAxis.new(root, {
                categoryField: "game",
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
                extraMax: 0.12,
                renderer: yRenderer
            })
        );

        const series = chart.series.push(
            am5xy.ColumnSeries.new(root, {
                name: "Players",
                xAxis: xAxis,
                yAxis: yAxis,
                valueYField: "players",
                categoryXField: "game",
                tooltip: am5.Tooltip.new(root, {
                    labelText: "[bold]{categoryX}[/]\nPlayers: {valueY.formatNumber('#,###')}\nMatches Played: {matches.formatNumber('#,###')}"
                })
            })
        );

        series.columns.template.setAll({
            cornerRadiusTL: 8,
            cornerRadiusTR: 8,
            strokeOpacity: 0,
            width: am5.percent(65),
            tooltipY: 0
        });

        series.columns.template.adapters.add("fill", function(fill, target) {
            if (target.dataItem && target.dataItem.dataContext) {
                return target.dataItem.dataContext.color;
            }
            return fill;
        });

        // Value label on top of each column
        series.bullets.push(function() {
            return am5.Bullet.new(root, {
                locationY: 1,
                sprite: am5.Label.new(root, {
                    text: "{valueY.formatNumber('#,###')}",
                    fill: theme.text,
                    centerY: am5.p100,
                    centerX: am5.p50,
                    populateText: true,
                    fontSize: 11,
                    fontWeight: "600",
                    dy: -4
                })
            });
        });

        // Interactive click to filter by game
        series.columns.template.set("cursorOverStyle", "pointer");
        series.columns.template.events.on("click", function(ev) {
            const ctx = ev.target.dataItem?.dataContext;
            if (ctx && ctx.game && typeof toggleQuickGameFilter === 'function') {
                toggleQuickGameFilter(ctx.game);
            }
        });

        series.data.setAll(chartData);
        series.appear(800);
        chart.appear(800, 100);

        window.columnChart = root;
    });
}
