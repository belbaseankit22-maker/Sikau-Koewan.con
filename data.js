// Korean Learning Data
const koreanData = {
    topics: [
        {
            id: 'greetings',
            title: 'Greetings',
            icon: '👋',
            description: 'Essential Korean greetings for daily conversations',
            words: [
                {
                    korean: '안녕하세요',
                    romanization: 'annyeonghaseyo',
                    nepali: 'नमस्ते',
                    english: 'Hello/Hi (formal)'
                },
                {
                    korean: '안녕히 가세요',
                    romanization: 'annyeonghi gaseyo',
                    nepali: 'बिदाई',
                    english: 'Goodbye (to person leaving)'
                },
                {
                    korean: '감사합니다',
                    romanization: 'gamsahamnida',
                    nepali: 'धन्यवाद',
                    english: 'Thank you (formal)'
                },
                {
                    korean: '죄송합니다',
                    romanization: 'joesonghamnida',
                    nepali: 'माफ गर्नुहोस्',
                    english: 'I\'m sorry (formal)'
                },
                {
                    korean: '처음 뵙겠습니다',
                    romanization: 'cheoeum boepgetseumnida',
                    nepali: 'तपाईंलाई भेट्दा खुशी लाग्यो',
                    english: 'Nice to meet you'
                }
            ]
        },
        {
            id: 'family',
            title: 'Family',
            icon: '👨‍👩‍👧‍👦',
            description: 'Family members and relationships',
            words: [
                {
                    korean: '가족',
                    romanization: 'gajok',
                    nepali: 'परिवार',
                    english: 'family'
                },
                {
                    korean: '아버지',
                    romanization: 'abeoji',
                    nepali: 'बुबा',
                    english: 'father'
                },
                {
                    korean: '어머니',
                    romanization: 'eomeoni',
                    nepali: 'आमा',
                    english: 'mother'
                },
                {
                    korean: '형',
                    romanization: 'hyeong',
                    nepali: 'दाजु (पुरुषको)',
                    english: 'older brother (for males)'
                },
                {
                    korean: '누나',
                    romanization: 'nuna',
                    nepali: 'दिदी (पुरुषको)',
                    english: 'older sister (for males)'
                },
                {
                    korean: '동생',
                    romanization: 'dongsaeng',
                    nepali: 'भाइ/बहिनी (सानो)',
                    english: 'younger sibling'
                }
            ]
        },
        {
            id: 'numbers',
            title: 'Numbers',
            icon: '🔢',
            description: 'Korean numbers and counting',
            words: [
                {
                    korean: '하나',
                    romanization: 'hana',
                    nepali: 'एक',
                    english: 'one (native Korean)'
                },
                {
                    korean: '둘',
                    romanization: 'dul',
                    nepali: 'दुई',
                    english: 'two (native Korean)'
                },
                {
                    korean: '셋',
                    romanization: 'set',
                    nepali: 'तीन',
                    english: 'three (native Korean)'
                },
                {
                    korean: '일',
                    romanization: 'il',
                    nepali: 'एक',
                    english: 'one (Sino-Korean)'
                },
                {
                    korean: '이',
                    romanization: 'i',
                    nepali: 'दुई',
                    english: 'two (Sino-Korean)'
                },
                {
                    korean: '삼',
                    romanization: 'sam',
                    nepali: 'तीन',
                    english: 'three (Sino-Korean)'
                }
            ]
        },
        {
            id: 'food',
            title: 'Food & Drinks',
            icon: '🍚',
            description: 'Korean food and beverages',
            words: [
                {
                    korean: '밥',
                    romanization: 'bap',
                    nepali: 'भात',
                    english: 'rice/meal'
                },
                {
                    korean: '김치',
                    romanization: 'gimchi',
                    nepali: 'किमची',
                    english: 'kimchi'
                },
                {
                    korean: '불고기',
                    romanization: 'bulgogi',
                    nepali: 'बुल्गोगी',
                    english: 'bulgogi (marinated beef)'
                },
                {
                    korean: '물',
                    romanization: 'mul',
                    nepali: 'पानी',
                    english: 'water'
                },
                {
                    korean: '차',
                    romanization: 'cha',
                    nepali: 'चिया',
                    english: 'tea'
                },
                {
                    korean: '커피',
                    romanization: 'keopi',
                    nepali: 'कफी',
                    english: 'coffee'
                }
            ]
        },
        {
            id: 'colors',
            title: 'Colors',
            icon: '🎨',
            description: 'Basic colors in Korean',
            words: [
                {
                    korean: '빨간색',
                    romanization: 'ppalgansaek',
                    nepali: 'रातो',
                    english: 'red'
                },
                {
                    korean: '파란색',
                    romanization: 'paransaek',
                    nepali: 'नीलो',
                    english: 'blue'
                },
                {
                    korean: '노란색',
                    romanization: 'noransaek',
                    nepali: 'पहेंलो',
                    english: 'yellow'
                },
                {
                    korean: '초록색',
                    romanization: 'choroksaek',
                    nepali: 'हरियो',
                    english: 'green'
                },
                {
                    korean: '검은색',
                    romanization: 'geomeunsaek',
                    nepali: 'कालो',
                    english: 'black'
                },
                {
                    korean: '흰색',
                    romanization: 'huinsaek',
                    nepali: 'सेतो',
                    english: 'white'
                }
            ]
        },
        {
            id: 'time',
            title: 'Time & Days',
            icon: '🕐',
            description: 'Time expressions and days of the week',
            words: [
                {
                    korean: '오늘',
                    romanization: 'oneul',
                    nepali: 'आज',
                    english: 'today'
                },
                {
                    korean: '어제',
                    romanization: 'eoje',
                    nepali: 'हिजो',
                    english: 'yesterday'
                },
                {
                    korean: '내일',
                    romanization: 'naeil',
                    nepali: 'भोलि',
                    english: 'tomorrow'
                },
                {
                    korean: '월요일',
                    romanization: 'woryoil',
                    nepali: 'सोमबार',
                    english: 'Monday'
                },
                {
                    korean: '화요일',
                    romanization: 'hwayoil',
                    nepali: 'मंगलबार',
                    english: 'Tuesday'
                },
                {
                    korean: '시간',
                    romanization: 'sigan',
                    nepali: 'समय',
                    english: 'time'
                }
            ]
        },
        {
            id: 'verbs',
            title: 'Common Verbs',
            icon: '🏃‍♂️',
            description: 'Essential Korean verbs for daily use',
            words: [
                {
                    korean: '가다',
                    romanization: 'gada',
                    nepali: 'जानु',
                    english: 'to go'
                },
                {
                    korean: '오다',
                    romanization: 'oda',
                    nepali: 'आउनु',
                    english: 'to come'
                },
                {
                    korean: '먹다',
                    romanization: 'meokda',
                    nepali: 'खानु',
                    english: 'to eat'
                },
                {
                    korean: '마시다',
                    romanization: 'masida',
                    nepali: 'पिउनु',
                    english: 'to drink'
                },
                {
                    korean: '보다',
                    romanization: 'boda',
                    nepali: 'हेर्नु',
                    english: 'to see/watch'
                },
                {
                    korean: '공부하다',
                    romanization: 'gongbuhada',
                    nepali: 'अध्ययन गर्नु',
                    english: 'to study'
                }
            ]
        },
        {
            id: 'phrases',
            title: 'Daily Phrases',
            icon: '💬',
            description: 'Useful phrases for everyday conversations',
            words: [
                {
                    korean: '어디에 가세요?',
                    romanization: 'eodie gaseyo?',
                    nepali: 'तपाईं कहाँ जाँदै हुनुहुन्छ?',
                    english: 'Where are you going?'
                },
                {
                    korean: '얼마예요?',
                    romanization: 'eolmayeyo?',
                    nepali: 'कति हो?',
                    english: 'How much is it?'
                },
                {
                    korean: '이해해요',
                    romanization: 'ihaehaeyo',
                    nepali: 'बुझ्छु',
                    english: 'I understand'
                },
                {
                    korean: '모르겠어요',
                    romanization: 'moreugesseoyo',
                    nepali: 'मलाई थाहा छैन',
                    english: 'I don\'t know'
                },
                {
                    korean: '도와주세요',
                    romanization: 'dowajuseyo',
                    nepali: 'मलाई सहायता गर्नुहोस्',
                    english: 'Please help me'
                }
            ]
        }
    ],
    
    hangul: [
        { char: 'ㄱ', romanization: 'g/k', sound: 'giyeok' },
        { char: 'ㄴ', romanization: 'n', sound: 'nieun' },
        { char: 'ㄷ', romanization: 'd/t', sound: 'digeut' },
        { char: 'ㄹ', romanization: 'r/l', sound: 'rieul' },
        { char: 'ㅁ', romanization: 'm', sound: 'mieum' },
        { char: 'ㅂ', romanization: 'b/p', sound: 'bieup' },
        { char: 'ㅅ', romanization: 's', sound: 'siot' },
        { char: 'ㅇ', romanization: 'ng/-', sound: 'ieung' },
        { char: 'ㅈ', romanization: 'j', sound: 'jieut' },
        { char: 'ㅊ', romanization: 'ch', sound: 'chieut' },
        { char: 'ㅋ', romanization: 'k', sound: 'kieuk' },
        { char: 'ㅌ', romanization: 't', sound: 'tieut' },
        { char: 'ㅍ', romanization: 'p', sound: 'pieup' },
        { char: 'ㅎ', romanization: 'h', sound: 'hieut' },
        { char: 'ㅏ', romanization: 'a', sound: 'a' },
        { char: 'ㅓ', romanization: 'eo', sound: 'eo' },
        { char: 'ㅗ', romanization: 'o', sound: 'o' },
        { char: 'ㅜ', romanization: 'u', sound: 'u' },
        { char: 'ㅡ', romanization: 'eu', sound: 'eu' },
        { char: 'ㅣ', romanization: 'i', sound: 'i' }
    ],

    achievements: [
        { id: 'first_lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯', xp: 10 },
        { id: 'streak_3', name: '3 Day Streak', description: 'Study for 3 days in a row', icon: '🔥', xp: 25 },
        { id: 'streak_7', name: 'Weekly Warrior', description: 'Study for 7 days in a row', icon: '⭐', xp: 50 },
        { id: 'words_50', name: 'Vocabulary Builder', description: 'Learn 50 words', icon: '📚', xp: 100 },
        { id: 'words_100', name: 'Word Master', description: 'Learn 100 words', icon: '🏆', xp: 200 },
        { id: 'perfect_quiz', name: 'Perfect Score', description: 'Get 100% on a quiz', icon: '💯', xp: 30 },
        { id: 'speed_champion', name: 'Speed Champion', description: 'Score 500+ in Speed Tap', icon: '⚡', xp: 75 }
    ]
};

// Export for use in other files
if (typeof window !== 'undefined') {
    window.koreanData = koreanData;
}