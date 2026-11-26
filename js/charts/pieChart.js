// pieChart.js - Donut Chart: Revenue Share by Sport with Center Summary

function createPieChart(data) {
    const gameIncome = {};
    let totalRevenue = 0;

    data.forEach(row => {
        if (!gameIncome[row.Game]) {
            gameIncome[row.Game] = 0;
        }
        gameIncome[row.Game] += row.Yearly_Income;
        totalRevenue += row.Yearly_Income;
    });

    const chartData = Object.keys(gameIncome).map(game => ({
        game: game,
        income: gameIncome[game]
    }));

    chartData.sort((a, b) => b.income - a.income);

    am5.ready(function() {
        if (window.pieChart && typeof window.pieChart.dispose === 'function') {
            try { window.pieChart.dispose(); } catch (e) { console.warn(e); }
        }

        const theme = getChartThemeColors();
        const root = am5.Root.new("pieChart");
        root.setThemes([am5themes_Animated.new(root)]);

        const chart = root.container.children.push(
            am5percent.PieChart.new(root, {
                layout: root.verticalLayout,
                innerRadius: am5.percent(62),
                radius: am5.percent(86)
            })
        );

        const series = chart.series.push(
            am5percent.PieSeries.new(root, {
                valueField: "income",
                categoryField: "game",
                alignLabels: false
            })
        );

        // Assign our consistent sport palette to the series ColorSet
        series.get("colors").set("colors", chartData.map(item => am5.color(GAME_COLORS[item.game] || 0x2563eb)));

        series.slices.template.setAll({
            stroke: theme.surface,
            strokeWidth: 3,
            strokeOpacity: 1,
            cornerRadius: 6,
            cursorOverStyle: "pointer",
            tooltipText: "[bold]{category}[/]\nRevenue: EGP {value.formatNumber('#,###')}\nShare: {valuePercentTotal.formatNumber('#.1')}%"
        });

        series.slices.template.states.create("hover", {
            scale: 1.04
        });

        series.labels.template.setAll({
            text: "{valuePercentTotal.formatNumber('#.0')}%",
            fontSize: 11,
            fontWeight: "600",
            fill: theme.text,
            radius: 12
        });

        series.ticks.template.setAll({
            forceHidden: true
        });

        // Center Total Label inside Donut (using clean nested labels)
        const centerContainer = chart.seriesContainer.children.push(
            am5.Container.new(root, {
                centerX: am5.p50,
                centerY: am5.p50,
                layout: root.verticalLayout
            })
        );

        centerContainer.children.push(
            am5.Label.new(root, {
                text: "TOTAL REVENUE",
                fontSize: 10,
                fontWeight: "700",
                fill: theme.mutedText,
                centerX: am5.p50,
                paddingBottom: 2
            })
        );

        centerContainer.children.push(
            am5.Label.new(root, {
                text: formatCurrency(totalRevenue, true),
                fontSize: 17,
                fontWeight: "800",
                fill: theme.text,
                centerX: am5.p50
            })
        );

        // Click slice to filter
        series.slices.template.events.on("click", function(ev) {
            const ctx = ev.target.dataItem?.dataContext;
            if (ctx && ctx.game && typeof toggleQuickGameFilter === 'function') {
                toggleQuickGameFilter(ctx.game);
            }
        });

        series.data.setAll(chartData);

        const legend = chart.children.push(
            am5.Legend.new(root, {
                centerX: am5.percent(50),
                x: am5.percent(50),
                layout: root.gridLayout,
                marginTop: 10
            })
        );
        legend.labels.template.setAll({
            fill: theme.text,
            fontSize: 12,
            fontWeight: "500"
        });
        legend.valueLabels.template.setAll({
            forceHidden: true
        });
        legend.markers.template.setAll({
            width: 12,
            height: 12
        });

        legend.data.setAll(series.dataItems);
        series.appear(800, 100);

        window.pieChart = root;
    });
}
