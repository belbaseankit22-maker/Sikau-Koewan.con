// Main Application Class
class KoreanLearningApp {
    constructor() {
        this.currentUser = null;
        this.progress = this.loadProgress();
        this.currentActivity = null;
        this.speechSynth = window.speechSynthesis;
        this.init();
    }

    init() {
        // Check if user is already logged in
        const authSystem = new AuthSystem();
        if (authSystem.isAuthenticated()) {
            this.initializeUser(authSystem.getCurrentUser());
            document.getElementById('login-screen').classList.remove('active');
            document.getElementById('main-screen').classList.add('active');
        }
        
        this.setupEventListeners();
        this.renderTopics();
        this.updateProgressDisplay();
    }

    initializeUser(user) {
        this.currentUser = user;
        this.progress = this.loadProgress();
        this.updateUserInterface();
        this.updateProgressDisplay();
        this.renderRecentTopics();
        this.renderAchievements();
        this.drawProgressChart();
    }

    loadProgress() {
        const saved = localStorage.getItem('koreanapp_progress');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return {
            totalXP: 0,
            dailyXP: 0,
            streak: 0,
            lastStudyDate: null,
            wordsLearned: new Set(),
            lessonsCompleted: 0,
            achievements: [],
            dailyGoal: 50,
            topicProgress: {},
            gameScores: {
                speedTap: 0
            },
            dailyHistory: [] // Last 14 days
        };
    }

    saveProgress() {
        // Convert Set to Array for JSON serialization
        const progressToSave = {
            ...this.progress,
            wordsLearned: Array.from(this.progress.wordsLearned)
        };
        localStorage.setItem('koreanapp_progress', JSON.stringify(progressToSave));
    }

    updateUserInterface() {
        if (!this.currentUser) return;
        
        document.getElementById('welcome-name').textContent = this.currentUser.name;
        document.getElementById('user-avatar').textContent = this.currentUser.avatar;
        
        // Update header stats
        document.getElementById('streak-count').textContent = this.progress.streak;
        document.getElementById('xp-count').textContent = this.progress.totalXP;
    }

    updateProgressDisplay() {
        // Update daily progress
        const progressPercentage = Math.min((this.progress.dailyXP / this.progress.dailyGoal) * 100, 100);
        document.getElementById('daily-progress-bar').style.width = progressPercentage + '%';
        document.getElementById('daily-progress-text').textContent = `${this.progress.dailyXP}/${this.progress.dailyGoal} XP`;
        
        // Update stats cards
        document.getElementById('total-xp').textContent = this.progress.totalXP;
        document.getElementById('words-learned').textContent = this.progress.wordsLearned.size || 0;
        document.getElementById('current-streak').textContent = this.progress.streak;
        document.getElementById('lessons-completed').textContent = this.progress.lessonsCompleted;
        
        // Update high scores
        const speedTapScore = document.getElementById('speed-tap-high-score');
        if (speedTapScore) {
            speedTapScore.textContent = this.progress.gameScores.speedTap;
        }
    }

    addXP(amount, source = 'general') {
        this.progress.totalXP += amount;
        this.progress.dailyXP += amount;
        
        // Update streak
        const today = new Date().toDateString();
        if (this.progress.lastStudyDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (this.progress.lastStudyDate === yesterday.toDateString()) {
                this.progress.streak++;
            } else if (this.progress.lastStudyDate !== today) {
                this.progress.streak = 1;
            }
            
            this.progress.lastStudyDate = today;
        }
        
        this.checkAchievements();
        this.updateProgressDisplay();
        this.saveProgress();
        
        // Show XP animation
        this.showXPGain(amount);
    }

    showXPGain(amount) {
        const xpElement = document.createElement('div');
        xpElement.textContent = `+${amount} XP`;
        xpElement.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: bold;
            z-index: 1001;
            animation: xpFloat 2s ease-out forwards;
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes xpFloat {
                0% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(-50px); }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(xpElement);
        setTimeout(() => xpElement.remove(), 2000);
    }

    checkAchievements() {
        const achievements = window.koreanData.achievements;
        
        achievements.forEach(achievement => {
            if (this.progress.achievements.includes(achievement.id)) return;
            
            let unlocked = false;
            
            switch (achievement.id) {
                case 'first_lesson':
                    unlocked = this.progress.lessonsCompleted >= 1;
                    break;
                case 'streak_3':
                    unlocked = this.progress.streak >= 3;
                    break;
                case 'streak_7':
                    unlocked = this.progress.streak >= 7;
                    break;
                case 'words_50':
                    unlocked = this.progress.wordsLearned.size >= 50;
                    break;
                case 'words_100':
                    unlocked = this.progress.wordsLearned.size >= 100;
                    break;
                case 'speed_champion':
                    unlocked = this.progress.gameScores.speedTap >= 500;
                    break;
            }
            
            if (unlocked) {
                this.unlockAchievement(achievement);
            }
        });
    }

    unlockAchievement(achievement) {
        this.progress.achievements.push(achievement.id);
        this.addXP(achievement.xp, 'achievement');
        
        // Show achievement notification
        const notification = document.createElement('div');
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="font-size: 2rem;">${achievement.icon}</div>
                <div>
                    <h4>Achievement Unlocked!</h4>
                    <p>${achievement.name}</p>
                    <small>+${achievement.xp} XP</small>
                </div>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 1rem;
            border-radius: 12px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.2);
            z-index: 1002;
            max-width: 300px;
            animation: slideIn 0.5s ease-out;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 4000);
        
        this.renderAchievements();
    }

    setupEventListeners() {
        // Modal close listeners
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeAllModals();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }

    renderTopics() {
        const topicsGrid = document.getElementById('topics-grid');
        if (!topicsGrid) return;
        
        topicsGrid.innerHTML = '';
        
        window.koreanData.topics.forEach(topic => {
            const progress = this.getTopicProgress(topic.id);
            const progressPercentage = (progress.completed / topic.words.length) * 100;
            
            const topicCard = document.createElement('div');
            topicCard.className = 'topic-card';
            topicCard.onclick = () => this.showTopicDetail(topic);
            
            topicCard.innerHTML = `
                <div class="topic-header">
                    <div class="topic-icon">${topic.icon}</div>
                    <div>
                        <div class="topic-title">${topic.title}</div>
                        <div class="topic-description">${topic.description}</div>
                    </div>
                </div>
                <div class="topic-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                    </div>
                    <div class="progress-text">${progress.completed}/${topic.words.length}</div>
                </div>
            `;
            
            topicsGrid.appendChild(topicCard);
        });
    }

    renderRecentTopics() {
        const recentTopicsList = document.getElementById('recent-topics-list');
        if (!recentTopicsList) return;
        
        recentTopicsList.innerHTML = '';
        
        // Show first 3 topics as "recent"
        window.koreanData.topics.slice(0, 3).forEach(topic => {
            const progress = this.getTopicProgress(topic.id);
            const progressPercentage = (progress.completed / topic.words.length) * 100;
            
            const topicCard = document.createElement('div');
            topicCard.className = 'topic-card';
            topicCard.onclick = () => this.showTopicDetail(topic);
            
            topicCard.innerHTML = `
                <div class="topic-header">
                    <div class="topic-icon">${topic.icon}</div>
                    <div class="topic-title">${topic.title}</div>
                </div>
                <div class="topic-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercentage}%"></div>
                    </div>
                </div>
            `;
            
            recentTopicsList.appendChild(topicCard);
        });
    }

    renderAchievements() {
        const achievementList = document.getElementById('achievement-list');
        if (!achievementList) return;
        
        achievementList.innerHTML = '';
        
        window.koreanData.achievements.forEach(achievement => {
            const isUnlocked = this.progress.achievements.includes(achievement.id);
            
            const achievementElement = document.createElement('div');
            achievementElement.className = `achievement ${isUnlocked ? 'unlocked' : ''}`;
            achievementElement.title = achievement.description;
            
            achievementElement.innerHTML = `
                <span>${achievement.icon}</span>
                <span>${achievement.name}</span>
            `;
            
            achievementList.appendChild(achievementElement);
        });
    }

    getTopicProgress(topicId) {
        if (!this.progress.topicProgress[topicId]) {
            this.progress.topicProgress[topicId] = { completed: 0 };
        }
        return this.progress.topicProgress[topicId];
    }

    markWordLearned(word) {
        if (typeof word === 'string') {
            this.progress.wordsLearned.add(word);
        } else {
            this.progress.wordsLearned.add(word.korean);
        }
        this.saveProgress();
    }

    speakKorean(text, event = null) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        if (this.speechSynth.speaking) {
            this.speechSynth.cancel();
        }
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ko-KR';
        utterance.rate = 0.8;
        this.speechSynth.speak(utterance);
    }

    showTopicDetail(topic) {
        document.getElementById('topic-detail-title').textContent = topic.title;
        
        const wordsContainer = document.getElementById('topic-words');
        wordsContainer.innerHTML = '';
        
        topic.words.forEach(word => {
            const isLearned = this.progress.wordsLearned.has(word.korean);
            
            const wordItem = document.createElement('div');
            wordItem.className = 'word-item';
            
            wordItem.innerHTML = `
                <div class="word-info">
                    <div class="word-korean">${word.korean}</div>
                    <div class="word-romanization">${word.romanization}</div>
                    <div class="word-translations">
                        <div class="word-nepali">${word.nepali}</div>
                        <div class="word-english">${word.english}</div>
                    </div>
                </div>
                <button class="speak-btn" onclick="app.speakKorean('${word.korean}', event)">🔊</button>
            `;
            
            if (isLearned) {
                wordItem.style.backgroundColor = '#f0f9ff';
                wordItem.style.borderLeft = '4px solid #667eea';
            }
            
            wordsContainer.appendChild(wordItem);
        });
        
        this.showModal('topic-detail-modal');
    }

    drawProgressChart() {
        const canvas = document.getElementById('progressChart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Generate sample data for last 14 days
        const data = [];
        for (let i = 13; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const xp = Math.random() * 100; // Sample data
            data.push({ date, xp });
        }
        
        // Draw chart
        const maxXP = Math.max(...data.map(d => d.xp)) || 100;
        const padding = 40;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;
        
        // Draw axes
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1;
        
        // Y-axis
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.stroke();
        
        // X-axis
        ctx.beginPath();
        ctx.moveTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        ctx.stroke();
        
        // Draw data line
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 3;
        ctx.beginPath();
        
        data.forEach((point, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            const y = height - padding - (point.xp / maxXP) * chartHeight;
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        
        ctx.stroke();
        
        // Draw points
        ctx.fillStyle = '#667eea';
        data.forEach((point, index) => {
            const x = padding + (index / (data.length - 1)) * chartWidth;
            const y = height - padding - (point.xp / maxXP) * chartHeight;
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    showModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    // Navigation
    showScreen(screenId) {
        // Update nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-screen="${screenId}"]`).classList.add('active');
        
        // Update content screens
        document.querySelectorAll('.content-screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // Activities
    startFlashcards(topicId = null) {
        const topic = topicId ? 
            window.koreanData.topics.find(t => t.id === topicId) : 
            window.koreanData.topics[0]; // Default to first topic
        
        this.currentActivity = {
            type: 'flashcards',
            topic: topic,
            currentIndex: 0,
            words: [...topic.words]
        };
        
        this.showModal('flashcard-modal');
        this.updateFlashcard();
    }

    updateFlashcard() {
        if (!this.currentActivity || this.currentActivity.type !== 'flashcards') return;
        
        const { words, currentIndex } = this.currentActivity;
        const word = words[currentIndex];
        
        document.getElementById('flashcard-korean').textContent = word.korean;
        document.getElementById('flashcard-romanization').textContent = word.romanization;
        document.getElementById('flashcard-nepali').textContent = word.nepali;
        document.getElementById('flashcard-english').textContent = word.english;
        document.getElementById('flashcard-counter').textContent = `${currentIndex + 1}/${words.length}`;
        
        // Reset card flip
        document.getElementById('flashcard').classList.remove('flipped');
        
        // Update speak button
        const speakBtn = document.querySelector('#flashcard-modal .speak-btn');
        speakBtn.onclick = (e) => this.speakKorean(word.korean, e);
    }

    flipCard() {
        document.getElementById('flashcard').classList.toggle('flipped');
    }

    nextCard() {
        if (!this.currentActivity) return;
        
        const word = this.currentActivity.words[this.currentActivity.currentIndex];
        this.markWordLearned(word);
        
        if (this.currentActivity.currentIndex < this.currentActivity.words.length - 1) {
            this.currentActivity.currentIndex++;
            this.updateFlashcard();
        } else {
            this.addXP(20, 'flashcards');
            this.progress.lessonsCompleted++;
            this.closeModal('flashcard-modal');
            this.showCompletionMessage('Great job completing the flashcards!');
        }
    }

    previousCard() {
        if (!this.currentActivity) return;
        
        if (this.currentActivity.currentIndex > 0) {
            this.currentActivity.currentIndex--;
            this.updateFlashcard();
        }
    }

    startQuiz(topicId = null) {
        const topic = topicId ? 
            window.koreanData.topics.find(t => t.id === topicId) : 
            window.koreanData.topics[Math.floor(Math.random() * window.koreanData.topics.length)];
        
        this.currentActivity = {
            type: 'quiz',
            topic: topic,
            currentIndex: 0,
            questions: this.generateQuizQuestions(topic),
            correctAnswers: 0
        };
        
        this.showModal('quiz-modal');
        this.updateQuiz();
    }

    generateQuizQuestions(topic) {
        const questions = [];
        const shuffledWords = [...topic.words].sort(() => Math.random() - 0.5).slice(0, 10);
        
        shuffledWords.forEach(word => {
            const question = {
                korean: word.korean,
                correct: word.nepali,
                options: this.generateQuizOptions(word.nepali, topic.words)
            };
            questions.push(question);
        });
        
        return questions;
    }

    generateQuizOptions(correct, allWords) {
        const options = [correct];
        const otherOptions = allWords
            .map(w => w.nepali)
            .filter(n => n !== correct)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
        
        options.push(...otherOptions);
        return options.sort(() => Math.random() - 0.5);
    }

    updateQuiz() {
        if (!this.currentActivity || this.currentActivity.type !== 'quiz') return;
        
        const { questions, currentIndex } = this.currentActivity;
        const question = questions[currentIndex];
        
        // Update progress
        const progressPercentage = (currentIndex / questions.length) * 100;
        document.getElementById('quiz-progress').style.width = progressPercentage + '%';
        document.getElementById('quiz-counter').textContent = `${currentIndex + 1}/${questions.length}`;
        
        // Update question
        document.getElementById('quiz-question').textContent = question.korean;
        
        // Update speak button
        document.getElementById('quiz-speak-btn').onclick = () => this.speakKorean(question.korean);
        
        // Update options
        const optionsContainer = document.getElementById('quiz-options');
        optionsContainer.innerHTML = '';
        
        question.options.forEach(option => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'quiz-option';
            optionBtn.textContent = option;
            optionBtn.onclick = () => this.selectQuizOption(option, question.correct);
            optionsContainer.appendChild(optionBtn);
        });
        
        // Clear result
        document.getElementById('quiz-result').textContent = '';
    }

    selectQuizOption(selected, correct) {
        const options = document.querySelectorAll('.quiz-option');
        options.forEach(option => {
            option.disabled = true;
            if (option.textContent === correct) {
                option.classList.add('correct');
            } else if (option.textContent === selected && selected !== correct) {
                option.classList.add('incorrect');
            }
        });
        
        const isCorrect = selected === correct;
        if (isCorrect) {
            this.currentActivity.correctAnswers++;
            document.getElementById('quiz-result').textContent = '정답! (Correct!)';
            document.getElementById('quiz-result').className = 'quiz-result correct';
            this.addXP(5, 'quiz');
        } else {
            document.getElementById('quiz-result').textContent = '틀렸어요! (Incorrect!)';
            document.getElementById('quiz-result').className = 'quiz-result incorrect';
        }
        
        // Auto-advance after 2 seconds
        setTimeout(() => this.nextQuizQuestion(), 2000);
    }

    nextQuizQuestion() {
        if (!this.currentActivity) return;
        
        if (this.currentActivity.currentIndex < this.currentActivity.questions.length - 1) {
            this.currentActivity.currentIndex++;
            this.updateQuiz();
        } else {
            this.completeQuiz();
        }
    }

    completeQuiz() {
        const { correctAnswers, questions } = this.currentActivity;
        const percentage = Math.round((correctAnswers / questions.length) * 100);
        
        if (percentage === 100) {
            this.unlockAchievement(window.koreanData.achievements.find(a => a.id === 'perfect_quiz'));
        }
        
        this.addXP(correctAnswers * 5, 'quiz');
        this.progress.lessonsCompleted++;
        this.closeModal('quiz-modal');
        
        this.showCompletionMessage(`Quiz completed! Score: ${percentage}%`);
    }

    // Speed Tap Game
    startSpeedTap() {
        this.currentActivity = {
            type: 'speedtap',
            score: 0,
            timeLeft: 30,
            combo: 0,
            maxCombo: 0,
            gameActive: false
        };
        
        this.showModal('speed-tap-modal');
        this.showGameStartScreen();
    }

    showGameStartScreen() {
        document.getElementById('game-start-screen').style.display = 'block';
        document.querySelector('.speed-tap-container .game-stats').style.display = 'none';
        document.querySelector('.speed-tap-container .game-question').style.display = 'none';
        document.querySelector('.speed-tap-container .game-options').style.display = 'none';
    }

    startGame() {
        document.getElementById('game-start-screen').style.display = 'none';
        document.querySelector('.speed-tap-container .game-stats').style.display = 'flex';
        document.querySelector('.speed-tap-container .game-question').style.display = 'block';
        document.querySelector('.speed-tap-container .game-options').style.display = 'grid';
        
        this.currentActivity.gameActive = true;
        this.updateGameStats();
        this.generateGameQuestion();
        this.startGameTimer();
    }

    startGameTimer() {
        const timer = setInterval(() => {
            this.currentActivity.timeLeft--;
            this.updateGameStats();
            
            if (this.currentActivity.timeLeft <= 0) {
                clearInterval(timer);
                this.endGame();
            }
        }, 1000);
    }

    generateGameQuestion() {
        if (!this.currentActivity.gameActive) return;
        
        // Get random word from all topics
        const allWords = window.koreanData.topics.flatMap(topic => topic.words);
        const targetWord = allWords[Math.floor(Math.random() * allWords.length)];
        
        // Generate options
        const options = [targetWord];
        while (options.length < 4) {
            const randomWord = allWords[Math.floor(Math.random() * allWords.length)];
            if (!options.find(w => w.korean === randomWord.korean)) {
                options.push(randomWord);
            }
        }
        
        // Shuffle options
        options.sort(() => Math.random() - 0.5);
        
        this.currentActivity.currentQuestion = {
            target: targetWord,
            options: options
        };
        
        this.updateGameDisplay();
    }

    updateGameDisplay() {
        const { target, options } = this.currentActivity.currentQuestion;
        
        document.getElementById('target-word').textContent = 'Find:';
        document.getElementById('target-meaning').textContent = target.nepali;
        
        const optionsContainer = document.getElementById('game-options');
        optionsContainer.innerHTML = '';
        
        options.forEach(option => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'game-option';
            optionBtn.textContent = option.korean;
            optionBtn.onclick = () => this.selectGameOption(option);
            optionsContainer.appendChild(optionBtn);
        });
    }

    selectGameOption(selected) {
        if (!this.currentActivity.gameActive) return;
        
        const isCorrect = selected.korean === this.currentActivity.currentQuestion.target.korean;
        
        // Visual feedback
        const selectedBtn = Array.from(document.querySelectorAll('.game-option'))
            .find(btn => btn.textContent === selected.korean);
        
        if (isCorrect) {
            selectedBtn.classList.add('correct');
            this.currentActivity.score += (10 + this.currentActivity.combo * 2);
            this.currentActivity.combo++;
            this.currentActivity.maxCombo = Math.max(this.currentActivity.combo, this.currentActivity.maxCombo);
            this.addXP(2, 'game');
            
            // Play success sound (Korean pronunciation)
            this.speakKorean(selected.korean);
            
            // Generate new question after short delay
            setTimeout(() => {
                if (this.currentActivity.gameActive) {
                    this.generateGameQuestion();
                }
            }, 500);
        } else {
            selectedBtn.classList.add('incorrect');
            this.currentActivity.combo = 0;
            
            // Show correct answer
            const correctBtn = Array.from(document.querySelectorAll('.game-option'))
                .find(btn => btn.textContent === this.currentActivity.currentQuestion.target.korean);
            if (correctBtn) {
                correctBtn.classList.add('correct');
            }
            
            setTimeout(() => {
                if (this.currentActivity.gameActive) {
                    this.generateGameQuestion();
                }
            }, 1000);
        }
        
        this.updateGameStats();
    }

    updateGameStats() {
        document.getElementById('game-score').textContent = this.currentActivity.score;
        document.getElementById('game-time').textContent = this.currentActivity.timeLeft;
        document.getElementById('game-combo').textContent = this.currentActivity.combo;
    }

    endGame() {
        this.currentActivity.gameActive = false;
        
        // Update high score
        if (this.currentActivity.score > this.progress.gameScores.speedTap) {
            this.progress.gameScores.speedTap = this.currentActivity.score;
            this.saveProgress();
        }
        
        // Add bonus XP
        const bonusXP = Math.floor(this.currentActivity.score / 10);
        this.addXP(bonusXP, 'game_bonus');
        
        this.checkAchievements();
        this.closeModal('speed-tap-modal');
        
        this.showCompletionMessage(`Game Over! Final Score: ${this.currentActivity.score}`);
    }

    showCompletionMessage(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
            z-index: 1003;
            text-align: center;
            font-size: 1.1rem;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    // Quick actions
    startQuickLesson() {
        const randomTopic = window.koreanData.topics[Math.floor(Math.random() * window.koreanData.topics.length)];
        this.startFlashcards(randomTopic.id);
    }

    startReview() {
        // Review learned words
        const learnedWords = Array.from(this.progress.wordsLearned);
        if (learnedWords.length === 0) {
            this.startQuickLesson();
            return;
        }
        
        // Create a review topic with learned words
        const reviewTopic = {
            id: 'review',
            title: 'Review',
            words: learnedWords.map(korean => {
                // Find the full word data
                for (const topic of window.koreanData.topics) {
                    const word = topic.words.find(w => w.korean === korean);
                    if (word) return word;
                }
                return null;
            }).filter(Boolean).slice(0, 10)
        };
        
        this.currentActivity = {
            type: 'flashcards',
            topic: reviewTopic,
            currentIndex: 0,
            words: reviewTopic.words
        };
        
        this.showModal('flashcard-modal');
        this.updateFlashcard();
    }
}

// Global functions for HTML onclick events
function showScreen(screenId) {
    window.app.showScreen(screenId);
}

function closeModal(modalId) {
    window.app.closeModal(modalId);
}

function startFlashcards() {
    window.app.startFlashcards();
}

function startQuiz() {
    window.app.startQuiz();
}

function startSpeedTap() {
    window.app.startSpeedTap();
}

function startGame() {
    window.app.startGame();
}

function flipCard() {
    window.app.flipCard();
}

function nextCard() {
    window.app.nextCard();
}

function previousCard() {
    window.app.previousCard();
}

function speakKorean(text, event) {
    window.app.speakKorean(text, event);
}

function speakQuizKorean() {
    const questionText = document.getElementById('quiz-question').textContent;
    window.app.speakKorean(questionText);
}

function startQuickLesson() {
    window.app.startQuickLesson();
}

function startReview() {
    window.app.startReview();
}

function showProfile() {
    alert('Profile feature coming soon!');
}

function startTyping() {
    alert('Typing practice feature coming soon!');
}

function startListening() {
    alert('Listening match feature coming soon!');
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.app = new KoreanLearningApp();
});