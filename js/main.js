// main.js - Executive Sports BI Dashboard Controller

let allData = [];
let filteredData = [];
let tableDisplayData = [];
let currentFilters = {
    year: 'all',
    game: 'all',
    branch: 'all'
};

// Table sorting and pagination state
let tableState = {
    searchQuery: '',
    sortColumn: 'Yearly_Income',
    sortDirection: 'desc',
    currentPage: 1,
    rowsPerPage: 12
};

/**
 * Initialize dashboard - load data, setup filters, table, and theme
 */
async function initDashboard() {
    try {
        const csvUrl = 'data/national_club_data_2020_2025.csv';
        allData = await loadCSVData(csvUrl);

        hideLoadingIndicator();
        populateFilters();

        // Support URL query parameters for theme and scroll (e.g., ?theme=dark)
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('theme') === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            const icon = document.getElementById('themeIcon');
            const label = document.getElementById('themeLabel');
            if (icon) icon.className = 'fas fa-sun';
            if (label) label.textContent = 'Light Mode';
        }
        if (urlParams.get('game')) {
            document.getElementById('gameFilter').value = urlParams.get('game');
        }

        applyFilters();

        if (urlParams.get('scroll')) {
            setTimeout(() => {
                window.scrollTo(0, parseInt(urlParams.get('scroll'), 10));
            }, 800);
        }

        const now = new Date();
        const updateEl = document.getElementById('updateTime');
        if (updateEl) {
            updateEl.textContent = now.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        }
    } catch (error) {
        console.error('Error initializing dashboard:', error);
        hideLoadingIndicator();
    }
}

function hideLoadingIndicator() {
    const loadingDiv = document.getElementById('loadingIndicator');
    if (loadingDiv) {
        loadingDiv.style.opacity = '0';
        setTimeout(() => { loadingDiv.style.display = 'none'; }, 300);
    }
}

/**
 * Populate filter dropdowns with unique values from data
 */
function populateFilters() {
    const gameFilter = document.getElementById('gameFilter');
    const branchFilter = document.getElementById('branchFilter');
    const yearFilter = document.getElementById('yearFilter');

    gameFilter.innerHTML = '<option value="all">All Sports (6 Disciplines)</option>';
    branchFilter.innerHTML = '<option value="all">All Branches (5 Cities)</option>';
    yearFilter.innerHTML = '<option value="all">All Years (2020–2025)</option>';

    const games = getUniqueValues(allData, 'Game');
    const branches = getUniqueValues(allData, 'Branch');
    const years = getUniqueValues(allData, 'Year');

    games.forEach(game => {
        const option = document.createElement('option');
        option.value = game;
        option.textContent = game;
        gameFilter.appendChild(option);
    });

    branches.forEach(branch => {
        const option = document.createElement('option');
        option.value = branch;
        option.textContent = branch;
        branchFilter.appendChild(option);
    });

    years.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearFilter.appendChild(option);
    });
}

/**
 * Toggle quick game filter when clicking a chart bar or slice
 */
function toggleQuickGameFilter(gameName) {
    const gameSelect = document.getElementById('gameFilter');
    if (!gameSelect) return;
    gameSelect.value = (gameSelect.value === gameName) ? 'all' : gameName;
    applyFilters();
}

/**
 * Apply current filters and refresh KPIs, Charts, Insights, and Data Table
 */
function applyFilters() {
    currentFilters.year = document.getElementById('yearFilter').value;
    currentFilters.game = document.getElementById('gameFilter').value;
    currentFilters.branch = document.getElementById('branchFilter').value;

    filteredData = filterData(allData, currentFilters);

    updateActiveFilterPills();
    updateKPIs();
    updateAllCharts();

    tableState.currentPage = 1;
    renderDataTable();
}

/**
 * Render active filter tags and dynamic executive insight summary
 */
function updateActiveFilterPills() {
    const container = document.getElementById('activeFilterPills');
    const summaryEl = document.getElementById('executiveSummaryText');
    if (!container) return;

    const pills = [];
    if (currentFilters.year !== 'all') {
        pills.push(`<span class="filter-tag"><i class="fas fa-calendar"></i> Year: ${currentFilters.year}</span>`);
    }
    if (currentFilters.game !== 'all') {
        pills.push(`<span class="filter-tag"><i class="fas fa-medal"></i> Sport: ${currentFilters.game}</span>`);
    }
    if (currentFilters.branch !== 'all') {
        pills.push(`<span class="filter-tag"><i class="fas fa-location-dot"></i> Branch: ${currentFilters.branch}</span>`);
    }

    if (pills.length === 0) {
        container.innerHTML = `<span class="filter-tag"><i class="fas fa-globe"></i> Viewing Complete Dataset (2020–2025)</span>`;
    } else {
        container.innerHTML = pills.join('');
    }

    if (summaryEl && filteredData.length > 0) {
        const totalRev = filteredData.reduce((s, r) => s + r.Yearly_Income, 0);
        const totalAthletes = filteredData.reduce((s, r) => s + r.Players_Count, 0);
        summaryEl.innerHTML = `<i class="fas fa-chart-line"></i> <span>Showing <strong>${filteredData.length}</strong> records generating <strong>${formatCurrency(totalRev, true)}</strong> across <strong>${formatNumber(totalAthletes)}</strong> cumulative athlete registrations.</span>`;
    }
}

/**
 * Update all 6 Executive Key Performance Indicators
 */
function updateKPIs() {
    if (filteredData.length === 0) return;

    // 1. Total Revenue & YoY / Monthly average
    const totalIncome = filteredData.reduce((sum, row) => sum + row.Yearly_Income, 0);
    const totalMonthly = filteredData.reduce((sum, row) => sum + row.Monthly_Income, 0);
    document.getElementById('totalIncome').textContent = formatCurrency(totalIncome, true);
    document.getElementById('totalIncome').title = formatCurrency(totalIncome, false);
    document.getElementById('avgMonthlyIncome').textContent = `Monthly Sum: ${formatCurrency(totalMonthly, true)}`;

    // Calculate revenue growth between earliest and latest year in filteredData
    const yearsInView = getUniqueValues(filteredData, 'Year');
    const incomeSubEl = document.getElementById('incomeSubtext');
    if (yearsInView.length > 1) {
        const minY = yearsInView[0];
        const maxY = yearsInView[yearsInView.length - 1];
        const minRev = filteredData.filter(r => r.Year === minY).reduce((s, r) => s + r.Yearly_Income, 0);
        const maxRev = filteredData.filter(r => r.Year === maxY).reduce((s, r) => s + r.Yearly_Income, 0);
        const growthPct = minRev > 0 ? (((maxRev - minRev) / minRev) * 100).toFixed(1) : 0;
        incomeSubEl.innerHTML = `<i class="fas fa-arrow-trend-up"></i> +${growthPct}% (${minY}→${maxY})`;
    } else {
        incomeSubEl.innerHTML = `<i class="fas fa-calendar-day"></i> FY ${yearsInView[0]} Snapshot`;
    }

    // 2. Total Players & Revenue per Player
    const totalPlayers = filteredData.reduce((sum, row) => sum + row.Players_Count, 0);
    const revPerPlayer = totalPlayers > 0 ? Math.round(totalIncome / totalPlayers) : 0;
    document.getElementById('totalPlayers').textContent = formatNumber(totalPlayers);
    document.getElementById('revenuePerPlayer').textContent = `${formatCurrency(revPerPlayer, true)} / athlete`;

    // 3. Match Win Rate
    const totalWins = filteredData.reduce((sum, row) => sum + row.Wins, 0);
    const totalLosses = filteredData.reduce((sum, row) => sum + row.Losses, 0);
    const totalMatches = filteredData.reduce((sum, row) => sum + row.Matches_Played, 0);
    const winRatePct = totalMatches > 0 ? ((totalWins / totalMatches) * 100).toFixed(1) : '0.0';

    document.getElementById('overallWinRate').textContent = `${winRatePct}%`;
    document.getElementById('matchesRecord').innerHTML = `<i class="fas fa-check-circle"></i> ${formatNumber(totalWins)}W – ${formatNumber(totalLosses)}L`;
    document.getElementById('totalMatchesCount').textContent = `${formatNumber(totalMatches)} Matches`;

    // 4. Best Ranked Game & 6. Highest Win-Rate Game
    const gameStats = {};
    filteredData.forEach(row => {
        if (!gameStats[row.Game]) {
            gameStats[row.Game] = { rankSum: 0, count: 0, wins: 0, matches: 0 };
        }
        gameStats[row.Game].rankSum += row.Rank;
        gameStats[row.Game].count++;
        gameStats[row.Game].wins += row.Wins;
        gameStats[row.Game].matches += row.Matches_Played;
    });

    let bestRankGame = 'N/A';
    let bestAvgRank = Infinity;
    let bestWinRateGame = 'N/A';
    let highestWinRate = -1;

    Object.keys(gameStats).forEach(game => {
        const g = gameStats[game];
        const avgRank = g.rankSum / g.count;
        if (avgRank < bestAvgRank) {
            bestAvgRank = avgRank;
            bestRankGame = game;
        }
        const wr = g.matches > 0 ? (g.wins / g.matches) * 100 : 0;
        if (wr > highestWinRate) {
            highestWinRate = wr;
            bestWinRateGame = game;
        }
    });

    document.getElementById('bestRankedGame').textContent = bestRankGame;
    document.getElementById('bestRankBadge').textContent = bestRankGame !== 'N/A' ? `Avg Rank #${bestAvgRank.toFixed(1)}` : 'N/A';

    document.getElementById('topWinRateGame').textContent = bestWinRateGame;
    document.getElementById('topWinRateVal').innerHTML = `<i class="fas fa-fire"></i> ${highestWinRate.toFixed(1)}% Win Ratio`;

    // 5. Top Performing Branch
    const branchStats = {};
    filteredData.forEach(row => {
        if (!branchStats[row.Branch]) {
            branchStats[row.Branch] = { income: 0, players: 0 };
        }
        branchStats[row.Branch].income += row.Yearly_Income;
        branchStats[row.Branch].players += row.Players_Count;
    });

    let topBranch = 'N/A';
    let topBranchIncome = -1;
    Object.keys(branchStats).forEach(branch => {
        if (branchStats[branch].income > topBranchIncome) {
            topBranchIncome = branchStats[branch].income;
            topBranch = branch;
        }
    });

    const branchShare = totalIncome > 0 ? ((topBranchIncome / totalIncome) * 100).toFixed(1) : 0;
    document.getElementById('topBranchName').textContent = topBranch;
    document.getElementById('topBranchShare').textContent = `${branchShare}% Revenue Share`;
    document.getElementById('topBranchPlayers').textContent = `${formatNumber(branchStats[topBranch]?.players || 0)} Athletes`;
}

/**
 * Update all 6 interactive AmCharts 5 charts
 */
function updateAllCharts() {
    if (typeof createColumnChart === 'function') createColumnChart(filteredData);
    if (typeof createLineChart === 'function') createLineChart(filteredData);
    if (typeof createPieChart === 'function') createPieChart(filteredData);
    if (typeof createBarChart === 'function') createBarChart(filteredData);
    if (typeof createStackedChart === 'function') createStackedChart(filteredData);
    if (typeof createWinRateChart === 'function') createWinRateChart(filteredData);
}

/**
 * Render Interactive Data Explorer Table with Search, Sort, and Pagination
 */
function renderDataTable() {
    const tbody = document.getElementById('tableBody');
    if (!tbody) return;

    const query = tableState.searchQuery.trim().toLowerCase();

    // Filter by search box
    tableDisplayData = filteredData.filter(row => {
        if (!query) return true;
        return (
            row.Game.toLowerCase().includes(query) ||
            row.Branch.toLowerCase().includes(query) ||
            row.Year.toString().includes(query)
        );
    });

    // Sort data
    const col = tableState.sortColumn;
    const dir = tableState.sortDirection === 'asc' ? 1 : -1;

    tableDisplayData.sort((a, b) => {
        if (typeof a[col] === 'string') {
            return a[col].localeCompare(b[col]) * dir;
        }
        return (a[col] - b[col]) * dir;
    });

    // Pagination calculation
    const totalRecords = tableDisplayData.length;
    const totalPages = Math.max(1, Math.ceil(totalRecords / tableState.rowsPerPage));
    if (tableState.currentPage > totalPages) tableState.currentPage = totalPages;

    const startIdx = (tableState.currentPage - 1) * tableState.rowsPerPage;
    const pageRows = tableDisplayData.slice(startIdx, startIdx + tableState.rowsPerPage);

    document.getElementById('tableRecordCount').textContent = `Showing ${totalRecords} records`;
    document.getElementById('paginationInfo').textContent = `Page ${tableState.currentPage} of ${totalPages} (${totalRecords} total rows)`;

    document.getElementById('prevPageBtn').disabled = tableState.currentPage <= 1;
    document.getElementById('nextPageBtn').disabled = tableState.currentPage >= totalPages;

    if (pageRows.length === 0) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding: 28px; color: var(--text-muted);">No matching club records found.</td></tr>`;
        return;
    }

    tbody.innerHTML = pageRows.map(row => {
        const hexColor = GAME_HEX_COLORS[row.Game] || '#2563eb';
        const iconClass = GAME_ICONS[row.Game] || 'fa-medal';

        // Rank badge color
        let rankClass = 'tier-red';
        if (row.Rank <= 5) rankClass = 'tier-emerald';
        else if (row.Rank <= 10) rankClass = 'tier-blue';
        else if (row.Rank <= 15) rankClass = 'tier-amber';

        // Win rate bar color
        const wrColor = row.Win_Rate >= 75 ? '#10b981' : (row.Win_Rate >= 65 ? '#3b82f6' : '#f59e0b');

        return `
            <tr>
                <td><strong>${row.Year}</strong></td>
                <td>
                    <span class="sport-badge" style="background: ${hexColor}18; color: ${hexColor};">
                        <i class="fas ${iconClass}"></i> ${row.Game}
                    </span>
                </td>
                <td><i class="fas fa-location-dot" style="color: var(--text-muted); margin-right: 5px;"></i>${row.Branch}</td>
                <td class="num-col">${formatNumber(row.Players_Count)}</td>
                <td class="num-col">${formatNumber(row.Matches_Played)}</td>
                <td class="num-col"><span style="color:#10b981;font-weight:700;">${row.Wins}W</span> / <span style="color:#f43f5e;">${row.Losses}L</span></td>
                <td>
                    <div class="winrate-cell">
                        <div class="winrate-bar-bg">
                            <div class="winrate-bar-fill" style="width: ${row.Win_Rate}%; background: ${wrColor};"></div>
                        </div>
                        <span class="winrate-label">${row.Win_Rate}%</span>
                    </div>
                </td>
                <td class="num-col"><span class="rank-pill ${rankClass}">#${row.Rank}</span></td>
                <td class="num-col"><strong>${formatCurrency(row.Yearly_Income)}</strong></td>
            </tr>
        `;
    }).join('');
}

/**
 * Reset all filters
 */
function resetFilters() {
    document.getElementById('yearFilter').value = 'all';
    document.getElementById('gameFilter').value = 'all';
    document.getElementById('branchFilter').value = 'all';
    const searchInput = document.getElementById('tableSearchInput');
    if (searchInput) searchInput.value = '';
    tableState.searchQuery = '';
    applyFilters();
}

/**
 * Toggle Dark / Light Mode and re-render charts for crisp contrast
 */
function toggleTheme() {
    const htmlEl = document.documentElement;
    const current = htmlEl.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);

    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (next === 'dark') {
        icon.className = 'fas fa-sun';
        label.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        label.textContent = 'Dark Mode';
    }

    updateAllCharts();
}

/**
 * Export filtered data to CSV
 */
function exportFilteredCSV() {
    if (!filteredData || filteredData.length === 0) return;
    const headers = Object.keys(filteredData[0]).join(',');
    const rows = filteredData.map(row => Object.values(row).join(','));
    const csv = [headers, ...rows].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `national_club_analytics_${currentFilters.year}_${currentFilters.game}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
}

// Setup Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initDashboard();

    document.getElementById('yearFilter').addEventListener('change', applyFilters);
    document.getElementById('gameFilter').addEventListener('change', applyFilters);
    document.getElementById('branchFilter').addEventListener('change', applyFilters);

    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const exportBtn = document.getElementById('exportBtn');
    if (exportBtn) exportBtn.addEventListener('click', exportFilteredCSV);

    const printBtn = document.getElementById('printBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    // Table search input
    const searchInput = document.getElementById('tableSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            tableState.searchQuery = e.target.value;
            tableState.currentPage = 1;
            renderDataTable();
        });
    }

    // Table column sorting
    document.querySelectorAll('#clubDataTable th[data-sort]').forEach(th => {
        th.addEventListener('click', () => {
            const sortCol = th.getAttribute('data-sort');
            if (tableState.sortColumn === sortCol) {
                tableState.sortDirection = tableState.sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                tableState.sortColumn = sortCol;
                tableState.sortDirection = 'desc';
            }
            renderDataTable();
        });
    });

    // Pagination buttons
    document.getElementById('prevPageBtn').addEventListener('click', () => {
        if (tableState.currentPage > 1) {
            tableState.currentPage--;
            renderDataTable();
        }
    });
    document.getElementById('nextPageBtn').addEventListener('click', () => {
        tableState.currentPage++;
        renderDataTable();
    });
});
