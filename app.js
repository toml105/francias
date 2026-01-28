
                <!-- Quick Practice -->
                <h2 class="section-title mt-xl">Quick Practice</h2>
                <div class="card-grid">
                    <div class="practice-mode-card" onclick="app.startQuickPractice('verbs')">
                        <div class="practice-mode-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                                <path d="M2 17l10 5 10-5"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Verb Conjugation</div>
                        <div class="practice-mode-desc">Practice verb forms</div>
                    </div>
                    <div class="practice-mode-card" onclick="app.startQuickPractice('vocab')">
                        <div class="practice-mode-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Vocabulary</div>
                        <div class="practice-mode-desc">Learn new words</div>
                    </div>
                    <div class="practice-mode-card" onclick="app.startQuickPractice('flashcards')">
                        <div class="practice-mode-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                                <line x1="8" y1="21" x2="16" y2="21"/>
                                <line x1="12" y1="17" x2="12" y2="21"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Flashcards</div>
                        <div class="practice-mode-desc">Quick review mode</div>
                    </div>
                    <div class="practice-mode-card" onclick="app.startQuickPractice('sentences')">
                        <div class="practice-mode-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="17" y1="10" x2="3" y2="10"/>
                                <line x1="21" y1="6" x2="3" y2="6"/>
                                <line x1="21" y1="14" x2="3" y2="14"/>
                                <line x1="17" y1="18" x2="3" y2="18"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Sentence Builder</div>
                        <div class="practice-mode-desc">Construct sentences</div>
                    </div>
                </div>
            </div>
        `;
    }

    calculateLevel() {
        const xp = this.stats.xp;
        if (xp < 100) return 'A1';
        if (xp < 300) return 'A2';
        if (xp < 600) return 'B1';
        if (xp < 1000) return 'B2';
        if (xp < 1500) return 'C1';
        return 'C2';
    }

    // ==========================================
    // VERBS VIEW
    // ==========================================
    renderVerbs() {
        const groups = { irregular: [], er: [], ir: [], re: [] };
        FRENCH_VERBS.forEach(verb => {
            if (groups[verb.group]) {
                groups[verb.group].push(verb);
            }
        });

        return `
            <div class="view active" id="verbsView">
                <h1 class="page-title">French Verbs</h1>
                <p class="subtitle">${FRENCH_VERBS.length}+ verbs with full conjugations</p>
                
                <!-- Search -->
                <div class="search-container">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="M21 21l-4.35-4.35"/>
                    </svg>
                    <input type="text" class="search-input" id="verbSearch" placeholder="Search verbs...">
                </div>

                <!-- Filters -->
                <div class="filter-row">
                    <button class="filter-chip active" data-filter="all">All (${FRENCH_VERBS.length})</button>
                    <button class="filter-chip" data-filter="irregular">Irregular (${groups.irregular.length})</button>
                    <button class="filter-chip" data-filter="er">-ER Verbs (${groups.er.length})</button>
                    <button class="filter-chip" data-filter="ir">-IR Verbs (${groups.ir.length})</button>
                    <button class="filter-chip" data-filter="re">-RE Verbs (${groups.re.length})</button>
                </div>

                <!-- Verb List -->
                <div class="card-grid" id="verbList">
                    ${FRENCH_VERBS.map(verb => this.renderVerbCard(verb)).join('')}
                </div>
            </div>
        `;
    }

    renderVerbCard(verb) {
        const isStudied = this.stats.verbsStudied[verb.infinitive];
        return `
            <div class="verb-card" data-group="${verb.group}" data-verb="${verb.infinitive}" onclick="app.showVerbDetail('${verb.infinitive}')">
                <div class="verb-card-header">
                    <div>
                        <div class="verb-infinitive">${verb.infinitive}</div>
                        <div class="verb-translation">${verb.translation}</div>
                    </div>
                    <span class="verb-group ${verb.group}">${verb.group}</span>
                </div>
                ${isStudied ? '<span class="badge badge-success">Studied</span>' : ''}
            </div>
        `;
    }

    setupVerbsView() {
        // Search functionality
        const searchInput = document.getElementById('verbSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();
                const cards = document.querySelectorAll('.verb-card');
                cards.forEach(card => {
                    const verb = card.dataset.verb.toLowerCase();
                    card.style.display = verb.includes(query) ? 'block' : 'none';
                });
            });
        }

        // Filter functionality
        const filterChips = document.querySelectorAll('.filter-chip');
        filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                filterChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                const filter = chip.dataset.filter;
                const cards = document.querySelectorAll('.verb-card');
                cards.forEach(card => {
                    if (filter === 'all' || card.dataset.group === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    showVerbDetail(infinitive) {
        const verb = FRENCH_VERBS.find(v => v.infinitive === infinitive);
        if (!verb) return;

        // Mark as studied
        this.stats.verbsStudied[infinitive] = true;
        this.stats.xp += 2;
        this.saveStats();

        const modal = document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <div>
                        <h2 class="modal-title">${verb.infinitive}</h2>
                        <p class="text-muted">${verb.translation}</p>
                    </div>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body">
                    <div class="flex gap-sm mb-lg">
                        <span class="verb-group ${verb.group}">${verb.group}</span>
                        <span class="badge badge-primary">Auxiliary: ${verb.auxiliary}</span>
                    </div>
                    
                    <div class="tabs" id="tenseTabs">
                        ${Object.keys(TENSE_NAMES).map((tense, i) => `
                            <button class="tab ${i === 0 ? 'active' : ''}" data-tense="${tense}">${TENSE_NAMES[tense]}</button>
                        `).join('')}
                    </div>

                    <div id="conjugationContent">
                        ${this.renderConjugationTable(verb, 'present')}
                    </div>

                    <div class="mt-lg">
                        <h4 class="mb-sm">Past Participle</h4>
                        <p class="text-muted">${verb.pastParticiple}</p>
                    </div>
                    <div class="mt-md">
                        <h4 class="mb-sm">Present Participle</h4>
                        <p class="text-muted">${verb.presentParticiple}</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="app.practiceVerb('${infinitive}')">Practice This Verb</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup tab switching
        const tabs = modal.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const content = document.getElementById('conjugationContent');
                content.innerHTML = this.renderConjugationTable(verb, tab.dataset.tense);
            });
        });

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    renderConjugationTable(verb, tense) {
        const conjugation = verb.conjugations[tense];
        if (!conjugation) return '<p class="text-muted">Conjugation not available for this tense.</p>';

        const pronounOrder = tense === 'imperative' ? ['tu', 'nous', 'vous'] : ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
        
        return `
            <table class="conjugation-table">
                <thead>
                    <tr>
                        <th>Pronoun</th>
                        <th>Conjugation</th>
                    </tr>
                </thead>
                <tbody>
                    ${pronounOrder.map(pronoun => `
                        <tr>
                            <td class="pronoun">${PRONOUNS[pronoun] || pronoun}</td>
                            <td class="conjugation">${conjugation[pronoun] || '-'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // ==========================================
    // VOCABULARY VIEW
    // ==========================================
    renderVocab() {
        return `
            <div class="view active" id="vocabView">
                <h1 class="page-title">Vocabulary</h1>
                <p class="subtitle">${getVocabularyCount()}+ words across ${Object.keys(FRENCH_VOCABULARY).length} categories</p>
                
                <!-- Search -->
                <div class="search-container">
                    <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="M21 21l-4.35-4.35"/>
                    </svg>
                    <input type="text" class="search-input" id="vocabSearch" placeholder="Search vocabulary...">
                </div>

                <!-- Categories -->
                <div class="card-grid" id="vocabCategories">
                    ${Object.keys(FRENCH_VOCABULARY).map(key => {
                        const cat = FRENCH_VOCABULARY[key];
                        const studied = cat.words.filter(w => this.stats.vocabStudied[w.french]).length;
                        return `
                            <div class="category-card" onclick="app.showVocabCategory('${key}')">
                                <div class="category-icon">${cat.icon}</div>
                                <div class="category-name">${cat.name}</div>
                                <div class="category-count">${cat.words.length} words</div>
                                <div class="progress-container mt-md">
                                    <div class="progress-bar" style="width: ${(studied/cat.words.length)*100}%"></div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        `;
    }

    setupVocabView() {
        const searchInput = document.getElementById('vocabSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value.toLowerCase();
                if (query.length > 1) {
                    this.showVocabSearchResults(query);
                } else {
                    document.getElementById('vocabCategories').innerHTML = Object.keys(FRENCH_VOCABULARY).map(key => {
                        const cat = FRENCH_VOCABULARY[key];
                        return `
                            <div class="category-card" onclick="app.showVocabCategory('${key}')">
                                <div class="category-icon">${cat.icon}</div>
                                <div class="category-name">${cat.name}</div>
                                <div class="category-count">${cat.words.length} words</div>
                            </div>
                        `;
                    }).join('');
                }
            });
        }
    }

    showVocabSearchResults(query) {
        const allVocab = getAllVocabulary();
        const results = allVocab.filter(w => 
            w.french.toLowerCase().includes(query) || 
            w.english.toLowerCase().includes(query)
        );

        document.getElementById('vocabCategories').innerHTML = `
            <div class="card-list" style="grid-column: 1/-1;">
                ${results.length === 0 ? '<p class="text-muted">No results found</p>' : ''}
                ${results.slice(0, 20).map(word => `
                    <div class="vocab-item" onclick="app.showVocabDetail('${word.french}', '${word.category}')">
                        <div>
                            <div class="vocab-french">${word.french}</div>
                            <div class="vocab-english">${word.english}</div>
                        </div>
                        <span class="tag">${FRENCH_VOCABULARY[word.category].name}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    showVocabCategory(categoryKey) {
        const category = FRENCH_VOCABULARY[categoryKey];
        if (!category) return;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal" style="max-width: 600px;">
                <div class="modal-header">
                    <div>
                        <h2 class="modal-title">${category.icon} ${category.name}</h2>
                        <p class="text-muted">${category.words.length} words</p>
                    </div>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body" style="max-height: 60vh; overflow-y: auto;">
                    <div class="card-list">
                        ${category.words.map(word => {
                            const isStudied = this.stats.vocabStudied[word.french];
                            return `
                                <div class="vocab-item" onclick="app.showVocabDetail('${word.french}', '${categoryKey}')">
                                    <div>
                                        <div class="vocab-french">${word.french}</div>
                                        <div class="vocab-english">${word.english}</div>
                                        <div class="vocab-phonetic">${word.phonetic}</div>
                                    </div>
                                    ${isStudied ? '<span class="badge badge-success">✓</span>' : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="app.practiceCategory('${categoryKey}')">Practice This Category</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    showVocabDetail(french, categoryKey) {
        const category = FRENCH_VOCABULARY[categoryKey];
        const word = category.words.find(w => w.french === french);
        if (!word) return;

        // Mark as studied
        this.stats.vocabStudied[french] = true;
        this.stats.xp += 1;
        this.saveStats();

        const modal = document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal" style="max-width: 400px;">
                <div class="modal-header">
                    <h2 class="modal-title">${word.french}</h2>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body text-center">
                    <p class="text-muted mb-md">${word.phonetic}</p>
                    <h3 class="mb-lg">${word.english}</h3>
                    <span class="tag">${category.name}</span>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Close</button>
                    <button class="btn btn-primary" onclick="app.speakWord('${word.french}')">🔊 Listen</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    speakWord(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'fr-FR';
            utterance.rate = 0.8;
            speechSynthesis.speak(utterance);
        }
    }

    // ==========================================
    // GRAMMAR VIEW
    // ==========================================
    renderGrammar() {
        const topics = getAllGrammarTopics();
        const levels = { beginner: [], intermediate: [], advanced: [] };
        topics.forEach(t => levels[t.level].push(t));

        return `
            <div class="view active" id="grammarView">
                <h1 class="page-title">Grammar</h1>
                <p class="subtitle">Comprehensive French grammar explained</p>
                
                <div class="tabs">
                    <button class="tab active" data-level="all">All Topics</button>
                    <button class="tab" data-level="beginner">Beginner (${levels.beginner.length})</button>
                    <button class="tab" data-level="intermediate">Intermediate (${levels.intermediate.length})</button>
                    <button class="tab" data-level="advanced">Advanced (${levels.advanced.length})</button>
                </div>

                <div class="card-list" id="grammarList">
                    ${topics.map(topic => `
                        <div class="grammar-card" data-level="${topic.level}" onclick="app.showGrammarTopic('${topic.id}')">
                            <div class="flex justify-between items-center">
                                <div>
                                    <span class="badge badge-${topic.level === 'beginner' ? 'success' : topic.level === 'intermediate' ? 'warning' : 'error'}">${topic.level}</span>
                                    <h3 class="grammar-title mt-sm">${topic.title}</h3>
                                </div>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: var(--text-muted);">
                                    <polyline points="9,18 15,12 9,6"/>
                                </svg>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    setupGrammarView() {
        const tabs = document.querySelectorAll('.tabs .tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const level = tab.dataset.level;
                const cards = document.querySelectorAll('.grammar-card');
                cards.forEach(card => {
                    if (level === 'all' || card.dataset.level === level) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    showGrammarTopic(topicId) {
        const topic = FRENCH_GRAMMAR[topicId];
        if (!topic) return;

        // Mark as studied
        this.stats.grammarStudied[topicId] = true;
        this.stats.xp += 5;
        this.saveStats();

        const modal = document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal" style="max-width: 700px;">
                <div class="modal-header">
                    <div>
                        <span class="badge badge-${topic.level === 'beginner' ? 'success' : topic.level === 'intermediate' ? 'warning' : 'error'}">${topic.level}</span>
                        <h2 class="modal-title mt-sm">${topic.title}</h2>
                    </div>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body" style="max-height: 70vh; overflow-y: auto;">
                    <p class="grammar-content mb-lg">${topic.content}</p>

                    ${topic.sections.map(section => `
                        <div class="mb-lg">
                            <h4 class="section-title">${section.subtitle}</h4>
                            <p class="text-muted mb-md">${section.explanation}</p>
                            
                            <table class="conjugation-table">
                                <thead>
                                    <tr>
                                        <th>Rule</th>
                                        <th>Usage</th>
                                        <th>Example</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${section.rules.map(rule => `
                                        <tr>
                                            <td><strong>${rule.rule}</strong></td>
                                            <td>${rule.usage}</td>
                                            <td class="text-muted">${rule.example}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    `).join('')}

                    <h4 class="section-title">Examples</h4>
                    ${topic.examples.map(ex => `
                        <div class="grammar-example">
                            <div class="french">${ex.french}</div>
                            <div class="english">${ex.english}</div>
                        </div>
                    `).join('')}

                    ${topic.tips ? `
                        <h4 class="section-title mt-lg">💡 Tips</h4>
                        <ul style="color: var(--text-secondary); padding-left: 1.5rem;">
                            ${topic.tips.map(tip => `<li style="margin-bottom: 0.5rem;">${tip}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    showConnectives() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal" style="max-width: 700px;">
                <div class="modal-header">
                    <div>
                        <h2 class="modal-title">🔗 Connective Words</h2>
                        <p class="text-muted">${getConnectivesCount()} linking words to improve your French</p>
                    </div>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body" style="max-height: 70vh; overflow-y: auto;">
                    <div class="tabs" style="flex-wrap: wrap;">
                        ${Object.keys(FRENCH_CONNECTIVES).map((key, i) => `
                            <button class="tab ${i === 0 ? 'active' : ''}" data-cat="${key}">${FRENCH_CONNECTIVES[key].icon} ${FRENCH_CONNECTIVES[key].name}</button>
                        `).join('')}
                    </div>
                    <div id="connectivesContent">
                        ${this.renderConnectivesCategory(Object.keys(FRENCH_CONNECTIVES)[0])}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        // Setup tab switching
        const tabs = modal.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                document.getElementById('connectivesContent').innerHTML = this.renderConnectivesCategory(tab.dataset.cat);
            });
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    renderConnectivesCategory(catKey) {
        const cat = FRENCH_CONNECTIVES[catKey];
        return `
            <div class="card-list mt-lg">
                ${cat.words.map(word => `
                    <div class="connective-card">
                        <div class="connective-word">${word.word}</div>
                        <div class="connective-translation">${word.translation}</div>
                        <div class="connective-usage">${word.usage}</div>
                        <div class="grammar-example mt-md">
                            <div class="french">${word.example}</div>
                            <div class="english">${word.exampleTranslation}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    showPhrases() {
        if (typeof FRENCH_PHRASES === 'undefined') {
            this.showToast('Phrases not loaded', 'error');
            return;
        }

        const modal = document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal" style="max-width: 700px;">
                <div class="modal-header">
                    <div>
                        <h2 class="modal-title">💬 Useful Phrases</h2>
                        <p class="text-muted">${getPhrasesCount()} essential phrases for real conversations</p>
                    </div>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body" style="max-height: 70vh; overflow-y: auto;">
                    <div class="tabs" style="flex-wrap: wrap;">
                        ${Object.keys(FRENCH_PHRASES).map((key, i) => `
                            <button class="tab ${i === 0 ? 'active' : ''}" data-cat="${key}">${FRENCH_PHRASES[key].icon} ${FRENCH_PHRASES[key].name}</button>
                        `).join('')}
                    </div>
                    <div id="phrasesContent">
                        ${this.renderPhrasesCategory(Object.keys(FRENCH_PHRASES)[0])}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        const tabs = modal.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                document.getElementById('phrasesContent').innerHTML = this.renderPhrasesCategory(tab.dataset.cat);
            });
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    renderPhrasesCategory(catKey) {
        const cat = FRENCH_PHRASES[catKey];
        return `
            <div class="card-list mt-lg">
                ${cat.phrases.map(phrase => `
                    <div class="phrase-card" onclick="app.speakWord('${phrase.french.replace(/'/g, "\\'")}')">
                        <div class="phrase-french">${phrase.french}</div>
                        <div class="phrase-english">${phrase.english}</div>
                        <div class="flex justify-between items-center mt-sm">
                            <span class="tag">${phrase.context}</span>
                            <span class="text-muted" style="font-size: 0.75rem;">🔊 Tap to hear</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    showPronunciation() {
        if (typeof PRONUNCIATION_GUIDE === 'undefined') {
            this.showToast('Pronunciation guide not loaded', 'error');
            return;
        }

        const modal = document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal" style="max-width: 700px;">
                <div class="modal-header">
                    <div>
                        <h2 class="modal-title">🗣️ Pronunciation Guide</h2>
                        <p class="text-muted">Master French sounds and rules</p>
                    </div>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body" style="max-height: 70vh; overflow-y: auto;">
                    <div class="tabs">
                        <button class="tab active" data-section="vowels">Vowels</button>
                        <button class="tab" data-section="consonants">Consonants</button>
                        <button class="tab" data-section="nasal">Nasal Sounds</button>
                        <button class="tab" data-section="rules">Key Rules</button>
                    </div>
                    <div id="pronunciationContent">
                        ${this.renderPronunciationSection('vowels')}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        const tabs = modal.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                document.getElementById('pronunciationContent').innerHTML = this.renderPronunciationSection(tab.dataset.section);
            });
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    renderPronunciationSection(section) {
        if (section === 'rules') {
            return `
                <div class="card-list mt-lg">
                    ${PRONUNCIATION_GUIDE.rules.map(rule => `
                        <div class="card">
                            <h4 style="color: var(--accent-primary); margin-bottom: 0.5rem;">${rule.rule}</h4>
                            <p class="text-muted">${rule.explanation}</p>
                            ${rule.exception ? `<p style="color: var(--accent-warning); font-size: 0.85rem; margin-top: 0.5rem;">⚠️ ${rule.exception}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            `;
        }

        const data = PRONUNCIATION_GUIDE[section];
        return `
            <table class="conjugation-table mt-lg">
                <thead>
                    <tr>
                        <th>Letter(s)</th>
                        <th>Sound</th>
                        <th>Example</th>
                        <th>Tip</th>
                    </tr>
                </thead>
                <tbody>
                    ${data.map(item => `
                        <tr>
                            <td><strong>${item.letter}</strong></td>
                            <td style="color: var(--accent-primary);">${item.sound}</td>
                            <td class="text-muted">${item.example}</td>
                            <td style="font-size: 0.8rem;">${item.tip}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    // ==========================================
    // PRACTICE VIEW
    // ==========================================
    renderPractice() {
        return `
            <div class="view active" id="practiceView">
                <h1 class="page-title">Practice</h1>
                <p class="subtitle">Multiple ways to test and improve your French</p>
                
                <div class="card-grid">
                    <div class="practice-mode-card" onclick="app.startPractice('verbQuiz')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #6366f1, #8b5cf6);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                                <path d="M2 17l10 5 10-5"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Verb Conjugation Quiz</div>
                        <div class="practice-mode-desc">Test your knowledge of verb forms</div>
                    </div>
                    
                    <div class="practice-mode-card" onclick="app.startPractice('vocabQuiz')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #10b981, #34d399);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Vocabulary Quiz</div>
                        <div class="practice-mode-desc">Match French words with meanings</div>
                    </div>

                    <div class="practice-mode-card" onclick="app.startPractice('flashcards')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #f59e0b, #fbbf24);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="2" y="3" width="20" height="14" rx="2"/>
                                <line x1="8" y1="21" x2="16" y2="21"/>
                                <line x1="12" y1="17" x2="12" y2="21"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Flashcards</div>
                        <div class="practice-mode-desc">Classic flip-card memorization</div>
                    </div>

                    <div class="practice-mode-card" onclick="app.startPractice('typing')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #ef4444, #f87171);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="2" y="4" width="20" height="16" rx="2"/>
                                <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01"/>
                                <path d="M8 12h8"/>
                                <path d="M6 16h12"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Typing Practice</div>
                        <div class="practice-mode-desc">Type conjugations and vocabulary</div>
                    </div>

                    <div class="practice-mode-card" onclick="app.startPractice('sentenceBuilder')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #3b82f6, #60a5fa);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="17" y1="10" x2="3" y2="10"/>
                                <line x1="21" y1="6" x2="3" y2="6"/>
                                <line x1="21" y1="14" x2="3" y2="14"/>
                                <line x1="17" y1="18" x2="3" y2="18"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Sentence Builder</div>
                        <div class="practice-mode-desc">Arrange words to form sentences</div>
                    </div>

                    <div class="practice-mode-card" onclick="app.startPractice('listening')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #8b5cf6, #a855f7);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                                <line x1="12" y1="19" x2="12" y2="23"/>
                                <line x1="8" y1="23" x2="16" y2="23"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Listening Practice</div>
                        <div class="practice-mode-desc">Hear and identify French words</div>
                    </div>

                    <div class="practice-mode-card" onclick="app.startPractice('mixedReview')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #ec4899, #f472b6);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M12 6v6l4 2"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Mixed Review</div>
                        <div class="practice-mode-desc">Random mix of all practice types</div>
                    </div>

                    <div class="practice-mode-card" onclick="app.startPractice('tenseChallenge')">
                        <div class="practice-mode-icon" style="background: linear-gradient(135deg, #14b8a6, #2dd4bf);">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                            </svg>
                        </div>
                        <div class="practice-mode-title">Tense Challenge</div>
                        <div class="practice-mode-desc">Identify and use correct tenses</div>
                    </div>
                </div>
            </div>
        `;
    }

    setupPracticeView() {}

    startPractice(type) {
        switch(type) {
            case 'verbQuiz':
                this.startVerbQuiz();
                break;
            case 'vocabQuiz':
                this.startVocabQuiz();
                break;
            case 'flashcards':
                this.startFlashcards();
                break;
            case 'typing':
                this.startTypingPractice();
                break;
            case 'sentenceBuilder':
                this.startSentenceBuilder();
                break;
            case 'listening':
                this.startListeningPractice();
                break;
            case 'mixedReview':
                this.startMixedReview();
                break;
            case 'tenseChallenge':
                this.startTenseChallenge();
                break;
        }
    }

    startQuickPractice(type) {
        switch(type) {
            case 'verbs':
                this.startVerbQuiz();
                break;
            case 'vocab':
                this.startVocabQuiz();
                break;
            case 'flashcards':
                this.startFlashcards();
                break;
            case 'sentences':
                this.startSentenceBuilder();
                break;
        }
    }

    // ==========================================
    // QUIZ IMPLEMENTATIONS
    // ==========================================
    
    startVerbQuiz() {
        const verbs = FRENCH_VERBS.slice().sort(() => Math.random() - 0.5).slice(0, 10);
        const tenses = ['present', 'imperfect', 'future', 'passé_composé'];
        const pronouns = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
        
        let currentQ = 0;
        let correct = 0;

        const showQuestion = () => {
            if (currentQ >= verbs.length) {
                this.showQuizResults('Verb Conjugation', correct, verbs.length);
                return;
            }

            const verb = verbs[currentQ];
            const tense = tenses[Math.floor(Math.random() * tenses.length)];
            const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
            const correctAnswer = verb.conjugations[tense]?.[pronoun];

            if (!correctAnswer || correctAnswer === '-') {
                currentQ++;
                showQuestion();
                return;
            }

            // Generate wrong options
            const wrongOptions = [];
            const otherPronouns = pronouns.filter(p => p !== pronoun);
            otherPronouns.forEach(p => {
                const conj = verb.conjugations[tense]?.[p];
                if (conj && conj !== correctAnswer && !wrongOptions.includes(conj)) {
                    wrongOptions.push(conj);
                }
            });
            
            // Fill with random conjugations if needed
            while (wrongOptions.length < 3) {
                const randomVerb = FRENCH_VERBS[Math.floor(Math.random() * FRENCH_VERBS.length)];
                const randomConj = randomVerb.conjugations[tense]?.[pronoun];
                if (randomConj && randomConj !== correctAnswer && !wrongOptions.includes(randomConj)) {
                    wrongOptions.push(randomConj);
                }
            }

            const options = [correctAnswer, ...wrongOptions.slice(0, 3)].sort(() => Math.random() - 0.5);

            const modal = document.querySelector('.modal-overlay') || document.createElement('div');
            modal.className = 'modal-overlay active';
            modal.innerHTML = `
                <div class="modal" style="max-width: 500px;">
                    <div class="modal-header">
                        <h2 class="modal-title">Verb Conjugation Quiz</h2>
                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="quiz-container">
                            <div class="quiz-progress">
                                <span class="quiz-progress-text">${currentQ + 1} / ${verbs.length}</span>
                                <div class="progress-container quiz-progress-bar">
                                    <div class="progress-bar" style="width: ${((currentQ) / verbs.length) * 100}%"></div>
                                </div>
                            </div>
                            
                            <div class="quiz-question">
                                <div class="quiz-prompt">Conjugate in ${TENSE_NAMES[tense]}:</div>
                                <div class="quiz-word">${verb.infinitive}</div>
                                <div class="quiz-hint">${PRONOUNS[pronoun]} ___</div>
                            </div>
                            
                            <div class="quiz-options">
                                ${options.map(opt => `
                                    <button class="quiz-option" data-answer="${opt}">${opt}</button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;

            if (!document.querySelector('.modal-overlay')) {
                document.body.appendChild(modal);
            }

            // Handle answers
            modal.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    const answer = btn.dataset.answer;
                    const isCorrect = answer === correctAnswer;
                    
                    modal.querySelectorAll('.quiz-option').forEach(b => {
                        if (b.dataset.answer === correctAnswer) {
                            b.classList.add('correct');
                        } else if (b === btn && !isCorrect) {
                            b.classList.add('incorrect');
                        }
                        b.disabled = true;
                    });

                    if (isCorrect) {
                        correct++;
                        this.stats.xp += 3;
                    }
                    this.stats.totalPracticed++;
                    this.saveStats();

                    setTimeout(() => {
                        currentQ++;
                        showQuestion();
                    }, 1000);
                });
            });
        };

        showQuestion();
    }

    startVocabQuiz() {
        const allVocab = getAllVocabulary().sort(() => Math.random() - 0.5).slice(0, 10);
        let currentQ = 0;
        let correct = 0;

        const showQuestion = () => {
            if (currentQ >= allVocab.length) {
                this.showQuizResults('Vocabulary', correct, allVocab.length);
                return;
            }

            const word = allVocab[currentQ];
            const direction = Math.random() > 0.5 ? 'frToEn' : 'enToFr';
            
            const wrongOptions = getAllVocabulary()
                .filter(w => w.french !== word.french)
                .sort(() => Math.random() - 0.5)
                .slice(0, 3);

            const correctAnswer = direction === 'frToEn' ? word.english : word.french;
            const options = [correctAnswer, ...wrongOptions.map(w => direction === 'frToEn' ? w.english : w.french)]
                .sort(() => Math.random() - 0.5);

            const modal = document.querySelector('.modal-overlay') || document.createElement('div');
            modal.className = 'modal-overlay active';
            modal.innerHTML = `
                <div class="modal" style="max-width: 500px;">
                    <div class="modal-header">
                        <h2 class="modal-title">Vocabulary Quiz</h2>
                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="quiz-container">
                            <div class="quiz-progress">
                                <span class="quiz-progress-text">${currentQ + 1} / ${allVocab.length}</span>
                                <div class="progress-container quiz-progress-bar">
                                    <div class="progress-bar" style="width: ${((currentQ) / allVocab.length) * 100}%"></div>
                                </div>
                            </div>
                            
                            <div class="quiz-question">
                                <div class="quiz-prompt">${direction === 'frToEn' ? 'What does this mean?' : 'How do you say this in French?'}</div>
                                <div class="quiz-word">${direction === 'frToEn' ? word.french : word.english}</div>
                            </div>
                            
                            <div class="quiz-options">
                                ${options.map(opt => `
                                    <button class="quiz-option" data-answer="${opt}">${opt}</button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;

            if (!document.querySelector('.modal-overlay')) {
                document.body.appendChild(modal);
            }

            modal.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    const answer = btn.dataset.answer;
                    const isCorrect = answer === correctAnswer;
                    
                    modal.querySelectorAll('.quiz-option').forEach(b => {
                        if (b.dataset.answer === correctAnswer) {
                            b.classList.add('correct');
                        } else if (b === btn && !isCorrect) {
                            b.classList.add('incorrect');
                        }
                        b.disabled = true;
                    });

                    if (isCorrect) {
                        correct++;
                        this.stats.xp += 2;
                    }
                    this.stats.totalPracticed++;
                    this.stats.vocabStudied[word.french] = true;
                    this.saveStats();

                    setTimeout(() => {
                        currentQ++;
                        showQuestion();
                    }, 1000);
                });
            });
        };

        showQuestion();
    }

    startFlashcards() {
        const allVocab = getAllVocabulary().sort(() => Math.random() - 0.5).slice(0, 20);
        let currentCard = 0;

        const showCard = () => {
            if (currentCard >= allVocab.length) {
                this.showToast('Flashcard session complete!', 'success');
                document.querySelector('.modal-overlay')?.remove();
                return;
            }

            const word = allVocab[currentCard];

            const modal = document.querySelector('.modal-overlay') || document.createElement('div');
            modal.className = 'modal-overlay active';
            modal.innerHTML = `
                <div class="modal" style="max-width: 450px;">
                    <div class="modal-header">
                        <h2 class="modal-title">Flashcards</h2>
                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="quiz-progress mb-lg">
                            <span class="quiz-progress-text">${currentCard + 1} / ${allVocab.length}</span>
                            <div class="progress-container quiz-progress-bar">
                                <div class="progress-bar" style="width: ${((currentCard) / allVocab.length) * 100}%"></div>
                            </div>
                        </div>
                        
                        <div class="flashcard-container">
                            <div class="flashcard" id="flashcard">
                                <div class="flashcard-face flashcard-front">
                                    <div class="flashcard-content">${word.french}</div>
                                    <div class="flashcard-hint">Tap to reveal</div>
                                </div>
                                <div class="flashcard-face flashcard-back">
                                    <div class="flashcard-content">${word.english}</div>
                                    <div class="flashcard-hint">${word.phonetic}</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="flashcard-actions">
                            <button class="btn btn-secondary" onclick="app.speakWord('${word.french}')">🔊</button>
                            <button class="btn btn-error" id="nextCard" style="background: rgba(239, 68, 68, 0.2); color: var(--accent-error);">Skip</button>
                            <button class="btn btn-success" id="knewIt">I knew it!</button>
                        </div>
                    </div>
                </div>
            `;

            if (!document.querySelector('.modal-overlay')) {
                document.body.appendChild(modal);
            }

            const flashcard = document.getElementById('flashcard');
            flashcard.addEventListener('click', () => {
                flashcard.classList.toggle('flipped');
            });

            document.getElementById('nextCard').addEventListener('click', () => {
                currentCard++;
                showCard();
            });

            document.getElementById('knewIt').addEventListener('click', () => {
                this.stats.vocabStudied[word.french] = true;
                this.stats.xp += 1;
                this.stats.totalPracticed++;
                this.saveStats();
                currentCard++;
                showCard();
            });
        };

        showCard();
    }

    startTypingPractice() {
        const verbs = FRENCH_VERBS.slice().sort(() => Math.random() - 0.5).slice(0, 10);
        const tenses = ['present', 'imperfect', 'future'];
        const pronouns = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
        
        let currentQ = 0;
        let correct = 0;

        const showQuestion = () => {
            if (currentQ >= verbs.length) {
                this.showQuizResults('Typing Practice', correct, verbs.length);
                return;
            }

            const verb = verbs[currentQ];
            const tense = tenses[Math.floor(Math.random() * tenses.length)];
            const pronoun = pronouns[Math.floor(Math.random() * pronouns.length)];
            const correctAnswer = verb.conjugations[tense]?.[pronoun];

            if (!correctAnswer || correctAnswer === '-') {
                currentQ++;
                showQuestion();
                return;
            }

            const modal = document.querySelector('.modal-overlay') || document.createElement('div');
            modal.className = 'modal-overlay active';
            modal.innerHTML = `
                <div class="modal" style="max-width: 500px;">
                    <div class="modal-header">
                        <h2 class="modal-title">Typing Practice</h2>
                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="quiz-container">
                            <div class="quiz-progress">
                                <span class="quiz-progress-text">${currentQ + 1} / ${verbs.length}</span>
                                <div class="progress-container quiz-progress-bar">
                                    <div class="progress-bar" style="width: ${((currentQ) / verbs.length) * 100}%"></div>
                                </div>
                            </div>
                            
                            <div class="quiz-question">
                                <div class="quiz-prompt">Type the ${TENSE_NAMES[tense]} form:</div>
                                <div class="quiz-word">${verb.infinitive} (${verb.translation})</div>
                                <div class="quiz-hint">${PRONOUNS[pronoun]} ___</div>
                            </div>
                            
                            <input type="text" class="typing-input" id="typingInput" placeholder="Type your answer..." autocomplete="off" autocapitalize="off">
                            
                            <div id="feedback" class="mt-lg text-center" style="min-height: 24px;"></div>
                            
                            <div class="mt-lg text-center">
                                <button class="btn btn-primary" id="checkAnswer">Check Answer</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;

            if (!document.querySelector('.modal-overlay')) {
                document.body.appendChild(modal);
            }

            const input = document.getElementById('typingInput');
            const feedback = document.getElementById('feedback');
            const checkBtn = document.getElementById('checkAnswer');

            input.focus();

            const checkAnswer = () => {
                const userAnswer = input.value.trim().toLowerCase();
                const isCorrect = userAnswer === correctAnswer.toLowerCase();

                if (isCorrect) {
                    input.classList.add('correct');
                    feedback.innerHTML = '<span style="color: var(--accent-success);">✓ Correct!</span>';
                    correct++;
                    this.stats.xp += 5;
                } else {
                    input.classList.add('incorrect');
                    feedback.innerHTML = `<span style="color: var(--accent-error);">✗ The answer was: ${correctAnswer}</span>`;
                }
                
                this.stats.totalPracticed++;
                this.saveStats();

                setTimeout(() => {
                    currentQ++;
                    showQuestion();
                }, 1500);
            };

            checkBtn.addEventListener('click', checkAnswer);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') checkAnswer();
            });
        };

        showQuestion();
    }

    startSentenceBuilder() {
        const sentences = [
            { french: ["Je", "suis", "français"], english: "I am French" },
            { french: ["Elle", "parle", "bien", "anglais"], english: "She speaks English well" },
            { french: ["Nous", "allons", "au", "cinéma"], english: "We are going to the cinema" },
            { french: ["Il", "fait", "beau", "aujourd'hui"], english: "The weather is nice today" },
            { french: ["Vous", "avez", "raison"], english: "You are right" },
            { french: ["Je", "voudrais", "un", "café"], english: "I would like a coffee" },
            { french: ["Ils", "habitent", "à", "Paris"], english: "They live in Paris" },
            { french: ["Elle", "est", "très", "gentille"], english: "She is very kind" },
            { french: ["Nous", "devons", "partir", "maintenant"], english: "We must leave now" },
            { french: ["Tu", "peux", "m'aider"], english: "Can you help me" }
        ].sort(() => Math.random() - 0.5);

        let currentS = 0;
        let correct = 0;

        const showSentence = () => {
            if (currentS >= sentences.length) {
                this.showQuizResults('Sentence Builder', correct, sentences.length);
                return;
            }

            const sentence = sentences[currentS];
            const shuffledWords = [...sentence.french].sort(() => Math.random() - 0.5);
            let selectedWords = [];

            const render = () => {
                const modal = document.querySelector('.modal-overlay') || document.createElement('div');
                modal.className = 'modal-overlay active';
                modal.innerHTML = `
                    <div class="modal" style="max-width: 550px;">
                        <div class="modal-header">
                            <h2 class="modal-title">Sentence Builder</h2>
                            <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                        </div>
                        <div class="modal-body">
                            <div class="quiz-progress">
                                <span class="quiz-progress-text">${currentS + 1} / ${sentences.length}</span>
                                <div class="progress-container quiz-progress-bar">
                                    <div class="progress-bar" style="width: ${((currentS) / sentences.length) * 100}%"></div>
                                </div>
                            </div>
                            
                            <div class="sentence-builder">
                                <div class="sentence-target">"${sentence.english}"</div>
                                
                                <div class="sentence-slots" id="sentenceSlots">
                                    ${selectedWords.length === 0 ? '<span class="text-muted">Tap words to build the sentence</span>' : ''}
                                    ${selectedWords.map((word, i) => `
                                        <span class="sentence-slot" data-index="${i}">${word}</span>
                                    `).join('')}
                                </div>
                                
                                <div class="word-bank" id="wordBank">
                                    ${shuffledWords.map(word => `
                                        <button class="word-option ${selectedWords.includes(word) ? 'used' : ''}" data-word="${word}">${word}</button>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <div id="sentenceFeedback" class="mt-lg text-center" style="min-height: 24px;"></div>
                            
                            <div class="mt-lg flex gap-md justify-center">
                                <button class="btn btn-secondary" id="resetSentence">Reset</button>
                                <button class="btn btn-primary" id="checkSentence">Check</button>
                            </div>
                        </div>
                    </div>
                `;

                if (!document.querySelector('.modal-overlay')) {
                    document.body.appendChild(modal);
                }

                // Word bank clicks
                modal.querySelectorAll('.word-option:not(.used)').forEach(btn => {
                    btn.addEventListener('click', () => {
                        selectedWords.push(btn.dataset.word);
                        render();
                    });
                });

                // Slot clicks (remove word)
                modal.querySelectorAll('.sentence-slot').forEach(slot => {
                    slot.addEventListener('click', () => {
                        selectedWords.splice(parseInt(slot.dataset.index), 1);
                        render();
                    });
                });

                document.getElementById('resetSentence').addEventListener('click', () => {
                    selectedWords = [];
                    render();
                });

                document.getElementById('checkSentence').addEventListener('click', () => {
                    const isCorrect = selectedWords.join(' ') === sentence.french.join(' ');
                    const feedback = document.getElementById('sentenceFeedback');
                    
                    if (isCorrect) {
                        feedback.innerHTML = '<span style="color: var(--accent-success);">✓ Parfait!</span>';
                        correct++;
                        this.stats.xp += 5;
                    } else {
                        feedback.innerHTML = `<span style="color: var(--accent-error);">Correct: ${sentence.french.join(' ')}</span>`;
                    }
                    
                    this.stats.totalPracticed++;
                    this.saveStats();

                    setTimeout(() => {
                        currentS++;
                        showSentence();
                    }, 1500);
                });
            };

            render();
        };

        showSentence();
    }

    startListeningPractice() {
        const vocab = getAllVocabulary().sort(() => Math.random() - 0.5).slice(0, 10);
        let currentQ = 0;
        let correct = 0;

        const showQuestion = () => {
            if (currentQ >= vocab.length) {
                this.showQuizResults('Listening', correct, vocab.length);
                return;
            }

            const word = vocab[currentQ];
            const wrongOptions = getAllVocabulary()
                .filter(w => w.french !== word.french)
                .sort(() => Math.random() - 0.5)
                .slice(0, 3);

            const options = [word, ...wrongOptions].sort(() => Math.random() - 0.5);

            const modal = document.querySelector('.modal-overlay') || document.createElement('div');
            modal.className = 'modal-overlay active';
            modal.innerHTML = `
                <div class="modal" style="max-width: 500px;">
                    <div class="modal-header">
                        <h2 class="modal-title">Listening Practice</h2>
                        <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="quiz-container">
                            <div class="quiz-progress">
                                <span class="quiz-progress-text">${currentQ + 1} / ${vocab.length}</span>
                                <div class="progress-container quiz-progress-bar">
                                    <div class="progress-bar" style="width: ${((currentQ) / vocab.length) * 100}%"></div>
                                </div>
                            </div>
                            
                            <div class="quiz-question">
                                <div class="quiz-prompt">Listen and select the word you hear:</div>
                                <button class="btn btn-primary btn-lg mt-lg mb-lg" id="playSound" style="font-size: 2rem; padding: 1rem 2rem;">
                                    🔊 Play
                                </button>
                            </div>
                            
                            <div class="quiz-options">
                                ${options.map(opt => `
                                    <button class="quiz-option" data-answer="${opt.french}">${opt.french}</button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            `;

            if (!document.querySelector('.modal-overlay')) {
                document.body.appendChild(modal);
            }

            // Auto-play sound
            setTimeout(() => this.speakWord(word.french), 500);

            document.getElementById('playSound').addEventListener('click', () => {
                this.speakWord(word.french);
            });

            modal.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    const answer = btn.dataset.answer;
                    const isCorrect = answer === word.french;
                    
                    modal.querySelectorAll('.quiz-option').forEach(b => {
                        if (b.dataset.answer === word.french) {
                            b.classList.add('correct');
                        } else if (b === btn && !isCorrect) {
                            b.classList.add('incorrect');
                        }
                        b.disabled = true;
                    });

                    if (isCorrect) {
                        correct++;
                        this.stats.xp += 3;
                    }
                    this.stats.totalPracticed++;
                    this.saveStats();

                    setTimeout(() => {
                        currentQ++;
                        showQuestion();
                    }, 1000);
                });
            });
        };

        showQuestion();
    }

    startMixedReview() {
        const modes = ['verbQuiz', 'vocabQuiz', 'flashcards', 'typing'];
        const randomMode = modes[Math.floor(Math.random() * modes.length)];
        this.startPractice(randomMode);
    }

    startTenseChallenge() {
        this.startVerbQuiz(); // Reuse verb quiz for now
    }

    showQuizResults(quizName, correct, total) {
        const percentage = Math.round((correct / total) * 100);
        const xpEarned = correct * 3;

        this.stats.quizResults.push({
            quiz: quizName,
            correct,
            total,
            percentage,
            date: new Date().toISOString()
        });
        this.saveStats();

        const modal = document.querySelector('.modal-overlay') || document.createElement('div');
        modal.className = 'modal-overlay active';
        modal.innerHTML = `
            <div class="modal" style="max-width: 400px;">
                <div class="modal-body text-center" style="padding: 2rem;">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">
                        ${percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
                    </div>
                    <h2 class="modal-title mb-md">${quizName} Complete!</h2>
                    <div class="stat-value" style="font-size: 3rem;">${percentage}%</div>
                    <p class="text-muted">${correct} out of ${total} correct</p>
                    
                    <div class="mt-lg" style="background: rgba(99, 102, 241, 0.1); padding: 1rem; border-radius: 12px;">
                        <div style="color: var(--accent-primary); font-weight: 600;">+${xpEarned} XP earned!</div>
                    </div>
                    
                    <div class="mt-xl flex gap-md justify-center">
                        <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">Done</button>
                        <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove(); app.renderView('practice');">Practice More</button>
                    </div>
                </div>
            </div>
        `;

        if (!document.querySelector('.modal-overlay')) {
            document.body.appendChild(modal);
        }
    }

    // ==========================================
    // STATS VIEW
    // ==========================================
    renderStats() {
        const verbsStudied = Object.keys(this.stats.verbsStudied).length;
        const vocabStudied = Object.keys(this.stats.vocabStudied).length;
        const grammarStudied = Object.keys(this.stats.grammarStudied).length;
        
        const totalVerbs = FRENCH_VERBS.length;
        const totalVocab = getVocabularyCount();
        const totalGrammar = Object.keys(FRENCH_GRAMMAR).length;

        // Calculate weekly activity
        const weeklyActivity = [0, 0, 0, 0, 0, 0, 0];
        const recentResults = this.stats.quizResults.slice(-50);
        recentResults.forEach(result => {
            const date = new Date(result.date);
            const dayOfWeek = date.getDay();
            weeklyActivity[dayOfWeek] += result.correct;
        });
        const maxActivity = Math.max(...weeklyActivity, 1);

        // Calculate average score
        const avgScore = this.stats.quizResults.length > 0
            ? Math.round(this.stats.quizResults.reduce((sum, r) => sum + r.percentage, 0) / this.stats.quizResults.length)
            : 0;

        return `
            <div class="view active" id="statsView">
                <h1 class="page-title">Your Progress</h1>
                <p class="subtitle">Track your French learning journey</p>
                
                <!-- Streak Card -->
                <div class="streak-card">
                    <div class="streak-icon">🔥</div>
                    <div class="streak-count">${this.stats.streak}</div>
                    <div class="streak-label">Day Streak</div>
                </div>

                <!-- Main Stats -->
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-value">${this.stats.xp}</div>
                        <div class="stat-label">Total XP</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${this.calculateLevel()}</div>
                        <div class="stat-label">Level</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${this.stats.totalPracticed}</div>
                        <div class="stat-label">Items Practiced</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${avgScore}%</div>
                        <div class="stat-label">Avg. Score</div>
                    </div>
                </div>

                <!-- Weekly Activity Chart -->
                <div class="chart-container">
                    <div class="chart-title">Weekly Activity</div>
                    <div class="bar-chart">
                        ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => `
                            <div class="bar" style="height: ${(weeklyActivity[i] / maxActivity) * 100}%;">
                                <span class="bar-label">${day}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Coverage Progress -->
                <h2 class="section-title mt-xl">Content Coverage</h2>
                
                <div class="card mb-md">
                    <div class="flex justify-between items-center mb-sm">
                        <span>Verbs</span>
                        <span class="text-muted">${verbsStudied} / ${totalVerbs}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" style="width: ${(verbsStudied/totalVerbs)*100}%"></div>
                    </div>
                </div>

                <div class="card mb-md">
                    <div class="flex justify-between items-center mb-sm">
                        <span>Vocabulary</span>
                        <span class="text-muted">${vocabStudied} / ${totalVocab}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" style="width: ${(vocabStudied/totalVocab)*100}%"></div>
                    </div>
                </div>

                <div class="card mb-md">
                    <div class="flex justify-between items-center mb-sm">
                        <span>Grammar Topics</span>
                        <span class="text-muted">${grammarStudied} / ${totalGrammar}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" style="width: ${(grammarStudied/totalGrammar)*100}%"></div>
                    </div>
                </div>

                <!-- Mastery Levels -->
                <h2 class="section-title mt-xl">Mastery Breakdown</h2>
                <div class="mastery-section">
                    <div class="mastery-item">
                        <div class="mastery-level mastered">C2</div>
                        <div class="mastery-info">
                            <div class="mastery-name">Mastered</div>
                            <div class="mastery-count">Items you know perfectly</div>
                        </div>
                        <span class="badge badge-primary">${Math.floor(this.stats.xp / 100)}</span>
                    </div>
                    <div class="mastery-item">
                        <div class="mastery-level proficient">B2</div>
                        <div class="mastery-info">
                            <div class="mastery-name">Proficient</div>
                            <div class="mastery-count">Strong understanding</div>
                        </div>
                        <span class="badge badge-primary">${Math.floor(this.stats.xp / 50)}</span>
                    </div>
                    <div class="mastery-item">
                        <div class="mastery-level familiar">B1</div>
                        <div class="mastery-info">
                            <div class="mastery-name">Familiar</div>
                            <div class="mastery-count">Good progress</div>
                        </div>
                        <span class="badge badge-primary">${verbsStudied + vocabStudied}</span>
                    </div>
                    <div class="mastery-item">
                        <div class="mastery-level learning">A2</div>
                        <div class="mastery-info">
                            <div class="mastery-name">Learning</div>
                            <div class="mastery-count">Currently studying</div>
                        </div>
                        <span class="badge badge-primary">${this.stats.totalPracticed}</span>
                    </div>
                </div>

                <!-- Recent Quiz Results -->
                <h2 class="section-title mt-xl">Recent Results</h2>
                <div class="card-list">
                    ${this.stats.quizResults.length === 0 ? 
                        '<p class="text-muted text-center">No quiz results yet. Start practicing!</p>' :
                        this.stats.quizResults.slice(-5).reverse().map(result => `
                            <div class="card flex justify-between items-center">
                                <div>
                                    <div style="font-weight: 600;">${result.quiz}</div>
                                    <div class="text-muted" style="font-size: 0.8rem;">${new Date(result.date).toLocaleDateString()}</div>
                                </div>
                                <div class="text-center">
                                    <div style="font-size: 1.25rem; font-weight: 700; color: ${result.percentage >= 80 ? 'var(--accent-success)' : result.percentage >= 60 ? 'var(--accent-warning)' : 'var(--accent-error)'};">
                                        ${result.percentage}%
                                    </div>
                                    <div class="text-muted" style="font-size: 0.75rem;">${result.correct}/${result.total}</div>
                                </div>
                            </div>
                        `).join('')
                    }
                </div>

                <!-- Achievements -->
                <h2 class="section-title mt-xl">Achievements</h2>
                <div class="achievements-grid">
                    <div class="achievement ${this.stats.totalPracticed >= 10 ? 'unlocked' : 'locked'}">
                        <div class="achievement-icon">🌟</div>
                        <div class="achievement-name">First Steps</div>
                    </div>
                    <div class="achievement ${this.stats.totalPracticed >= 50 ? 'unlocked' : 'locked'}">
                        <div class="achievement-icon">📚</div>
                        <div class="achievement-name">Bookworm</div>
                    </div>
                    <div class="achievement ${verbsStudied >= 20 ? 'unlocked' : 'locked'}">
                        <div class="achievement-icon">🔄</div>
                        <div class="achievement-name">Verb Master</div>
                    </div>
                    <div class="achievement ${this.stats.streak >= 7 ? 'unlocked' : 'locked'}">
                        <div class="achievement-icon">🔥</div>
                        <div class="achievement-name">Week Warrior</div>
                    </div>
                    <div class="achievement ${this.stats.xp >= 500 ? 'unlocked' : 'locked'}">
                        <div class="achievement-icon">💎</div>
                        <div class="achievement-name">XP Champion</div>
                    </div>
                    <div class="achievement ${avgScore >= 90 ? 'unlocked' : 'locked'}">
                        <div class="achievement-icon">🏆</div>
                        <div class="achievement-name">Perfectionist</div>
                    </div>
                </div>

                <!-- Reset Button -->
                <div class="mt-xl text-center">
                    <button class="btn btn-ghost" onclick="if(confirm('Reset all progress?')) { localStorage.removeItem('frenchMasteryStats'); location.reload(); }">
                        Reset Progress
                    </button>
                </div>
            </div>
        `;
    }

    // ==========================================
    // UTILITY METHODS
    // ==========================================
    
    showToast(message, type = 'info') {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span>${type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ'}</span>
            <span>${message}</span>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    practiceVerb(infinitive) {
        document.querySelector('.modal-overlay')?.remove();
        this.startVerbQuiz();
    }

    practiceCategory(categoryKey) {
        document.querySelector('.modal-overlay')?.remove();
        this.startVocabQuiz();
    }
}

// Initialize app
const app = new FrenchMasteryApp();
