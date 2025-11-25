$(document).ready(function() {
    const wordsByLevel = {
        easy: [
            { en: "cat", ua: "кіт" },
            { en: "dog", ua: "собака" },
            { en: "sun", ua: "сонце" },
            { en: "apple", ua: "яблуко" },
            { en: "tree", ua: "дерево" },
            { en: "book", ua: "книга" },
            { en: "water", ua: "вода" }
        ],
        medium: [
            { en: "house", ua: "будинок" },
            { en: "friend", ua: "друг" },
            { en: "city", ua: "місто" },
            { en: "school", ua: "школа" },
            { en: "bird", ua: "пташка" },
            { en: "love", ua: "кохання" },
            { en: "teacher", ua: "вчитель" }
        ],
        hard: [
            { en: "always", ua: "завжди" },
            { en: "university", ua: "університет" },
            { en: "PE", ua: "фізкультура" },
            { en: "language", ua: "мова" },
            { en: "knowledge", ua: "знання" },
            { en: "education", ua: "освіта" },
            { en: "difficult", ua: "складний" }
        ]
    };
    let gameWords = [];
    let currentIndex = 0;
    let correct = 0;
    let wrong = 0;
    let totalWords = 0;
    function getCurrentLevel() {
        return $('input[name="difficulty"]:checked').val();
    }
    function initGame() {
        const level = getCurrentLevel();
        const sourceWords = wordsByLevel[level];
        gameWords = [...sourceWords].sort(() => 0.5 - Math.random());
        totalWords = gameWords.length;
        currentIndex = 0;
        correct = 0;
        wrong = 0;
        $('#correct_count').text(0);
        $('#wrong_count').text(0);
        $('#translation').val('');
        $('#result').fadeOut();
        loadCard();
    }
    function loadCard() {
        if (currentIndex < totalWords) {
            $('#current_step').text(currentIndex + 1);
            $('#total_steps').text(totalWords);
            $('#english_word').text(gameWords[currentIndex].en);
        } else {
            finishGame();
        }
    }
    function checkAnswer() {
        let userTranslation = $('#translation').val().trim().toLowerCase();
        let correctTranslation = gameWords[currentIndex].ua.toLowerCase();
        if (userTranslation === "") {
            $('#translation').addClass('error');
            setTimeout(() => $('#translation').removeClass('error'), 500);
            return;
        }
        if (userTranslation === correctTranslation) {
            correct++;
            $('#correct_count').text(correct);
            $('#card').css('background-color', '#d4edda');
        } else {
            wrong++;
            $('#wrong_count').text(wrong);
            $('#card').css('background-color', '#f8d7da');
        }
        setTimeout(function () {
            $('#translation').val('');
            $('#card').css('background-color', 'white');
            currentIndex++;
            loadCard();
        }, 300);
    }
    function finishGame() {
        let levelText = "";
        let percentage = (correct / totalWords) * 100;
        if (percentage >= 80) levelText = "Відмінно";
        else if (percentage >= 50) levelText = "Добре";
        else levelText = "Потрібно потренуватися";
        $('#level-text').text(levelText);
        $('#modal-score').text(`${correct} з ${totalWords}`);
        $('#result').css('display', 'flex').hide().fadeIn();
    }
    $('#card').click(function() {
        checkAnswer();
    });
    $('#restart_button').click(function() {
        initGame();
    });
    $('input[name="difficulty"]').change(function() {
        initGame();
    });
    initGame();
});