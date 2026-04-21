const App = {
    state: {
        currentFilter: 'all',
        allData: [],
        searchTerm: '',
        isLoading: false,
        termsAccepted: false, //siempre mostrar términos
        favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
        searchHistory: JSON.parse(localStorage.getItem('searchHistory') || '[]'),
        currentResults: [],
        showFavorites: false,
        showHistory: false,
        sortBy: 'none'
    },

    config: {
        typeColors: {
            'BELLEZA': { bg: 'rgba(236, 72, 153, 0.15)', color: '#ec4899', border: 'rgba(236, 72, 153, 0.4)', icon: 'fa-spa' },
            'ELECTRONICA': { bg: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6', border: 'rgba(139, 92, 246, 0.4)', icon: 'fa-microchip' },
            'PARTES_ELECTRONICA': { bg: 'rgba(14, 165, 233, 0.15)', color: '#0ea5e9', border: 'rgba(14, 165, 233, 0.4)', icon: 'fa-memory' },
            'ACCESORIOS': { bg: 'rgba(20, 184, 166, 0.15)', color: '#14b8a6', border: 'rgba(20, 184, 166, 0.4)', icon: 'fa-headphones' },
            'SOFTWARE': { bg: 'rgba(34, 211, 238, 0.15)', color: '#22d3ee', border: 'rgba(34, 211, 238, 0.4)', icon: 'fa-code' },
            'ROPA': { bg: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', border: 'rgba(245, 158, 11, 0.4)', icon: 'fa-tshirt' },
            'CALZADO': { bg: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', border: 'rgba(239, 68, 68, 0.4)', icon: 'fa-shoe-prints' },
            'MAQUINAS': { bg: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4', border: 'rgba(6, 182, 212, 0.4)', icon: 'fa-cogs' },
            'MUEBLES': { bg: 'rgba(132, 204, 22, 0.15)', color: '#84cc16', border: 'rgba(132, 204, 22, 0.4)', icon: 'fa-couch' },
            'JUGUETES': { bg: 'rgba(249, 115, 22, 0.15)', color: '#f97316', border: 'rgba(249, 115, 22, 0.4)', icon: 'fa-gamepad' },
            'QUIMICOS': { bg: 'rgba(20, 184, 166, 0.15)', color: '#14b8a6', border: 'rgba(20, 184, 166, 0.4)', icon: 'fa-flask' },
            'PLASTICO': { bg: 'rgba(99, 102, 241, 0.15)', color: '#6366f1', border: 'rgba(99, 102, 241, 0.4)', icon: 'fa-box-open' },
            'PAPEL': { bg: 'rgba(120, 113, 108, 0.15)', color: '#78716c', border: 'rgba(120, 113, 108, 0.4)', icon: 'fa-newspaper' },
            'CUERO': { bg: 'rgba(169, 115, 22, 0.15)', color: '#a97316', border: 'rgba(169, 115, 22, 0.4)', icon: 'fa-hat-cowboy' },
            'CAUCHO': { bg: 'rgba(82, 82, 91, 0.15)', color: '#52525b', border: 'rgba(82, 82, 91, 0.4)', icon: 'fa-circle' }
        },
        typeNames: {
            'BELLEZA': 'Belleza y Cuidado Personal',
            'ELECTRONICA': 'Equipos Electrónicos',
            'PARTES_ELECTRONICA': 'Partes Electrónicas',
            'ACCESORIOS': 'Accesorios',
            'SOFTWARE': 'Software',
            'ROPA': 'Ropa y Textiles',
            'CALZADO': 'Calzado',
            'MAQUINAS': 'Maquinaria',
            'MUEBLES': 'Muebles',
            'JUGUETES': 'Juguetes',
            'QUIMICOS': 'Químicos',
            'PLASTICO': 'Plástico',
            'PAPEL': 'Papel',
            'CUERO': 'Cuero',
            'CAUCHO': 'Caucho'
        },
        typeDescriptions: {
            'BELLEZA': {
                desc: 'Productos para el cuidado personal, cosméticos y preparaciones de belleza. Incluye cremas, lociones, perfumes, champús, dentífricos y artículos de higiene personal.',
                examples: 'Polvos compactados, sombras, labiales, cremas hidratantes, perfumes, desodorantes'
            },
            'ELECTRONICA': {
                desc: 'Aparatos y equipos electrónicos completos. Dispositivos terminados que funcionan con electricidad y contienen circuitos integrados.',
                examples: 'Teléfonos móviles, computadoras, televisores, radios, cámaras digitales, tablets'
            },
            'PARTES_ELECTRONICA': {
                desc: 'Componentes y partes para la fabricación o reparación de equipos electrónicos. Piezas individuales que forman parte de dispositivos.',
                examples: 'Circuitos impresos, chips, memorias RAM, procesadores, tarjetas gráficas, condensadores'
            },
            'ACCESORIOS': {
                desc: 'Artículos complementarios que se usan junto con otros productos principales. Incluye fundas, estuches, correas y periféricos.',
                examples: 'Fundas para celulares, audífonos externos, cables USB, cargadores, mouse, teclados'
            },
            'SOFTWARE': {
                desc: 'Programas, licencias y productos digitales intangibles. Incluye sistemas operativos, aplicaciones y licencias de uso.',
                examples: 'Windows, Office, antivirus, apps descargables, licencias de software'
            },
            'ROPA': {
                desc: 'Prendas de vestir y accesorios textiles para el cuerpo humano. Incluye ropa terminada de todo tipo de materiales.',
                examples: 'Camisas, pantalones, vestidos, abrigos, playeras, ropa interior, calcetines'
            },
            'CALZADO': {
                desc: 'Calzado de cualquier material para proteger o decorar los pies. Incluye zapatos, botas, sandalias y similares.',
                examples: 'Zapatos de cuero, botas de goma, sandalias, tennis, pantuflas, chanclas'
            },
            'MAQUINAS': {
                desc: 'Máquinas, motores y equipos mecánicos o eléctricos industriales. Aparatos que realizan trabajo mecánico o productivo.',
                examples: 'Motores, generadores, bombas, compresores, tractores, máquinas de coser'
            },
            'MUEBLES': {
                desc: 'Mobiliario y artículos para amueblar espacios. Incluye muebles terminados para hogares, oficinas y espacios comerciales.',
                examples: 'Sillas, mesas, escritorios, closets, camas, estantes, sofás'
            },
            'JUGUETES': {
                desc: 'Juguetes, juegos y artículos recreativos para niños y adultos. Incluye juguetes de cualquier material.',
                examples: 'Muñecas, carros de juguete, videojuegos, tableros de juego, pelotas, rompecabezas'
            },
            'QUIMICOS': {
                desc: 'Sustancias y preparados químicos industriales. Incluye materias primas químicas y productos para diversas industrias.',
                examples: 'Plaguicidas, pinturas, barnices, tintas, adhesivos, solventes, perfumes'
            },
            'PLASTICO': {
                desc: 'Artículos manufacturados de plástico o materiales plásticos. Productos terminados de resinas sintéticas.',
                examples: 'Botellas, contenedores, tuberías, juguetes de plástico, bolsas, utensilios de cocina'
            },
            'PAPEL': {
                desc: 'Productos de papel, cartón y artículos de pulpa. Incluye papel para escritura, cartón y productos derivados.',
                examples: 'Papel bond, cartulinas, cuadernos, libros, periódicos, cartón, servilletas'
            },
            'CUERO': {
                desc: 'Artículos de cuero natural o sintético. Pieles curtidas y manufacturas de cuero para diversos usos.',
                examples: 'Bolsas de cuero, cinturones, carteras, billeteras, guantes de cuero, correas'
            },
            'CAUCHO': {
                desc: 'Artículos de caucho natural o sintético. Productos de goma para usos industriales y de consumo.',
                examples: 'Llantas, guantes de goma, bandas elásticas, mangueras, sellos, juntas'
            }
        }
    },

    async init() {
        this.bindEvents();
        this.loadTheme();
        this.checkTerms();
        await this.loadData();
        this.updateFavoritesCount();
        this.renderFavoritesPanel();
        this.renderHistoryPanel();
    },

    bindEvents() {
        document.getElementById('searchInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.search();
        });

        document.getElementById('searchInput')?.addEventListener('input', (e) => {
            this.state.searchTerm = e.target.value;
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e.target));
        });

        document.getElementById('clearSearch')?.addEventListener('click', () => this.clearSearch());

        document.querySelector('.favorites-btn')?.addEventListener('click', () => this.toggleFavoritesPanel());
        document.querySelector('.history-btn')?.addEventListener('click', () => this.toggleHistoryPanel());
        document.querySelector('.export-btn')?.addEventListener('click', () => this.showExportMenu());

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.dropdown')) {
                document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('show'));
            }
        });

        document.getElementById('categoryModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'categoryModal') {
                this.closeCategoryInfo();
            }
        });

        document.addEventListener('keydown', (e) => {
            const searchInput = document.getElementById('searchInput');
            
            if (e.key === 'Escape') {
                this.closeCategoryInfo();
                if (this.state.favoritesOpen) this.toggleFavoritesPanel();
                if (this.state.historyOpen) this.toggleHistoryPanel();
                if (searchInput && searchInput.value) {
                    this.clearInput();
                }
            }
            
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput?.focus();
            }
            
            if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
                e.preventDefault();
                searchInput?.focus();
            }
        });
    },

    checkTerms() {
        const termsModal = document.getElementById('termsModal');
        if (termsModal) {
            termsModal.style.display = this.state.termsAccepted ? 'none' : 'flex';
        }
    },

    async loadData() {
        try {
            this.state.allData = await DataService.loadFractions();
        } catch (error) {
            console.error('Error loading data:', error);
            this.showError('Error al cargar los datos');
        }
    },

    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    },

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
        this.showToast(`Tema ${newTheme === 'dark' ? 'oscuro' : 'claro'} activado`, 'success');
    },

    updateThemeIcon(theme) {
        const icon = document.querySelector('.theme-toggle i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-adjust';
        }
    },

    acceptTerms() {
        localStorage.setItem('termsAccepted', 'true');
        this.state.termsAccepted = true;
        document.getElementById('termsModal').style.display = 'none';
        this.showToast('¡Bienvenido a Busca Arancel MX!', 'success');
    },

    rejectTerms() {
        document.body.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; text-align: center; padding: 40px; font-family: 'Segoe UI', sans-serif; background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: white;">
                <div style="width: 120px; height: 120px; background: rgba(255,255,255,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin-bottom: 30px;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 4rem;"></i>
                </div>
                <h1 style="margin-bottom: 20px; font-size: 2.5rem;">Acceso Denegado</h1>
                <p style="max-width: 500px; margin-bottom: 40px; opacity: 0.9; font-size: 1.1rem;">Debes aceptar los Términos y Condiciones para utilizar el buscador.</p>
                <button onclick="location.reload()" style="background: white; color: #1e3a8a; border: none; padding: 18px 48px; border-radius: 12px; font-size: 1.1rem; cursor: pointer; font-weight: 600; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-redo"></i> Volver e intentar de nuevo
                </button>
            </div>
        `;
    },

    showCategoryInfo() {
        const modal = document.getElementById('categoryModal');
        const container = document.getElementById('categoryDescriptions');
        
        let html = '<div class="category-grid">';
        
        const categories = Object.keys(this.config.typeDescriptions);
        
        categories.forEach(cat => {
            const info = this.config.typeDescriptions[cat];
            const colors = this.config.typeColors[cat] || { color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' };
            const name = this.config.typeNames[cat] || cat;
            const icon = this.config.typeColors[cat]?.icon || 'fa-tag';
            
            html += `
                <div class="category-card">
                    <div class="category-card-header">
                        <div class="category-card-icon" style="background: ${colors.color};">
                            <i class="fas ${icon}"></i>
                        </div>
                        <div class="category-card-title">${name}</div>
                    </div>
                    <p class="category-card-desc">${info.desc}</p>
                    <div class="category-card-examples">
                        <span><i class="fas fa-lightbulb"></i> Ejemplos:</span>
                        <p>${info.examples}</p>
                    </div>
                </div>
            `;
        });
        
        html += '</div>';
        container.innerHTML = html;
        modal.classList.add('show');
    },

    closeCategoryInfo() {
        document.getElementById('categoryModal').classList.remove('show');
    },

    clearInput() {
        document.getElementById('searchInput').value = '';
        this.state.searchTerm = '';
        document.getElementById('searchInput').focus();
    },

    quickSearch(term) {
        document.getElementById('searchInput').value = term;
        this.state.searchTerm = term;
        this.search();
    },

    async search() {
        const resultsDiv = document.getElementById('results');
        const resultsHeader = document.getElementById('resultsHeader');
        const resultsCount = document.getElementById('resultsCount');

        const categoryMap = {
            'ropa': 'ROPA',
            'belleza': 'BELLEZA',
            'electrónica': 'ELECTRONICA',
            'electronica': 'ELECTRONICA',
            'partes electrónicas': 'PARTES_ELECTRONICA',
            'partes electronicas': 'PARTES_ELECTRONICA',
            'accesorios': 'ACCESORIOS',
            'software': 'SOFTWARE',
            'calzado': 'CALZADO',
            'maquinaria': 'MAQUINAS',
            'máquinas': 'MAQUINAS',
            'muebles': 'MUEBLES',
            'juguetes': 'JUGUETES',
            'químicos': 'QUIMICOS',
            'quimicos': 'QUIMICOS',
            'plástico': 'PLASTICO',
            'plastico': 'PLASTICO',
            'papel': 'PAPEL'
        };

        const normalizedTerm = this.state.searchTerm?.toLowerCase().trim();
        if (normalizedTerm && categoryMap[normalizedTerm]) {
            this.state.currentFilter = categoryMap[normalizedTerm];
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            const filterBtn = document.querySelector(`.filter-btn[data-filter="${this.state.currentFilter}"]`);
            if (filterBtn) filterBtn.classList.add('active');
            this.state.searchTerm = '';
            document.getElementById('searchInput').value = '';
        }

        if (this.state.searchTerm && !this.state.showFavorites) {
            this.addToHistory(this.state.searchTerm);
        }

        this.showLoading();

        try {
            let results = this.state.allData;

            if (this.state.searchTerm) {
                results = DataService.filterBySearch(results, this.state.searchTerm);
            }

            if (this.state.currentFilter !== 'all') {
                results = DataService.filterByCategory(results, this.state.currentFilter);
            }

            if (this.state.sortBy !== 'none') {
                results = DataService.sortResults(results, this.state.sortBy);
            }

            this.state.currentResults = results;
            
            
            
            resultsHeader.style.display = 'flex';
            resultsCount.innerHTML = `<i class="fas fa-list"></i> Se encontraron <strong>${results.length}</strong> resultado${results.length !== 1 ? 's' : ''}`;
            
            this.displayResults(results);
        } catch (error) {
            console.error('Search error:', error);
            this.showError('Error en la búsqueda');
        }
    },

    sortResults(sortBy) {
        this.state.sortBy = sortBy;
        this.search();
        this.showToast(`Ordenado por ${sortBy === 'code' ? 'código' : 'tipo'}`, 'success');
    },

    showLoading() {
        document.getElementById('results').innerHTML = `
            <div class="loading">
                <i class="fas fa-spinner"></i>
                <p>Buscando fracciones...</p>
            </div>
        `;
    },

    showError(message) {
        document.getElementById('results').innerHTML = `
            <div class="error">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>¡Ups! Algo salió mal</h3>
                <p>${message}</p>
            </div>
        `;
    },

    displayResults(results, lazyLoad = true) {
        const resultsDiv = document.getElementById('results');
        const MAX_INITIAL = 50;

        if (results.length === 0) {
            resultsDiv.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search-minus"></i>
                    <h3>No se encontraron resultados</h3>
                    <p>Intenta con otros términos de búsqueda o selecciona otra categoría</p>
                </div>
            `;
            return;
        }

        const displayResults = results.length > MAX_INITIAL ? results.slice(0, MAX_INITIAL) : results;
        resultsDiv.innerHTML = displayResults.map((item, index) => this.createResultCard(item, index)).join('');
        
        if (results.length > MAX_INITIAL) {
            resultsDiv.innerHTML += `
                <div class="load-more-container" style="text-align: center; padding: 24px;">
                    <button class="btn btn-primary" onclick="App.loadMoreResults()" style="max-width: 300px; margin: 0 auto;">
                        <i class="fas fa-chevron-down"></i> Ver más (${results.length - MAX_INITIAL} restantes)
                    </button>
                </div>
            `;
        }
        
        this.bindCardEvents();
    },

    loadMoreResults() {
        const results = this.state.currentResults;
        const currentCount = document.querySelectorAll('.result-card').length;
        const ADD_MORE = 50;
        const resultsDiv = document.getElementById('results');
        
        const moreResults = results.slice(currentCount, currentCount + ADD_MORE);
        const cardsHtml = moreResults.map((item, index) => this.createResultCard(item, currentCount + index)).join('');
        
        const loadMoreBtn = resultsDiv.querySelector('.load-more-container');
        if (loadMoreBtn) loadMoreBtn.remove();
        
        resultsDiv.insertAdjacentHTML('beforeend', cardsHtml);
        
        const remaining = results.length - currentCount - ADD_MORE;
        if (remaining > 0) {
            resultsDiv.innerHTML += `
                <div class="load-more-container" style="text-align: center; padding: 24px;">
                    <button class="btn btn-primary" onclick="App.loadMoreResults()" style="max-width: 300px; margin: 0 auto;">
                        <i class="fas fa-chevron-down"></i> Ver más (${remaining} restantes)
                    </button>
                </div>
            `;
        }
        
        this.bindCardEvents();
    },

    createResultCard(item, index) {
        const colors = this.config.typeColors[item.type] || { bg: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', border: 'rgba(59, 130, 246, 0.4)', icon: 'fa-tag' };
        const typeName = this.config.typeNames[item.type] || item.type;
        const isFavorite = this.state.favorites.some(f => f.code === item.code);
        
        return `
            <article class="result-card" style="animation-delay: ${index * 0.05}s; border-left: 4px solid ${colors.color};" data-code="${item.code}">
                <div class="result-header">
                    <div class="fraction-code tooltip" data-tooltip="Clic para copiar" onclick="App.copyCode('${item.code}')">
                        <i class="fas fa-hashtag"></i>
                        ${item.code}
                    </div>
                    <div class="result-actions">
                        <button class="action-btn ${isFavorite ? 'active' : ''}" onclick="App.toggleFavorite('${item.code}')" aria-label="${isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
                            <i class="fas fa-heart"></i>
                        </button>
                        <span class="fraction-type" style="background: ${colors.bg}; color: ${colors.color}; border-color: ${colors.border};">
                            <i class="fas ${colors.icon}"></i> ${typeName}
                        </span>
                    </div>
                </div>
                <p class="result-description">${item.description}</p>
                <div class="result-meta">
                    <span class="meta-item tooltip" data-tooltip="Cuota arancelaria">
                        <i class="fas fa-percentage"></i>
                        Cuota: <span class="value">${item.cuota}%</span>
                    </span>
                    <span class="meta-item tooltip" data-tooltip="Unidad de medida">
                        <i class="fas fa-ruler"></i>
                        Und: <span class="value">${item.unit}</span>
                    </span>
                    <span class="meta-item tooltip" data-tooltip="${item.impExp === 'Ex.' ? 'Para exportar' : 'Para importar'}">
                        <i class="fas ${item.impExp === 'Ex.' ? 'fa-arrow-up' : 'fa-arrow-down'}"></i>
                        ${item.impExp === 'Ex.' ? 'Exportación' : 'Importación'}
                    </span>
                </div>
            </article>
        `;
    },

    bindCardEvents() {
        document.querySelectorAll('.result-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.borderColor = 'var(--primary-light)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.borderColor = '';
            });
        });
    },

    toggleFavorite(code) {
        const item = this.state.allData.find(i => i.code === code);
        if (!item) return;

        const index = this.state.favorites.findIndex(f => f.code === code);
        
        if (index > -1) {
            this.state.favorites.splice(index, 1);
            this.showToast('Eliminado de favoritos', 'success');
        } else {
            this.state.favorites.push(item);
            this.showToast('Agregado a favoritos', 'success');
        }

        localStorage.setItem('favorites', JSON.stringify(this.state.favorites));
        this.updateFavoritesCount();
        this.renderFavoritesPanel();
        
        const btn = document.querySelector(`.result-card[data-code="${code}"] .action-btn`);
        if (btn) btn.classList.toggle('active');
        
        if (this.state.showFavorites) {
            const filtered = this.state.showFavorites === 'all' ? this.state.favorites : this.state.favorites.filter(f => f.type === this.state.showFavorites);
            this.displayResults(filtered);
        }
    },

    updateFavoritesCount() {
        const badge = document.querySelector('.favorites-btn .badge');
        if (badge) {
            badge.textContent = this.state.favorites.length;
            badge.style.display = this.state.favorites.length > 0 ? 'flex' : 'none';
        }
    },

    toggleFavoritesPanel() {
        const panel = document.getElementById('favoritesPanel');
        const historyPanel = document.getElementById('historyPanel');
        
        historyPanel?.classList.remove('show');
        this.state.showHistory = false;
        document.querySelector('.history-btn')?.classList.remove('active');
        
        this.state.showFavorites = this.state.showFavorites ? false : 'all';
        panel?.classList.toggle('show', this.state.showFavorites);
        document.querySelector('.favorites-btn')?.classList.toggle('active', this.state.showFavorites);
        
        if (this.state.showFavorites) {
            this.displayResults(this.state.favorites);
        }
    },

    toggleHistoryPanel() {
        const panel = document.getElementById('historyPanel');
        const favoritesPanel = document.getElementById('favoritesPanel');
        
        favoritesPanel?.classList.remove('show');
        this.state.showFavorites = false;
        document.querySelector('.favorites-btn')?.classList.remove('active');
        
        this.state.showHistory = this.state.showHistory ? false : true;
        panel?.classList.toggle('show', this.state.showHistory);
        document.querySelector('.history-btn')?.classList.toggle('active', this.state.showHistory);
    },

    addToHistory(term) {
        const history = this.state.searchHistory.filter(h => h.toLowerCase() !== term.toLowerCase());
        history.unshift(term);
        this.state.searchHistory = history.slice(0, 20);
        localStorage.setItem('searchHistory', JSON.stringify(this.state.searchHistory));
        this.renderHistoryPanel();
    },

    clearHistory() {
        this.state.searchHistory = [];
        localStorage.setItem('searchHistory', JSON.stringify(this.state.searchHistory));
        this.renderHistoryPanel();
        this.showToast('Historial limpiado', 'success');
    },

    searchFromHistory(term) {
        document.getElementById('searchInput').value = term;
        this.state.searchTerm = term;
        this.search();
        document.getElementById('historyPanel')?.classList.remove('show');
        this.state.showHistory = false;
        document.querySelector('.history-btn')?.classList.remove('active');
    },

    renderFavoritesPanel() {
        const panel = document.getElementById('favoritesPanel');
        if (!panel) return;

        if (this.state.favorites.length === 0) {
            panel.innerHTML = `
                <div class="panel-header">
                    <h3><i class="fas fa-heart"></i> Favoritos</h3>
                    <p class="panel-subtitle">Tus fracciones guardadas</p>
                </div>
                <div class="panel-content">
                    <div class="empty-panel">
                        <i class="fas fa-heart-broken"></i>
                        <p>No tienes favoritos guardados</p>
                        <span>Haz clic en el corazón de cualquier resultado para guardarlo</span>
                    </div>
                </div>
            `;
            return;
        }

        const categories = [...new Set(this.state.favorites.map(f => f.type))];
        
        panel.innerHTML = `
            <div class="panel-header">
                <h3><i class="fas fa-heart"></i> Favoritos</h3>
                <p class="panel-subtitle">${this.state.favorites.length} fracción${this.state.favorites.length !== 1 ? 'es' : ''} guardada${this.state.favorites.length !== 1 ? 's' : ''}</p>
            </div>
            <div class="panel-header" style="background: var(--gray-200); padding: 12px 24px;">
                <div class="panel-tabs">
                    <button class="panel-tab active" onclick="App.filterFavorites('all')"><i class="fas fa-globe"></i> Todos</button>
                    ${categories.map(cat => {
                        const config = this.config.typeColors[cat] || { color: '#3b82f6', icon: 'fa-tag' };
                        return `<button class="panel-tab" onclick="App.filterFavorites('${cat}')" style="border-left: 3px solid ${config.color};">
                            <i class="fas ${config.icon}"></i> ${this.config.typeNames[cat] || cat}
                        </button>`;
                    }).join('')}
                </div>
            </div>
            <div class="panel-content" id="favoritesList">
                ${this.state.favorites.map(item => this.createFavoriteItem(item)).join('')}
            </div>
        `;
    },

    createFavoriteItem(item) {
        const colors = this.config.typeColors[item.type] || { color: '#3b82f6', icon: 'fa-tag' };
        return `
            <div class="favorite-item" onclick="App.viewFavoriteDetail('${item.code}')">
                <div class="favorite-code">${item.code}</div>
                <div class="favorite-info">
                    <p class="favorite-desc">${item.description.substring(0, 50)}...</p>
                    <span class="favorite-tag" style="color: ${colors.color}"><i class="fas ${colors.icon}"></i> ${this.config.typeNames[item.type] || item.type}</span>
                </div>
                <button class="remove-fav" onclick="event.stopPropagation(); App.toggleFavorite('${item.code}')">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    },

    filterFavorites(category) {
        this.state.showFavorites = category;
        document.querySelectorAll('.favorites-panel .panel-tab').forEach(tab => tab.classList.remove('active'));
        event.target.classList.add('active');
        
        const results = category === 'all' ? this.state.favorites : this.state.favorites.filter(f => f.type === category);
        this.displayResults(results);
    },

    viewFavoriteDetail(code) {
        document.getElementById('favoritesPanel')?.classList.remove('show');
        this.state.showFavorites = false;
        document.querySelector('.favorites-btn')?.classList.remove('active');
        
        const item = this.state.favorites.find(f => f.code === code);
        if (item) {
            document.getElementById('searchInput').value = '';
            this.state.searchTerm = '';
            this.displayResults([item]);
            document.getElementById('resultsHeader').style.display = 'flex';
            document.getElementById('resultsCount').innerHTML = `<i class="fas fa-heart"></i> Favorito seleccionado`;
        }
    },

    renderHistoryPanel() {
        const panel = document.getElementById('historyPanel');
        if (!panel) return;

        if (this.state.searchHistory.length === 0) {
            panel.innerHTML = `
                <div class="panel-header">
                    <h3><i class="fas fa-history"></i> Historial</h3>
                    <p class="panel-subtitle">Búsquedas recientes</p>
                </div>
                <div class="panel-content">
                    <div class="empty-panel">
                        <i class="fas fa-clock"></i>
                        <p>Sin búsquedas recientes</p>
                        <span>Tu historial de búsquedas aparecerá aquí</span>
                    </div>
                </div>
            `;
            return;
        }

        panel.innerHTML = `
            <div class="panel-header">
                <h3><i class="fas fa-history"></i> Historial</h3>
                <p class="panel-subtitle">${this.state.searchHistory.length} búsqueda${this.state.searchHistory.length !== 1 ? 's' : ''} reciente${this.state.searchHistory.length !== 1 ? 's' : ''}</p>
            </div>
            <div class="panel-header" style="background: var(--gray-200); padding: 12px 24px; border-radius: 0;">
                <button class="clear-history-btn" onclick="App.clearHistory()">
                    <i class="fas fa-trash-alt"></i> Limpiar todo
                </button>
            </div>
            <div class="panel-content">
                ${this.state.searchHistory.map(term => `
                    <div class="history-item" onclick="App.searchFromHistory('${term.replace(/'/g, "\\'")}')">
                        <i class="fas fa-search"></i>
                        <span>${term}</span>
                        <button class="remove-history" onclick="event.stopPropagation(); App.removeFromHistory('${term.replace(/'/g, "\\'")}')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
    },

    removeFromHistory(term) {
        this.state.searchHistory = this.state.searchHistory.filter(h => h !== term);
        localStorage.setItem('searchHistory', JSON.stringify(this.state.searchHistory));
        this.renderHistoryPanel();
    },

    showExportMenu() {
        const menu = document.getElementById('exportMenu');
        if (menu) {
            menu.classList.toggle('show');
        }
    },

    exportToCSV() {
        const data = this.state.currentResults.length > 0 ? this.state.currentResults : this.state.allData;
        
        if (data.length === 0) {
            this.showToast('No hay datos para exportar', 'error');
            return;
        }

        const headers = ['Código', 'Descripción', 'Tipo', 'Cuota (%)', 'Unidad', 'Importación/Exportación'];
        const rows = data.map(item => [
            item.code,
            `"${item.description}"`,
            item.type,
            item.cuota,
            item.unit,
            item.impExp === 'Ex.' ? 'Exportación' : 'Importación'
        ]);

        const csv = [headers.join(';'), ...rows.map(r => r.join(';'))].join('\n');
        const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `busca_arancel_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();

        document.getElementById('exportMenu')?.classList.remove('show');
        this.showToast(`Exportados ${data.length} registros`, 'success');
    },

    exportToPDF() {
        const data = this.state.currentResults.length > 0 ? this.state.currentResults : this.state.allData;
        
        if (data.length === 0) {
            this.showToast('No hay datos para exportar', 'error');
            return;
        }

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Busca Arancel MX - Exportación</title>
                <style>
                    body { font-family: 'Segoe UI', sans-serif; padding: 40px; }
                    h1 { color: #1e3a8a; text-align: center; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                    th { background: #1e3a8a; color: white; }
                    tr:nth-child(even) { background: #f9f9f9; }
                    .footer { text-align: center; margin-top: 30px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <h1>🔍 Busca Arancel MX</h1>
                <p style="text-align:center;">📅 Exportación del ${new Date().toLocaleDateString('es-MX')}</p>
                <p style="text-align:center;"><strong>Total de registros:</strong> ${data.length}</p>
                <table>
                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Descripción</th>
                            <th>Tipo</th>
                            <th>Cuota</th>
                            <th>Unidad</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map(item => `
                            <tr>
                                <td><strong>${item.code}</strong></td>
                                <td>${item.description}</td>
                                <td>${item.type}</td>
                                <td>${item.cuota}%</td>
                                <td>${item.unit}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <div class="footer">
                    Generado por 🔍 Busca Arancel MX - Solo fines educativos
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();

        document.getElementById('exportMenu')?.classList.remove('show');
        this.showToast(`Exportando ${data.length} registros`, 'success');
    },

    copyCode(code) {
        navigator.clipboard.writeText(code).then(() => {
            this.showToast(`📋 Código copiado: ${code}`, 'success');
        }).catch(() => {
            this.showToast('Error al copiar', 'error');
        });
    },

    showToast(message, type = 'success') {
        const existingToast = document.querySelector('.toast');
        if (existingToast) existingToast.remove();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'success' ? 'check-circle' : (type === 'error' ? 'exclamation-circle' : 'info-circle');
        toast.innerHTML = `<i class="fas fa-${icon}"></i> ${message}`;
        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'fadeIn 0.3s ease-out reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    setFilter(btn) {
        this.state.currentFilter = btn.dataset.filter || 'all';
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.search();
    },

    clearSearch() {
        document.getElementById('searchInput').value = '';
        this.state.searchTerm = '';
        this.state.currentFilter = 'all';
        this.state.showFavorites = false;
        this.state.sortBy = 'none';
        this.state.currentResults = [];
        
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (allBtn) allBtn.classList.add('active');
        
        document.getElementById('favoritesPanel')?.classList.remove('show');
        document.querySelector('.favorites-btn')?.classList.remove('active');
        
        
        document.getElementById('results').innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3>Buscar Fracciones Arancelarias</h3>
                <p>Ingresa un término de búsqueda o selecciona una categoría para comenzar</p>
                <div class="empty-suggestions">
                    <span class="suggestion">💡 Sugerencias:</span>
                    <button onclick="App.quickSearch('teléfonos')"><i class="fas fa-mobile-alt"></i> Teléfonos</button>
                    <button onclick="App.quickSearch('zapatos')"><i class="fas fa-shoe-prints"></i> Zapatos</button>
                    <button onclick="App.quickSearch('computadora')"><i class="fas fa-laptop"></i> Computadoras</button>
                </div>
            </div>
        `;
        document.getElementById('resultsHeader').style.display = 'none';
    }
};

const DataService = {
    async loadFractions() {
        const cacheKey = 'buscaArancel_cache';
        const cacheTimeKey = 'buscaArancel_cacheTime';
        const cacheDuration = 24 * 60 * 60 * 1000;
        
        const cachedData = localStorage.getItem(cacheKey);
        const cacheTime = localStorage.getItem(cacheTimeKey);
        const now = Date.now();
        
        if (cachedData && cacheTime && (now - parseInt(cacheTime)) < cacheDuration) {
            return JSON.parse(cachedData);
        }
        
        try {
            const response = await fetch('../data/fracciones_unificado.json');
            if (!response.ok) throw new Error('Error loading data');
            const data = await response.json();
            
            try {
                localStorage.setItem(cacheKey, JSON.stringify(data));
                localStorage.setItem(cacheTimeKey, now.toString());
            } catch (e) {
                console.warn('Cache full, using memory only');
            }
            
            return data;
        } catch (error) {
            console.error('Data loading error:', error);
            return [];
        }
    },

    filterBySearch(data, term) {
        const normalizedTerm = term.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        
        return data.filter(item => {
            const descNormalized = item.description.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
            return descNormalized.includes(normalizedTerm) || 
                   item.code.toLowerCase().includes(term.toLowerCase());
        });
    },

    filterByCategory(data, category) {
        return data.filter(item => item.type === category);
    },

    sortResults(data, sortBy = 'code') {
        return [...data].sort((a, b) => {
            if (sortBy === 'code') return a.code.localeCompare(b.code);
            if (sortBy === 'type') return (a.type || '').localeCompare(b.type || '');
            return 0;
        });
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
