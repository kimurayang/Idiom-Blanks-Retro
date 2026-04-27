const IDIOMS_DATA = [
    { idiom: "心花怒放", meaning: "形容心情非常高興。" },
    { idiom: "笑容可掬", meaning: "形容笑容滿面的神情。" },
    { idiom: "容光煥發", meaning: "形容精神飽滿的狀態。" },
    { idiom: "一本正經", meaning: "形容人態度莊重認真。" },
    { idiom: "怒髮衝冠", meaning: "形容憤怒到了極點。" },
    { idiom: "愁眉不展", meaning: "形容心事重重，眉頭深鎖。" },
    { idiom: "驚慌失措", meaning: "形容非常驚恐，不知如何應付。" },
    { idiom: "心神不寧", meaning: "形容心緒不安。" },
    { idiom: "大驚小怪", meaning: "形容對普通事情過分驚訝。" },
    { idiom: "手舞足蹈", meaning: "形容高興到了極點。" },
    { idiom: "手忙腳亂", meaning: "形容做事慌張，沒有條理。" },
    { idiom: "張牙舞爪", meaning: "比喻張揚作勢、猖狂凶惡。" },
    { idiom: "半途而廢", meaning: "指做事不能堅持到底，中途停下來。" },
    { idiom: "一網打盡", meaning: "比喻將目標全部抓獲或消滅。" },
    { idiom: "竭盡心力", meaning: "用盡一切心力。" },
    { idiom: "腳踏實地", meaning: "比喻做事踏實、認真。" },
    { idiom: "一箭雙鵰", meaning: "比喻做一件事同時達到兩個目的。" },
    { idiom: "一刀兩斷", meaning: "比喻堅決斷絕關係。" },
    { idiom: "舞文弄墨", meaning: "故意賣弄文才。" },
    { idiom: "齊心協力", meaning: "大家共同努力。" },
    { idiom: "千金一刻", meaning: "形容時間非常寶貴。" },
    { idiom: "分秒必爭", meaning: "形容抓緊時間做事。" },
    { idiom: "光陰似箭", meaning: "形容時間飛逝。" },
    { idiom: "日積月累", meaning: "形容長時間積累。" },
    { idiom: "日上三竿", meaning: "形容起床很晚。" },
    { idiom: "歲月如梭", meaning: "形容時光過得很快。" },
    { idiom: "滄海桑田", meaning: "比喻世事變化很大。" },
    { idiom: "曇花一現", meaning: "比喻美好的事物或景象出現了一下很快就消失。" },
    { idiom: "千年不變", meaning: "指長久沒有改變。" },
    { idiom: "朝令夕改", meaning: "指政令或決定反覆無常。" },
    { idiom: "春意盎然", meaning: "形容春天生機勃勃。" },
    { idiom: "鳥語花香", meaning: "形容春天的美好景象。" },
    { idiom: "揮汗如雨", meaning: "形容天氣炎熱，出汗很多。" },
    { idiom: "冰天雪地", meaning: "形容冰雪漫天蓋地。" },
    { idiom: "綠草如茵", meaning: "形容草地像毯子一樣平坦柔軟。" },
    { idiom: "驚濤駭浪", meaning: "形容極險惡的環境或局勢。" },
    { idiom: "風調雨順", meaning: "形容氣候適宜，農業豐收。" },
    { idiom: "萬紫千紅", meaning: "形容百花齊放，色彩豔麗。" },
    { idiom: "山明水秀", meaning: "形容風景優美。" },
    { idiom: "傾盆大雨", meaning: "形容雨勢極大。" },
    { idiom: "一鳴驚人", meaning: "比喻平時沒有突出的表現，一做就做出驚人的成績。" },
    { idiom: "老馬識途", meaning: "比喻有經驗的人熟悉情況。" },
    { idiom: "智勇雙全", meaning: "形容人既有智慧又勇敢。" },
    { idiom: "自不量力", meaning: "形容高估自己的實力。" },
    { idiom: "才高八斗", meaning: "形容才學極高。" },
    { idiom: "博學多才", meaning: "學問廣博，有多方面的才能。" },
    { idiom: "胸有成竹", meaning: "比喻做事之前心中已有計策。" },
    { idiom: "手到擒來", meaning: "比喻事情極易辦到。" },
    { idiom: "笨鳥先飛", meaning: "比喻能力平庸的人，透過努力彌補不足。" },
    { idiom: "出類拔萃", meaning: "形容人的才華出眾。" },
    { idiom: "一視同仁", meaning: "對人同樣看待，不分厚薄。" },
    { idiom: "口是心非", meaning: "嘴上說的一套，心裡想的又是另一套。" },
    { idiom: "素昧平生", meaning: "向來不認識。" },
    { idiom: "厚此薄彼", meaning: "重視一方，輕視另一方。" },
    { idiom: "誠心誠意", meaning: "真心真意。" },
    { idiom: "狐群狗黨", meaning: "比喻互相勾結為非作歹的人。" },
    { idiom: "肝膽相照", meaning: "比喻真誠相待。" },
    { idiom: "志同道合", meaning: "志趣和目標一致。" },
    { idiom: "禮尚往來", meaning: "指別人給予回報，自己也應有所回報。" },
    { idiom: "相敬如賓", meaning: "形容夫妻互相尊敬。" },
    { idiom: "九死一生", meaning: "形容極度危險。" },
    { idiom: "大禍臨頭", meaning: "指大災難即將降臨。" },
    { idiom: "一步登天", meaning: "比喻立刻達到極高的地位或境界。" },
    { idiom: "身不由己", meaning: "指行為不能由自己作主。" },
    { idiom: "進退兩難", meaning: "前進或後退都處於困境。" },
    { idiom: "孤立無援", meaning: "單獨存在，沒有幫助。" },
    { idiom: "無懈可擊", meaning: "形容十分完美，找不到一點漏洞。" },
    { idiom: "走投無路", meaning: "比喻陷入絕境。" },
    { idiom: "一乾二淨", meaning: "形容徹底乾淨。" },
    { idiom: "前功盡棄", meaning: "以前的努力完全白費。" },
    { idiom: "一模一樣", meaning: "完全相同。" },
    { idiom: "五花八門", meaning: "比喻花樣繁多。" },
    { idiom: "千篇一律", meaning: "指形式刻板，缺乏變化。" },
    { idiom: "形單影隻", meaning: "形容孤單。" },
    { idiom: "面目全非", meaning: "比喻事物變得破敗，與原樣完全不同。" },
    { idiom: "寥寥無幾", meaning: "形容非常稀少。" },
    { idiom: "應有盡有", meaning: "什麼都有。" },
    { idiom: "不計其數", meaning: "多得無法計算。" },
    { idiom: "混為一談", meaning: "把性質不同的事物混在一起說。" },
    { idiom: "亂七八糟", meaning: "形容極度混亂。" },
    { idiom: "刻舟求劍", meaning: "比喻拘泥成法，不知道隨情況變化。" },
    { idiom: "井底之蛙", meaning: "比喻見識狹窄。" },
    { idiom: "畫蛇添足", meaning: "比喻做了多餘的事反而不恰當。" },
    { idiom: "守株待兔", meaning: "比喻拘泥守舊，或存僥倖心理。" },
    { idiom: "亡羊補牢", meaning: "比喻出了問題及時補救。" },
    { idiom: "杯弓蛇影", meaning: "比喻疑神疑鬼，自己嚇自己。" },
    { idiom: "對牛彈琴", meaning: "比喻對不講道理的人講道理。" },
    { idiom: "掩耳盜鈴", meaning: "比喻自己欺騙自己。" },
    { idiom: "螳臂當車", meaning: "比喻不自量力。" },
    { idiom: "破釜沉舟", meaning: "比喻下定決心，不留退路。" },
    { idiom: "臥薪嘗膽", meaning: "比喻刻苦自勵。" },
    { idiom: "舉棋不定", meaning: "比喻猶豫不決。" },
    { idiom: "循序漸進", meaning: "指按照一定的步驟逐漸深入。" },
    { idiom: "聚沙成塔", meaning: "比喻積少成多。" },
    { idiom: "滴水穿石", meaning: "比喻只要堅持不懈，即使微小的力量也能成功。" },
    { idiom: "溫故知新", meaning: "透過複習舊知識而獲得新體會。" },
    { idiom: "飲水思源", meaning: "比喻不忘本。" },
    { idiom: "實事求是", meaning: "指從實際情況出發。" },
    { idiom: "堅持不懈", meaning: "堅持到底，不鬆懈。" },
    { idiom: "習以為常", meaning: "長期習慣，認為理所當然。" }
];

class IdiomGame {
    constructor() {
        this.score = 0;
        this.currentIdiom = null;
        this.blankIndex = -1;
        this.correctChar = "";
        
        // DOM Elements
        this.displayArea = document.getElementById('idiom-display');
        this.userInput = document.getElementById('user-input');
        this.submitBtn = document.getElementById('submit-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.feedback = document.getElementById('feedback');
        this.scoreDisplay = document.getElementById('score');
        this.hintText = document.getElementById('meaning-hint');
        
        this.init();
    }

    init() {
        this.submitBtn.addEventListener('click', () => this.checkAnswer());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkAnswer();
        });
        
        this.nextQuestion();
    }

    nextQuestion() {
        // Reset UI
        this.userInput.value = "";
        this.userInput.disabled = false;
        this.submitBtn.disabled = false;
        this.nextBtn.classList.add('hidden');
        this.feedback.textContent = "";
        this.feedback.className = "feedback-msg";
        
        // Pick random idiom
        const randomIndex = Math.floor(Math.random() * IDIOMS_DATA.length);
        this.currentIdiom = IDIOMS_DATA[randomIndex];
        
        // Pick random blank index (0-3)
        this.blankIndex = Math.floor(Math.random() * 4);
        this.correctChar = this.currentIdiom.idiom[this.blankIndex];
        
        this.renderIdiom();
        this.hintText.textContent = `提示：${this.currentIdiom.meaning}`;
        this.userInput.focus();
    }

    renderIdiom() {
        this.displayArea.innerHTML = "";
        const chars = this.currentIdiom.idiom.split("");
        
        chars.forEach((char, index) => {
            const box = document.createElement('div');
            box.className = 'char-box';
            if (index === this.blankIndex) {
                box.classList.add('blank');
                box.id = 'blank-box';
            } else {
                box.textContent = char;
            }
            this.displayArea.appendChild(box);
        });
    }

    checkAnswer() {
        const answer = this.userInput.value.trim();
        
        if (!answer) return;

        if (answer === this.correctChar) {
            this.handleSuccess();
        } else {
            this.handleError();
        }
    }

    handleSuccess() {
        this.score++;
        this.scoreDisplay.textContent = this.score;
        
        const blankBox = document.getElementById('blank-box');
        blankBox.textContent = this.correctChar;
        blankBox.classList.remove('blank');
        blankBox.classList.add('correct');
        
        this.feedback.textContent = "太棒了！答對了！";
        this.feedback.className = "feedback-msg success-text";
        
        this.userInput.disabled = true;
        this.submitBtn.disabled = true;
        this.nextBtn.classList.remove('hidden');
        
        // Auto go to next after 1.5s (optional, but let user click next for better control)
        // setTimeout(() => this.nextQuestion(), 1500);
    }

    handleError() {
        this.feedback.textContent = "不正確，加油再嘗試一次！";
        this.feedback.className = "feedback-msg error-text";
        
        const gameBoard = document.querySelector('.game-board');
        gameBoard.classList.remove('shake');
        void gameBoard.offsetWidth; // trigger reflow
        gameBoard.classList.add('shake');
        
        this.userInput.value = "";
        this.userInput.focus();
    }
}

// Start Game
window.onload = () => {
    new IdiomGame();
};
