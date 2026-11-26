// utils.js - Data Loading, Embedded Fallback, and Utility Functions

// Embedded CSV fallback so the dashboard works seamlessly via file:// or web server
const FALLBACK_CSV_DATA = `Year,Game,Branch,Players_Count,Matches_Played,Wins,Losses,Rank,Monthly_Income,Yearly_Income
2020,Football,Cairo,850,120,85,35,3,450000,5400000
2020,Football,Alexandria,720,110,78,32,5,380000,4560000
2020,Football,Giza,680,105,72,33,7,350000,4200000
2020,Football,Mansoura,420,80,55,25,12,220000,2640000
2020,Football,Assiut,380,75,48,27,15,200000,2400000
2020,Basketball,Cairo,520,90,62,28,4,320000,3840000
2020,Basketball,Alexandria,480,85,58,27,6,300000,3600000
2020,Basketball,Giza,420,80,52,28,9,260000,3120000
2020,Basketball,Mansoura,280,65,40,25,14,180000,2160000
2020,Basketball,Assiut,240,60,35,25,17,150000,1800000
2020,Swimming,Cairo,380,95,70,25,8,280000,3360000
2020,Swimming,Alexandria,340,90,65,25,10,250000,3000000
2020,Swimming,Giza,300,85,58,27,11,220000,2640000
2020,Swimming,Mansoura,220,70,48,22,16,160000,1920000
2020,Swimming,Assiut,180,65,42,23,19,140000,1680000
2020,Tennis,Cairo,320,100,65,35,6,240000,2880000
2020,Tennis,Alexandria,280,95,60,35,8,220000,2640000
2020,Tennis,Giza,240,85,52,33,13,190000,2280000
2020,Tennis,Mansoura,180,70,42,28,18,140000,1680000
2020,Tennis,Assiut,150,65,35,30,20,120000,1440000
2020,Padel,Cairo,280,85,58,27,9,220000,2640000
2020,Padel,Alexandria,260,80,54,26,11,200000,2400000
2020,Padel,Giza,220,75,48,27,14,180000,2160000
2020,Padel,Mansoura,160,65,38,27,17,130000,1560000
2020,Padel,Assiut,140,60,32,28,19,110000,1320000
2020,Gymnastics,Cairo,240,70,52,18,10,200000,2400000
2020,Gymnastics,Alexandria,220,65,48,17,12,180000,2160000
2020,Gymnastics,Giza,200,60,42,18,15,160000,1920000
2020,Gymnastics,Mansoura,140,50,32,18,18,120000,1440000
2020,Gymnastics,Assiut,120,45,28,17,20,100000,1200000
2021,Football,Cairo,920,125,92,33,2,480000,5760000
2021,Football,Alexandria,780,115,82,33,4,400000,4800000
2021,Football,Giza,730,110,78,32,6,370000,4440000
2021,Football,Mansoura,460,85,62,23,11,240000,2880000
2021,Football,Assiut,420,80,55,25,14,220000,2640000
2021,Basketball,Cairo,580,95,68,27,3,340000,4080000
2021,Basketball,Alexandria,540,90,65,25,5,320000,3840000
2021,Basketball,Giza,480,85,58,27,8,280000,3360000
2021,Basketball,Mansoura,320,70,48,22,13,200000,2400000
2021,Basketball,Assiut,280,65,42,23,16,170000,2040000
2021,Swimming,Cairo,420,100,75,25,7,300000,3600000
2021,Swimming,Alexandria,380,95,70,25,9,270000,3240000
2021,Swimming,Giza,340,90,65,25,10,240000,2880000
2021,Swimming,Mansoura,260,75,55,20,15,180000,2160000
2021,Swimming,Assiut,220,70,48,22,18,150000,1800000
2021,Tennis,Cairo,360,105,72,33,5,260000,3120000
2021,Tennis,Alexandria,320,100,68,32,7,240000,2880000
2021,Tennis,Giza,280,90,58,32,12,210000,2520000
2021,Tennis,Mansoura,220,75,50,25,17,160000,1920000
2021,Tennis,Assiut,180,70,42,28,19,140000,1680000
2021,Padel,Cairo,320,90,65,25,8,240000,2880000
2021,Padel,Alexandria,300,85,60,25,10,220000,2640000
2021,Padel,Giza,260,80,55,25,13,200000,2400000
2021,Padel,Mansoura,200,70,45,25,16,150000,1800000
2021,Padel,Assiut,180,65,40,25,18,130000,1560000
2021,Gymnastics,Cairo,280,75,60,15,9,220000,2640000
2021,Gymnastics,Alexandria,260,70,55,15,11,200000,2400000
2021,Gymnastics,Giza,240,65,50,15,14,180000,2160000
2021,Gymnastics,Mansoura,180,55,40,15,17,140000,1680000
2021,Gymnastics,Assiut,160,50,35,15,19,120000,1440000
2022,Football,Cairo,980,130,98,32,1,510000,6120000
2022,Football,Alexandria,840,120,88,32,3,430000,5160000
2022,Football,Giza,790,115,85,30,5,390000,4680000
2022,Football,Mansoura,500,90,68,22,10,260000,3120000
2022,Football,Assiut,460,85,62,23,13,240000,2880000
2022,Basketball,Cairo,640,100,75,25,2,360000,4320000
2022,Basketball,Alexandria,600,95,72,23,4,340000,4080000
2022,Basketball,Giza,540,90,65,25,7,300000,3600000
2022,Basketball,Mansoura,360,75,55,20,12,220000,2640000
2022,Basketball,Assiut,320,70,50,20,15,190000,2280000
2022,Swimming,Cairo,460,105,82,23,6,320000,3840000
2022,Swimming,Alexandria,420,100,78,22,8,290000,3480000
2022,Swimming,Giza,380,95,72,23,9,260000,3120000
2022,Swimming,Mansoura,300,80,62,18,14,200000,2400000
2022,Swimming,Assiut,260,75,55,20,17,170000,2040000
2022,Tennis,Cairo,400,110,78,32,4,280000,3360000
2022,Tennis,Alexandria,360,105,75,30,6,260000,3120000
2022,Tennis,Giza,320,95,65,30,11,230000,2760000
2022,Tennis,Mansoura,260,80,58,22,16,180000,2160000
2022,Tennis,Assiut,220,75,50,25,18,160000,1920000
2022,Padel,Cairo,360,95,72,23,7,260000,3120000
2022,Padel,Alexandria,340,90,68,22,9,240000,2880000
2022,Padel,Giza,300,85,62,23,12,220000,2640000
2022,Padel,Mansoura,240,75,52,23,15,170000,2040000
2022,Padel,Assiut,220,70,48,22,17,150000,1800000
2022,Gymnastics,Cairo,320,80,68,12,8,240000,2880000
2022,Gymnastics,Alexandria,300,75,62,13,10,220000,2640000
2022,Gymnastics,Giza,280,70,58,12,13,200000,2400000
2022,Gymnastics,Mansoura,220,60,48,12,16,160000,1920000
2022,Gymnastics,Assiut,200,55,42,13,18,140000,1680000
2023,Football,Cairo,1020,135,105,30,1,540000,6480000
2023,Football,Alexandria,880,125,95,30,2,460000,5520000
2023,Football,Giza,830,120,92,28,4,410000,4920000
2023,Football,Mansoura,540,95,75,20,9,280000,3360000
2023,Football,Assiut,500,90,70,20,12,260000,3120000
2023,Basketball,Cairo,700,105,82,23,1,380000,4560000
2023,Basketball,Alexandria,660,100,78,22,3,360000,4320000
2023,Basketball,Giza,600,95,72,23,6,320000,3840000
2023,Basketball,Mansoura,400,80,62,18,11,240000,2880000
2023,Basketball,Assiut,360,75,58,17,14,210000,2520000
2023,Swimming,Cairo,500,110,88,22,5,340000,4080000
2023,Swimming,Alexandria,460,105,85,20,7,310000,3720000
2023,Swimming,Giza,420,100,80,20,8,280000,3360000
2023,Swimming,Mansoura,340,85,72,13,13,220000,2640000
2023,Swimming,Assiut,300,80,65,15,16,190000,2280000
2023,Tennis,Cairo,440,115,85,30,3,300000,3600000
2023,Tennis,Alexandria,400,110,82,28,5,280000,3360000
2023,Tennis,Giza,360,100,72,28,10,250000,3000000
2023,Tennis,Mansoura,300,85,65,20,15,200000,2400000
2023,Tennis,Assiut,260,80,58,22,17,180000,2160000
2023,Padel,Cairo,400,100,78,22,6,280000,3360000
2023,Padel,Alexandria,380,95,75,20,8,260000,3120000
2023,Padel,Giza,340,90,70,20,11,240000,2880000
2023,Padel,Mansoura,280,80,62,18,14,190000,2280000
2023,Padel,Assiut,260,75,58,17,16,170000,2040000
2023,Gymnastics,Cairo,360,85,75,10,7,260000,3120000
2023,Gymnastics,Alexandria,340,80,70,10,9,240000,2880000
2023,Gymnastics,Giza,320,75,65,10,12,220000,2640000
2023,Gymnastics,Mansoura,260,65,55,10,15,180000,2160000
2023,Gymnastics,Assiut,240,60,50,10,17,160000,1920000
2024,Football,Cairo,1080,140,112,28,1,570000,6840000
2024,Football,Alexandria,940,130,102,28,2,490000,5880000
2024,Football,Giza,890,125,98,27,3,440000,5280000
2024,Football,Mansoura,580,100,82,18,8,300000,3600000
2024,Football,Assiut,540,95,78,17,11,280000,3360000
2024,Basketball,Cairo,760,110,88,22,1,400000,4800000
2024,Basketball,Alexandria,720,105,85,20,2,380000,4560000
2024,Basketball,Giza,660,100,80,20,5,340000,4080000
2024,Basketball,Mansoura,440,85,68,17,10,260000,3120000
2024,Basketball,Assiut,400,80,65,15,13,230000,2760000
2024,Swimming,Cairo,540,115,95,20,4,360000,4320000
2024,Swimming,Alexandria,500,110,92,18,6,330000,3960000
2024,Swimming,Giza,460,105,88,17,7,300000,3600000
2024,Swimming,Mansoura,380,90,78,12,12,240000,2880000
2024,Swimming,Assiut,340,85,72,13,15,210000,2520000
2024,Tennis,Cairo,480,120,92,28,2,320000,3840000
2024,Tennis,Alexandria,440,115,88,27,4,300000,3600000
2024,Tennis,Giza,400,105,78,27,9,270000,3240000
2024,Tennis,Mansoura,340,90,72,18,14,220000,2640000
2024,Tennis,Assiut,300,85,65,20,16,200000,2400000
2024,Padel,Cairo,440,105,85,20,5,300000,3600000
2024,Padel,Alexandria,420,100,82,18,7,280000,3360000
2024,Padel,Giza,380,95,78,17,10,260000,3120000
2024,Padel,Mansoura,320,85,70,15,13,210000,2520000
2024,Padel,Assiut,300,80,68,12,15,190000,2280000
2024,Gymnastics,Cairo,400,90,82,8,6,280000,3360000
2024,Gymnastics,Alexandria,380,85,78,7,8,260000,3120000
2024,Gymnastics,Giza,360,80,72,8,11,240000,2880000
2024,Gymnastics,Mansoura,300,70,62,8,14,200000,2400000
2024,Gymnastics,Assiut,280,65,58,7,16,180000,2160000
2025,Football,Cairo,1150,145,120,25,1,600000,7200000
2025,Football,Alexandria,1000,135,110,25,2,520000,6240000
2025,Football,Giza,950,130,105,25,3,470000,5640000
2025,Football,Mansoura,620,105,90,15,7,320000,3840000
2025,Football,Assiut,580,100,85,15,10,300000,3600000
2025,Basketball,Cairo,820,115,95,20,1,430000,5160000
2025,Basketball,Alexandria,780,110,92,18,2,410000,4920000
2025,Basketball,Giza,720,105,88,17,4,360000,4320000
2025,Basketball,Mansoura,480,90,75,15,9,280000,3360000
2025,Basketball,Assiut,440,85,72,13,12,250000,3000000
2025,Swimming,Cairo,580,120,102,18,3,380000,4560000
2025,Swimming,Alexandria,540,115,98,17,5,350000,4200000
2025,Swimming,Giza,500,110,95,15,6,320000,3840000
2025,Swimming,Mansoura,420,95,85,10,11,260000,3120000
2025,Swimming,Assiut,380,90,80,10,14,230000,2760000
2025,Tennis,Cairo,520,125,98,27,2,340000,4080000
2025,Tennis,Alexandria,480,120,95,25,3,320000,3840000
2025,Tennis,Giza,440,110,88,22,8,290000,3480000
2025,Tennis,Mansoura,380,95,80,15,13,240000,2880000
2025,Tennis,Assiut,340,90,75,15,15,220000,2640000
2025,Padel,Cairo,480,110,92,18,4,320000,3840000
2025,Padel,Alexandria,460,105,90,15,6,300000,3600000
2025,Padel,Giza,420,100,85,15,9,280000,3360000
2025,Padel,Mansoura,360,90,78,12,12,230000,2760000
2025,Padel,Assiut,340,85,75,10,14,210000,2520000
2025,Gymnastics,Cairo,440,95,88,7,5,300000,3600000
2025,Gymnastics,Alexandria,420,90,85,5,7,280000,3360000
2025,Gymnastics,Giza,400,85,80,5,10,260000,3120000
2025,Gymnastics,Mansoura,340,75,70,5,13,220000,2640000
2025,Gymnastics,Assiut,320,70,65,5,15,200000,2400000`;

// Consistent Modern Brand Color Palette for Sports/Games
const GAME_COLORS = {
    'Football': 0x2563eb,    // Royal Blue
    'Basketball': 0xf59e0b,  // Amber Gold
    'Swimming': 0x06b6d4,    // Cyan
    'Tennis': 0x10b981,      // Emerald Green
    'Padel': 0x8b5cf6,       // Violet
    'Gymnastics': 0xec4899   // Pink Rose
};

const GAME_HEX_COLORS = {
    'Football': '#2563eb',
    'Basketball': '#f59e0b',
    'Swimming': '#06b6d4',
    'Tennis': '#10b981',
    'Padel': '#8b5cf6',
    'Gymnastics': '#ec4899'
};

const GAME_ICONS = {
    'Football': 'fa-futbol',
    'Basketball': 'fa-basketball',
    'Swimming': 'fa-person-swimming',
    'Tennis': 'fa-table-tennis-paddle-ball',
    'Padel': 'fa-baseball-bat-ball',
    'Gymnastics': 'fa-person-running'
};

/**
 * Parse CSV string into array of objects
 * @param {string} csvText - Raw CSV text
 * @returns {Array} Array of objects with CSV data
 */
function parseCSV(csvText) {
    csvText = csvText.replace(/^\uFEFF/, '').trim();
    const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
    if (lines.length === 0) throw new Error('CSV file is empty');

    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];

    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        const values = line.split(',').map(v => v.trim());

        if (values.length === headers.length) {
            const obj = {};
            headers.forEach((header, index) => {
                if (['Year', 'Players_Count', 'Matches_Played', 'Wins', 'Losses', 'Rank', 'Monthly_Income', 'Yearly_Income'].includes(header)) {
                    const numValue = parseInt(values[index], 10);
                    obj[header] = isNaN(numValue) ? 0 : numValue;
                } else {
                    obj[header] = values[index] || '';
                }
            });
            // Computed metric: Win_Rate percentage
            obj.Win_Rate = obj.Matches_Played > 0
                ? Number(((obj.Wins / obj.Matches_Played) * 100).toFixed(1))
                : 0;
            data.push(obj);
        }
    }

    return data;
}

/**
 * Load CSV data from server or fallback to embedded dataset if opened via file://
 * @param {string} url - URL to CSV file
 * @returns {Promise<Array>} Promise resolving to data array
 */
async function loadCSVData(url) {
    if (window.location.protocol === 'file:') {
        console.info('Running via file:// protocol — using embedded dataset.');
        return parseCSV(FALLBACK_CSV_DATA);
    }
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const csvText = await response.text();
        return parseCSV(csvText);
    } catch (error) {
        console.warn('Fetch failed, falling back to embedded CSV data:', error);
        return parseCSV(FALLBACK_CSV_DATA);
    }
}

/**
 * Filter data based on selected filters
 */
function filterData(data, filters) {
    return data.filter(row => {
        const yearMatch = filters.year === 'all' || row.Year === parseInt(filters.year, 10);
        const gameMatch = filters.game === 'all' || row.Game === filters.game;
        const branchMatch = filters.branch === 'all' || row.Branch === filters.branch;
        return yearMatch && gameMatch && branchMatch;
    });
}

/**
 * Get unique values from a column
 */
function getUniqueValues(data, column) {
    const values = data.map(row => row[column]);
    return [...new Set(values)].sort();
}

/**
 * Format number with commas
 */
function formatNumber(num) {
    if (num === null || num === undefined) return '0';
    return Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Format currency in compact or full format
 */
function formatCurrency(amount, compact = false) {
    if (compact) {
        if (amount >= 1_000_000_000) {
            return 'EGP ' + (amount / 1_000_000_000).toFixed(2) + 'B';
        }
        if (amount >= 1_000_000) {
            return 'EGP ' + (amount / 1_000_000).toFixed(2) + 'M';
        }
        if (amount >= 1_000) {
            return 'EGP ' + (amount / 1_000).toFixed(1) + 'K';
        }
    }
    return 'EGP ' + formatNumber(amount);
}

/**
 * Get current theme colors for AmCharts based on dark/light mode
 */
function getChartThemeColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
        isDark,
        text: am5.color(isDark ? 0xe2e8f0 : 0x334155),
        mutedText: am5.color(isDark ? 0x94a3b8 : 0x64748b),
        grid: am5.color(isDark ? 0x334155 : 0xe2e8f0),
        surface: am5.color(isDark ? 0x1e293b : 0xffffff)
    };
}
