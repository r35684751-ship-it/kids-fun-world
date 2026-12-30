const quizQuestions = [
{en:"How many days are there in a week?",hi:"एक सप्ताह में कितने दिन होते हैं?",options:["5","6","7","8"],answer:2},
{en:"Which planet do we live on?",hi:"हम किस ग्रह पर रहते हैं?",options:["Mars","Earth","Venus","Jupiter"],hiOptions:["मंगल","पृथ्वी","शुक्र","बृहस्पति"],answer:1},
{en:"What is 5 + 3?",hi:"5 + 3 कितना होता है?",options:["6","7","8","9"],answer:2},
{en:"Which animal is known as the king of the jungle?",hi:"जंगल का राजा किस जानवर को कहा जाता है?",options:["Tiger","Elephant","Lion","Deer"],hiOptions:["बाघ","हाथी","शेर","हिरण"],answer:2},
{en:"Which color do we get by mixing red and yellow?",hi:"लाल और पीला मिलाने से कौन सा रंग बनता है?",options:["Green","Orange","Blue","Purple"],hiOptions:["हरा","नारंगी","नीला","बैंगनी"],answer:1},
{en:"How many legs does a spider have?",hi:"मकड़ी के कितने पैर होते हैं?",options:["6","8","10","4"],answer:1},
{en:"Which is the largest ocean?",hi:"सबसे बड़ा महासागर कौन सा है?",options:["Indian","Atlantic","Pacific","Arctic"],hiOptions:["हिंद महासागर","अटलांटिक","प्रशांत","आर्कटिक"],answer:2},
{en:"Which bird can mimic human speech?",hi:"कौन सा पक्षी इंसानों की आवाज की नकल कर सकता है?",options:["Crow","Parrot","Pigeon","Eagle"],hiOptions:["कौआ","तोता","कबूतर","चील"],answer:1},
{en:"How many sides does a triangle have?",hi:"त्रिभुज की कितनी भुजाएँ होती हैं?",options:["2","3","4","5"],answer:1},
{en:"Which part of a plant absorbs water?",hi:"पौधे का कौन सा भाग पानी सोखता है?",options:["Flower","Leaf","Root","Fruit"],hiOptions:["फूल","पत्ती","जड़","फल"],answer:2},
{en:"Which is the fastest land animal?",hi:"सबसे तेज दौड़ने वाला जमीन का जानवर कौन है?",options:["Horse","Cheetah","Lion","Deer"],hiOptions:["घोड़ा","चीता","शेर","हिरण"],answer:1},
{en:"What do bees make?",hi:"मधुमक्खियाँ क्या बनाती हैं?",options:["Milk","Honey","Juice","Butter"],hiOptions:["दूध","शहद","रस","मक्खन"],answer:1},
{en:"How many months are there in a year?",hi:"एक साल में कितने महीने होते हैं?",options:["10","11","12","13"],answer:2},
{en:"Which shape has four equal sides?",hi:"किस आकृति की चारों भुजाएँ बराबर होती हैं?",options:["Circle","Square","Triangle","Oval"],hiOptions:["वृत्त","वर्ग","त्रिभुज","अंडाकार"],answer:1},
{en:"What is the baby of a cat called?",hi:"बिल्ली के बच्चे को क्या कहते हैं?",options:["Puppy","Calf","Kitten","Cub"],hiOptions:["पपी","बछड़ा","किटन","शावक"],answer:2}
];

let hindi = false;
let questions = [];
let current = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function startQuiz() {
    questions = shuffle(quizQuestions).slice(0, 10);
    current = 0;
    score = 0;
    answered = false;
    document.getElementById("score").textContent = score;
    document.getElementById("restart").style.display = "none";
    document.getElementById("next").style.display = "none";
    showQuestion();
}

function showQuestion() {
    answered = false;
    const q = questions[current];
    document.getElementById("number").textContent = current + 1;
    document.getElementById("bar").style.width = (current / 10 * 100) + "%";
    questionEl.textContent = hindi ? q.hi : q.en;
    answersEl.innerHTML = "";
    feedbackEl.textContent = "";
    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "answer";
        button.textContent = hindi && q.hiOptions ? q.hiOptions[index] : option;
        button.addEventListener("click", () => chooseAnswer(index, button));
        answersEl.appendChild(button);
    });
}

function chooseAnswer(index, selected) {
    if (answered) return;
    answered = true;
    const q = questions[current];
    const buttons = [...answersEl.children];
    buttons.forEach((button, i) => {
        button.disabled = true;
        if (i === q.answer) button.classList.add("correct");
    });
    if (index === q.answer) {
        score++;
        selected.classList.add("correct");
        feedbackEl.textContent = hindi ? "🎉 सही जवाब! +1 पॉइंट" : "🎉 Correct answer! +1 Point";
    } else {
        selected.classList.add("wrong");
        feedbackEl.textContent = hindi ? "🙂 कोई बात नहीं! सही जवाब हरा है।" : "🙂 No worries! The green answer is correct.";
    }
    document.getElementById("score").textContent = score;
    document.getElementById("next").style.display = "inline-block";
    document.getElementById("next").textContent = current === 9 ? (hindi ? "परिणाम देखें" : "See Result") : (hindi ? "अगला सवाल ➜" : "Next Question ➜");
}

function finishQuiz() {
    questionEl.textContent = hindi ? "🎊 क्विज पूरा हुआ!" : "🎊 Quiz Completed!";
    answersEl.innerHTML = "";
    feedbackEl.textContent = hindi ? `आपका स्कोर: ${score}/10` : `Your Score: ${score}/10`;
    document.getElementById("bar").style.width = "100%";
    document.getElementById("next").style.display = "none";
    document.getElementById("restart").style.display = "inline-block";
}

document.getElementById("next").addEventListener("click", () => {
    current++;
    if (current >= 10) finishQuiz();
    else showQuestion();
});

document.getElementById("restart").addEventListener("click", startQuiz);

document.getElementById("language").addEventListener("click", () => {
    hindi = !hindi;
    document.getElementById("subtitle").textContent = hindi ? "अपना दिमाग आज़माएँ और पॉइंट्स पाएँ!" : "Test your brain and earn points!";
    if (current < 10 && !answered) showQuestion();
    else if (current >= 10) finishQuiz();
});

startQuiz();
