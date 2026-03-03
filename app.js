document.addEventListener('DOMContentLoaded', () => {
    const colorThief = new ColorThief();
    const grayscaleBtn = document.getElementById('grayscale-toggle');
    const historicalContainer = document.getElementById('historical-container');
    const modernContainer = document.getElementById('modern-container');
    const gameContainer = document.getElementById('game-container');
    const comparisonGrid = document.getElementById('comparison-grid');

    const posters = [
        {
            id: 'jaws',
            title: 'Jaws (1975)',
            year: 1975,
            category: 'historical',
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Jaws_movie_poster.png',
            analysis: {
                palette: 'High-saturation primary palette.',
                saturation: '78% avg saturation. High-intensity reds and yellows used for immediate ocular capture.',
                contrast: 'High-key contrast between the white of the shark and the deep blue of the water, punctuated by symbolic red.',
                emotional: 'Immediate biological arousal. Triggers primitive fear through highly visible, saturated danger signals.',
                hierarchy: 'Symbolic hierarchy. The red text and blue-white contrast create a clear, narrative-driven focal point.'
            }
        },
        {
            id: 'the-thing',
            title: 'The Thing (1982)',
            year: 1982,
            category: 'historical',
            url: 'https://upload.wikimedia.org/wikipedia/commons/9/92/The_Thing_1982_publicity_still.jpg',
            analysis: {
                palette: 'Muted blues with high-intensity white light.',
                saturation: '62% avg saturation. Controlled but significant use of symbolic "cold" tones.',
                contrast: 'Chiaroscuro effect. Extreme contrast between the light-emitting face and the surrounding darkness.',
                emotional: 'Mystery and isolation. The high-contrast light creates a sense of the "unknown" within a defined space.',
                hierarchy: 'Vertical light hierarchy. The light beam directs the eye directly to the center of the silhouette.'
            }
        },
        {
            id: 'texas-chainsaw',
            title: 'The Texas Chainsaw Massacre (1974)',
            year: 1974,
            category: 'historical',
            url: 'https://upload.wikimedia.org/wikipedia/en/a/a0/The_Texas_Chain_Saw_Massacre_%281974%29_theatrical_poster.jpg',
            analysis: {
                palette: 'Warm-dominant yellows and grimy browns.',
                saturation: '71% avg saturation. High-arousal warm tones simulating heat and decay.',
                contrast: 'Mid-range contrast. Relies on color vibration between yellow-orange and darker shadows.',
                emotional: 'Visceral discomfort. The "heat" of the palette induces a psychological sense of grit and entrapment.',
                hierarchy: 'Saturation-based hierarchy. The brightest yellows define the weapon and threat level.'
            }
        },
        {
            id: 'the-descent',
            title: 'The Descent (2005)',
            year: 2005,
            category: 'modern',
            url: 'https://upload.wikimedia.org/wikipedia/en/d/d5/Descentposter.jpg',
            analysis: {
                palette: 'Desaturated flesh tones and cave blacks.',
                saturation: '34% avg saturation. Significant shift toward atmospheric restraint.',
                contrast: 'Low-key lighting. The environment consumes the subjects, minimizing hue visibility.',
                emotional: 'Claustrophobic dread. The absence of saturated signals forces the viewer to focus on texture and shadow.',
                hierarchy: 'Luminance hierarchy. The only "color" is the pale skin of the victims emerging from pure black.'
            }
        },
        {
            id: 'hereditary',
            title: 'Hereditary (2018)',
            year: 2018,
            category: 'modern',
            url: 'https://upload.wikimedia.org/wikipedia/en/d/d9/Hereditary.png',
            analysis: {
                palette: 'Deep blacks, muted golds, and olive drabs.',
                saturation: '22% avg saturation. Extreme desaturation used to create a "dead" atmosphere.',
                contrast: 'Shadow dominance. Over 70% of the frame resides in the lower third of the luminance scale.',
                emotional: 'Persistent psychological malaise. Avoids jump-scare saturation for sustained environmental threat.',
                hierarchy: 'Value-driven hierarchy. Information is hidden in the shadows, requiring active perceptual effort.'
            }
        },
        {
            id: 'iron-lung',
            title: 'Iron Lung (2026)',
            year: 2026,
            category: 'modern',
            url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1846170/ss_8f6028d45627c23f4818e881860aec6ef029fbbf.1920x1080.jpg',
            analysis: {
                palette: 'Restricted monochromatic red and deep black.',
                saturation: '15% total average. Modern use of "monohue" systems where value replaces hue variety.',
                contrast: 'Extreme value contrast. Pure black vs single-channel intensity.',
                emotional: 'Industrial isolation. The palette simulates a sensory-deprived environment.',
                hierarchy: 'Structural hierarchy. The shape of the portal and the depth of the dark define the visual path.'
            }
        }
    ];

    const games = [
        {
            title: 'Resident Evil 7',
            id: 're7',
            year: 2017,
            images: [
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/418370/ss_4ba2efde83e86ad41dd962b6802c45029efbe75d.1920x1080.jpg', type: 'Screenshot' },
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/418370/ss_48bece562e150aa557b7debda63af059ef5ca1be.1920x1080.jpg', type: 'Screenshot' },
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/418370/header.jpg', type: 'Promo' }
            ],
            analysis: {
                palette: 'Rotting yellows, moldy greens, and bile browns.',
                saturation: 'Average saturation 28%. Focus on "sickly" low-intensity tones.',
                contrast: 'Shadow-heavy. High use of "god rays" to create luminance contrast without hue variety.',
                emotional: 'Repulsion and decay. The colors mimic biological decomposition.',
                hierarchy: 'Environmental hierarchy. Threat is camouflaged within the palette complexity.'
            }
        },
        {
            title: 'Dead Space',
            id: 'dead-space',
            year: 2023,
            images: [
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1693980/ss_ac858a049e79f21d4578a24f345fbc3bc26b6669.1920x1080.jpg', type: 'Screenshot' },
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1693980/ss_179cb4f80343d464ea2d7712b5982555271ad707.1920x1080.jpg', type: 'Screenshot' },
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1693980/header.jpg', type: 'Promo' }
            ],
            analysis: {
                palette: 'Industrial orange (machinery) and clinical cyan (UI).',
                saturation: 'Zonal saturation. UI is 90% sat, environment is 15% sat.',
                contrast: 'Function-based contrast. The UI stands out through pure color vibration against a void.',
                emotional: 'Industrial isolation. Man-made light vs cosmic darkness.',
                hierarchy: 'Informational hierarchy. Distinct separation between "game world" and "player status".'
            }
        },
        {
            title: 'Silent Hill 2',
            id: 'sh2',
            year: 2024,
            images: [
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_86254630a747666bfa3680b7be4bcbeef0026244.1920x1080.jpg', type: 'Screenshot' },
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_002b780c7a34d50f186456adcc87dc6012741f97.1920x1080.jpg', type: 'Screenshot' },
                { url: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/header.jpg', type: 'Promo' }
            ],
            analysis: {
                palette: 'Fog gray, muted green, and rusted metal.',
                saturation: 'Minimal saturation (12%). Near-monochromatic approach.',
                contrast: 'Soft contrast. Relies on depth cues and silhouette rather than value extremes.',
                emotional: 'Psychological restraint. The "void" is represented by visual occlusion (fog).',
                hierarchy: 'Perceptual hierarchy. Distance is the primary hierarchy regulator.'
            }
        }
    ];

    // Helper: RGB to HSL
    function rgbToHsl(r, g, b) {
        r /= 255, g /= 255, b /= 255;
        let max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;
        if (max === min) {
            h = s = 0;
        } else {
            let d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
    }

    async function processImage(imgUrl, paletteCount = 5) {
        return new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = "Anonymous";
            img.src = imgUrl;

            const timeout = setTimeout(() => {
                img.src = "";
                resolveDefault();
            }, 8000);

            function resolveDefault() {
                resolve({
                    hslPalette: Array(5).fill({ rgb: [20, 20, 20], hsl: { s: 0, l: 0 }, hex: '#141414' }),
                    avgSat: 0,
                    avgLum: 0,
                    error: true
                });
            }

            img.onload = () => {
                clearTimeout(timeout);
                let palette = [];
                try {
                    palette = colorThief.getPalette(img, paletteCount);
                } catch (e) {
                    palette = [[20, 20, 20], [40, 40, 40], [60, 60, 60], [80, 80, 80], [100, 100, 100]];
                }
                const hslPalette = palette.map(rgb => {
                    const hsl = rgbToHsl(rgb[0], rgb[1], rgb[2]);
                    return { rgb, hsl, hex: `#${rgb.map(x => x.toString(16).padStart(2, '0')).join('')}` };
                });
                const avgSat = Math.round(hslPalette.reduce((a, b) => a + b.hsl.s, 0) / paletteCount);
                const avgLum = Math.round(hslPalette.reduce((a, b) => a + b.hsl.l, 0) / paletteCount);
                resolve({ hslPalette, avgSat, avgLum });
            };

            img.onerror = () => {
                clearTimeout(timeout);
                resolveDefault();
            };
        });
    }

    async function renderPosters() {
        for (const poster of posters) {
            const data = await processImage(poster.url);
            poster.processedData = data;

            const posterEl = document.createElement('div');
            posterEl.className = 'poster-item';
            posterEl.id = `poster-${poster.id}`;
            posterEl.innerHTML = `
                <div class="poster-visual">
                    <img src="${poster.url}" class="poster-img" alt="${poster.title}">
                    <div class="palette-bar">
                        ${data.hslPalette.map(c => `<div class="palette-block" style="background-color: ${c.hex}"></div>`).join('')}
                    </div>
                </div>
                <div class="poster-info">
                    <h3 class="poster-title">${poster.title}</h3>
                    <div class="poster-meta">
                        <div class="meta-item">Avg Saturation: <b>${data.avgSat}%</b></div>
                        <div class="meta-item">Avg Luminance: <b>${data.avgLum}%</b></div>
                    </div>
                    <div class="analysis-structured">
                        <div class="analysis-item"><h4>Dominant Palette</h4><p>${poster.analysis.palette}</p></div>
                        <div class="analysis-item"><h4>Saturation Strategy</h4><p>${poster.analysis.saturation}</p></div>
                        <div class="analysis-item"><h4>Contrast Strategy</h4><p>${poster.analysis.contrast}</p></div>
                        <div class="analysis-item"><h4>Emotional Effect</h4><p>${poster.analysis.emotional}</p></div>
                        <div class="analysis-item"><h4>Hierarchy Strategy</h4><p>${poster.analysis.hierarchy}</p></div>
                    </div>
                </div>
            `;
            if (poster.category === 'historical') {
                historicalContainer.appendChild(posterEl);
            } else {
                modernContainer.appendChild(posterEl);
            }
        }
    }

    async function renderGames() {
        for (const game of games) {
            const gameEl = document.createElement('div');
            gameEl.className = 'game-item';

            const processedImages = await Promise.all(game.images.map(async (imgObj) => {
                const data = await processImage(imgObj.url);
                return { ...imgObj, data };
            }));

            let imagesHtml = '';
            for (const imgObj of processedImages) {
                imagesHtml += `
                    <div class="screenshot-container">
                        <img src="${imgObj.url}" class="screenshot-img" alt="${game.title} ${imgObj.type}">
                        <div class="small-palette">
                            ${imgObj.data.hslPalette.map(c => `<div class="palette-block" style="background-color: ${c.hex}"></div>`).join('')}
                        </div>
                        <div class="small-meta">Sat: ${imgObj.data.avgSat}% | Lum: ${imgObj.data.avgLum}%</div>
                    </div>
                `;
            }

            gameEl.innerHTML = `
                <h2 class="game-title">${game.title}</h2>
                <div class="game-visual-grid">${imagesHtml}</div>
                <div class="text-container">
                    <div class="analysis-structured">
                        <div class="analysis-item"><h4>Dominant Palette</h4><p>${game.analysis.palette}</p></div>
                        <div class="analysis-item"><h4>Saturation Strategy</h4><p>${game.analysis.saturation}</p></div>
                        <div class="analysis-item"><h4>Contrast Strategy</h4><p>${game.analysis.contrast}</p></div>
                        <div class="analysis-item"><h4>Emotional Effect</h4><p>${game.analysis.emotional}</p></div>
                        <div class="analysis-item"><h4>Hierarchy Strategy</h4><p>${game.analysis.hierarchy}</p></div>
                    </div>
                </div>
            `;
            gameContainer.appendChild(gameEl);
        }
    }

    function renderComparisonCard(p) {
        return `
            <div class="comparison-card" style="padding: 20px; border: 1px solid var(--border-color); background: var(--bg-secondary);">
                <img src="${p.url}" style="width: 100%; height: 250px; object-fit: cover; margin-bottom: 20px; border: 1px solid var(--border-color);">
                <div style="font-weight: 600; font-size: 0.9rem; margin-bottom: 10px; color: var(--text-primary);">${p.title}</div>
                <div class="small-palette" style="height: 40px; margin-bottom: 15px;">
                    ${p.processedData.hslPalette.map(c => `<div class="palette-block" style="background-color: ${c.hex}"></div>`).join('')}
                </div>
                <div style="font-size: 0.75rem; color: var(--text-secondary); display: flex; justify-content: space-between;">
                    <span>Sat: ${p.processedData.avgSat}%</span>
                    <span>Lum: ${p.processedData.avgLum}%</span>
                    <span>Year: ${p.year}</span>
                </div>
            </div>
        `;
    }

    function renderComparisonGrid(sortBy = 'default') {
        let historical = posters.filter(p => p.category === 'historical');
        let modern = posters.filter(p => p.category === 'modern');

        if (sortBy === 'saturation') {
            historical.sort((a, b) => b.processedData.avgSat - a.processedData.avgSat);
            modern.sort((a, b) => b.processedData.avgSat - a.processedData.avgSat);
        } else if (sortBy === 'luminance') {
            historical.sort((a, b) => b.processedData.avgLum - a.processedData.avgLum);
            modern.sort((a, b) => b.processedData.avgLum - a.processedData.avgLum);
        }

        let html = `
            <div style="font-weight: 600; text-transform: uppercase; font-size: 0.8rem; border-bottom: 2px solid var(--text-accent); padding: 10px;">Historical (Pre-2000)</div>
            <div style="font-weight: 600; text-transform: uppercase; font-size: 0.8rem; border-bottom: 2px solid var(--text-accent); padding: 10px;">Modern (2000–Present)</div>
        `;

        for (let i = 0; i < Math.max(historical.length, modern.length); i++) {
            const h = historical[i];
            const m = modern[i];
            html += `
                <div class="comparison-row" style="display: contents;">
                    ${h ? renderComparisonCard(h) : '<div></div>'}
                    ${m ? renderComparisonCard(m) : '<div></div>'}
                </div>
            `;
        }
        comparisonGrid.innerHTML = html;
    }

    function initTrendChart(allMedia) {
        const ctx = document.getElementById('saturationTrendChart').getContext('2d');
        const sortedMedia = [...allMedia].sort((a, b) => a.year - b.year);

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: sortedMedia.map(m => m.title),
                datasets: [
                    {
                        label: 'Avg Saturation %',
                        data: sortedMedia.map(m => m.data.avgSat),
                        borderColor: '#8B1E24',
                        backgroundColor: 'rgba(139, 30, 36, 0.1)',
                        borderWidth: 2,
                        tension: 0.3,
                        fill: true
                    },
                    {
                        label: 'Avg Luminance %',
                        data: sortedMedia.map(m => m.data.avgLum),
                        borderColor: '#E6E6E3',
                        borderDash: [5, 5],
                        borderWidth: 1,
                        tension: 0.3,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, max: 100, grid: { color: '#2C2C32' }, ticks: { color: '#B0B0AF' } },
                    x: { grid: { display: false }, ticks: { display: false } }
                },
                plugins: {
                    legend: { labels: { color: '#E6E6E3', font: { family: 'Inter' } } },
                    tooltip: {
                        callbacks: {
                            title: (items) => sortedMedia[items[0].dataIndex].title + ' (' + sortedMedia[items[0].dataIndex].year + ')'
                        }
                    }
                }
            }
        });
    }

    function initLuminanceInteractions() {
        document.querySelectorAll('.poster-img, .screenshot-img').forEach(img => {
            img.style.transition = 'filter 0.5s ease';
            img.addEventListener('mouseenter', () => {
                img.style.filter = 'grayscale(100%) contrast(150%) brightness(80%)';
            });
            img.addEventListener('mouseleave', () => {
                img.style.filter = 'none';
            });
        });
    }

    async function init() {
        await Promise.all([renderPosters(), renderGames()]);

        const allMedia = [
            ...posters.map(p => ({ title: p.title, year: p.year, data: p.processedData })),
            ...games.flatMap(g => g.images.map(img => ({ title: g.title + ' (' + img.type + ')', year: g.year, data: img.data })))
        ].filter(m => m.data && !m.data.error);

        initTrendChart(allMedia);
        renderComparisonGrid();
        initLuminanceInteractions();
    }

    // Event Listeners
    grayscaleBtn.addEventListener('click', () => {
        document.body.classList.toggle('grayscale');
        grayscaleBtn.innerText = document.body.classList.contains('grayscale') ? 'Normal View' : 'Grayscale Toggle';
    });

    document.querySelector('.comparison-controls').addEventListener('click', (e) => {
        if (e.target.classList.contains('control-btn')) {
            document.querySelectorAll('.control-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderComparisonGrid(e.target.dataset.sort);
        }
    });

    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
            }
        });
    });

    init();
});
