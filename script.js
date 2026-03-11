const questions = [
    {
        scenario: "Khách hàng bước tới quầy với dáng vẻ vội vã, đập bàn: 'Hãy đổi trả ngay cái máy này cho tôi! Tôi không cần nghe giải thích quy định công ty các cô, tôi cần nó chạy ngay bây giờ hoặc các cô hoàn tiền lại! Tôi chỉ có 5 phút!'",
        options: [
            { text: "Nhóm D (Dominance - Thống trị)", isCorrect: true },
            { text: "Nhóm I (Influence - Ảnh hưởng)", isCorrect: false },
            { text: "Nhóm S (Steadiness - Kiên định)", isCorrect: false },
            { text: "Nhóm C (Conscientiousness - Tuân thủ)", isCorrect: false }
        ],
        type: "Nhóm D (Dominance - Thống trị)",
        description: "Khách hàng nhóm D thường thiếu kiên nhẫn, muốn thấy kết quả trực tiếp, nóng nảy và đánh giá cao sự ngắn gọn, rõ ràng. Họ thích được kiểm soát tình huống.",
        tip: "Hãy đi thẳng vào cốt lõi vấn đề. Cung cấp kết quả tức thì và đưa ra các lựa chọn dứt khoát. Không vòng vo giải thích quy trình hoặc thanh minh."
    },
    {
        scenario: "Khách hàng gọi đến tổng đài, vừa cười lớn vừa nói: 'Chào em gái, dạo này bên mình có gói tour nào mới không? Bữa trước đi tour bên em vui nổ trời, chị giới thiệu cho mấy người bạn rồi! À mà dạo này mưa bão em đi làm cực không?'",
        options: [
            { text: "Nhóm D (Dominance - Thống trị)", isCorrect: false },
            { text: "Nhóm I (Influence - Ảnh hưởng)", isCorrect: true },
            { text: "Nhóm S (Steadiness - Kiên định)", isCorrect: false },
            { text: "Nhóm C (Conscientiousness - Tuân thủ)", isCorrect: false }
        ],
        type: "Nhóm I (Influence - Ảnh hưởng)",
        description: "Khách hàng nhóm I rất hòa đồng, nói nhiều, thích tương tác xã hội, dễ bị thu hút bởi sự mới mẻ/thú vị và thỉnh thoảng sẽ lan man rời khỏi chủ đề chính.",
        tip: "Luôn giữ thái độ nhiệt tình, năng lượng cao. Khen ngợi họ một cách chân thành và tạo không khí thân thiện. Tuy nhiên, khéo léo dẫn dắt họ quay lại dịch vụ."
    },
    {
        scenario: "Khách hàng nhíu mày đọc kỹ từng dòng hợp đồng và chất vấn: 'Làm ơn giải thích cho tôi điều khoản 3.2.1 này. Tại sao phí duy trì dịch vụ lại tăng 5,5% so với năm ngoái? Tôi muốn xem văn bản số liệu cụ thể.'",
        options: [
            { text: "Nhóm D (Dominance - Thống trị)", isCorrect: false },
            { text: "Nhóm I (Influence - Ảnh hưởng)", isCorrect: false },
            { text: "Nhóm S (Steadiness - Kiên định)", isCorrect: false },
            { text: "Nhóm C (Conscientiousness - Tuân thủ)", isCorrect: true }
        ],
        type: "Nhóm C (Conscientiousness - Tuân thủ)",
        description: "Khách hàng nhóm C cư xử rất logic, tỉ mỉ, quan tâm nhiều đến chi tiết, dữ liệu, độ chính xác tuyệt đối và phòng tránh rủi ro.",
        tip: "Giao tiếp bằng sự thật, biểu đồ, tài liệu tham khảo rõ ràng. Đừng hứa hẹn suông. Cho họ không gian và thời gian để tự mình đánh giá lại các số liệu."
    },
    {
        scenario: "Khách hàng phân vân trước chiếc điện thoại mới: 'Tôi xài hãng này quen 5 năm rồi. Giờ chuyển sang mẫu kia, dù ưu đãi tốt, nhưng tôi sợ giao diện lạ khó dùng... Mọi người ở nhà rành công nghệ lắm, để tôi hỏi ý kiến mọi người đã...'",
        options: [
            { text: "Nhóm D (Dominance - Thống trị)", isCorrect: false },
            { text: "Nhóm I (Influence - Ảnh hưởng)", isCorrect: false },
            { text: "Nhóm S (Steadiness - Kiên định)", isCorrect: true },
            { text: "Nhóm C (Conscientiousness - Tuân thủ)", isCorrect: false }
        ],
        type: "Nhóm S (Steadiness - Kiên định)",
        description: "Khách hàng nhóm S chuộng sự an toàn, ổn định, sợ rủi ro và thay đổi. Họ ngại xung đột, dễ tính nhưng cần nhiều thời gian để ra quyết định và hay hỏi ý kiến người thân.",
        tip: "Thể hiện sự đồng cảm, chân thành và gắn bó lâu dài. Từ từ hướng dẫn họ quen với sự thay đổi, cung cấp cam kết đồng hành cá nhân, tránh hối thúc mua hàng."
    },
    {
        scenario: "Khách hàng nhắn tin hỗ trợ kỹ thuật: 'Chuyên viên kỹ thuật có thể cho tôi biết chính xác cấu hình tản nhiệt của sản phẩm này dùng quạt bao nhiêu vòng/phút không? Tôi đã đọc manual trang 15 nhưng không thấy ghi chú cụ thể.'",
        options: [
            { text: "Nhóm D (Dominance - Thống trị)", isCorrect: false },
            { text: "Nhóm I (Influence - Ảnh hưởng)", isCorrect: false },
            { text: "Nhóm S (Steadiness - Kiên định)", isCorrect: false },
            { text: "Nhóm C (Conscientiousness - Tuân thủ)", isCorrect: true }
        ],
        type: "Nhóm C (Conscientiousness - Tuân thủ)",
        description: "Tiếp tục là một khách hàng nhóm C. Họ sẵn sàng đọc kỹ sách hướng dẫn, chuẩn bị trước các câu hỏi rất chuyên môn và cực kỳ tiểu tiết.",
        tip: "Cung cấp chuyên gia am hiểu hoặc tài liệu kỹ thuật sâu để giải đáp. Trả lời đầy đủ, không bỏ sót chi tiết nào, vì họ sẽ bắt bẻ nếu thấy có lỗ hổng."
    }
];

let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const screens = {
    intro: document.getElementById('screen-intro'),
    question: document.getElementById('screen-question'),
    feedback: document.getElementById('screen-feedback'),
    result: document.getElementById('screen-result')
};

const domElements = {
    scenarioText: document.getElementById('scenario-text'),
    optionsContainer: document.getElementById('options-container'),
    currentQ: document.getElementById('current-q'),
    totalQ: document.getElementById('total-q'),
    score: document.getElementById('score'),
    progressFill: document.getElementById('progress-fill'),
    
    // Feedback elements
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackType: document.getElementById('feedback-type'),
    feedbackDesc: document.getElementById('feedback-desc'),
    feedbackTip: document.getElementById('feedback-tip'),
    nextBtn: document.getElementById('next-btn'),

    // Result elements
    finalScore: document.getElementById('final-score'),
    evaluationText: document.getElementById('evaluation-text')
};

function switchScreen(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });
    screens[screenName].classList.remove('hidden');
    screens[screenName].classList.add('active');
}

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    domElements.totalQ.innerText = questions.length;
    updateScore();
    loadQuestion();
    switchScreen('question');
}

function updateScore() {
    domElements.score.innerText = score;
}

function updateProgress() {
    const percentage = ((currentQuestionIndex) / questions.length) * 100;
    domElements.progressFill.style.width = percentage + "%";
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    domElements.currentQ.innerText = currentQuestionIndex + 1;
    domElements.scenarioText.innerText = q.scenario;
    updateProgress();

    // Clear options
    domElements.optionsContainer.innerHTML = '';

    // Create options
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span>${opt.text}</span> <i class="fa-solid fa-chevron-right"></i>`;
        btn.onclick = () => handleAnswer(opt.isCorrect, btn);
        domElements.optionsContainer.appendChild(btn);
    });
}

function handleAnswer(isCorrect, selectedBtn) {
    // Disable all buttons
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);

    const q = questions[currentQuestionIndex];

    if (isCorrect) {
        score += 10;
        updateScore();
        selectedBtn.classList.add('correct');
        selectedBtn.innerHTML = `<span>${selectedBtn.innerText}</span> <i class="fa-solid fa-check"></i>`;
        setupFeedbackScreen(true, q);
    } else {
        selectedBtn.classList.add('wrong');
        selectedBtn.innerHTML = `<span>${selectedBtn.innerText}</span> <i class="fa-solid fa-xmark"></i>`;
        // Highlight correct option
        buttons.forEach(btn => {
            if (btn.innerText.includes(q.type.split(' ')[0])) {
               btn.classList.add('correct'); 
            }
        });
        setupFeedbackScreen(false, q);
    }

    // Wait a brief moment before showing feedback
    setTimeout(() => {
        switchScreen('feedback');
        updateProgress(); // To show movement after answering
    }, 1000);
}

function setupFeedbackScreen(isCorrect, q) {
    if (isCorrect) {
        domElements.feedbackIcon.className = 'feedback-icon success';
        domElements.feedbackIcon.innerHTML = '<i class="fa-solid fa-check"></i>';
        domElements.feedbackTitle.innerText = "Chính xác!";
        domElements.feedbackTitle.style.color = 'var(--success)';
    } else {
        domElements.feedbackIcon.className = 'feedback-icon error';
        domElements.feedbackIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        domElements.feedbackTitle.innerText = "Rất tiếc, chưa đúng!";
        domElements.feedbackTitle.style.color = 'var(--error)';
    }

    domElements.feedbackType.innerText = q.type;
    domElements.feedbackDesc.innerText = q.description;
    domElements.feedbackTip.innerText = q.tip;

    if (currentQuestionIndex === questions.length - 1) {
        domElements.nextBtn.innerHTML = 'Xem kết quả <i class="fa-solid fa-flag-checkered"></i>';
    } else {
        domElements.nextBtn.innerHTML = 'Tiếp tục <i class="fa-solid fa-arrow-right"></i>';
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
        switchScreen('question');
    } else {
        showResult();
    }
}

function showResult() {
    switchScreen('result');
    domElements.finalScore.innerText = score;
    
    let evaluation = '';
    if (score === 50) {
        evaluation = "Tuyệt vời! Bạn là một chuyên gia thấu hiểu khách hàng thực thụ. Bạn sẽ xử lý tốt mọi tình huống.";
    } else if (score >= 30) {
        evaluation = "Rất tốt! Bạn nắm bắt tâm lý khách hàng khá nhanh nhạy. Khắc phục một chút nữa là hoàn hảo.";
    } else {
        evaluation = "Cần rèn luyện thêm! Bạn hãy ôn lại lý thuyết mô hình DISC để tương tác với khách hàng tốt hơn nhé.";
    }
    
    domElements.evaluationText.innerText = evaluation;
    
    // Fill the progress bar completely
    domElements.progressFill.style.width = "100%";
}

function resetGame() {
    startGame();
}
