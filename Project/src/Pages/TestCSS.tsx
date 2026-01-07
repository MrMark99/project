import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss";
import "../styles/TestCSS.scss";

export default function TestСSS() {
  const navigate = useNavigate();

  const questions = [
    {
        question: "Що таке CSS? ",
        options: [
            "Мова програмування",
            "Мова розмітки",
             "База даних",
                "Мова стилів для оформлення веб-сторінок",
        ],
        correct: 3,
    },
    {
        question: " Для чого в CSS використовується властивість font-family? ",
        options: [
            "Щоб змінити розмір тексту",
            "Щоб змінити колір тексту",
            " Щоб вказати шрифт тексту",
            "Щоб зробити текст жирним",
        ],
        correct: 2,
    },
    {
        question: "Для чого в CSS використовується властивість text-decoration?",
        options: [
            "Для зміни шрифту тексту",
             "Для оформлення тексту (наприклад, підкреслення)",
            "Для зміни розміру тексту",
        "Для вирівнювання тексту",
        ],

        correct: 1,
    },
    {
        question: "Які основні види списків існують у CSS? ",
        options: [
            "Впорядковані та невпорядковані",
            "Таблиці та форми",
            "Параграфи та заголовки",
            "Списки та блоки",
        ],
        correct: 0,
    },
    {
        question: "Що таке стиль шрифту в CSS?",
        options: [
            "Розмір тексту",
            "Колір тексту",
            "Зовнішній вигляд та оформлення літер і символів",
            "Вирівнювання тексту",
        ],
        correct: 2,
    },
    {
        question: "Яка властивість CSS використовується для встановлення меж таблиці?",
        options: [
            "border",
            " margin",
            "padding",
            "outline",
        ],
        correct: 0,
    },
    {
        question: "Що таке синтаксис CSS?",
        options: [
            "Набір правил для опису візуального стилю веб-сторінок",
            "Мова програмування для створення серверів",
            "Фреймворк для роботи з базами даних",
            "Тип HTML-документу"
        ],
        correct: 0,
    },
    {
        question: "Для чого в CSS використовується правило !important?",
        options: [
            "Щоб видалити стилі елемента",
            "Щоб перевизначити всі інші правила стилізації",
            "Щоб підключити CSS-файл",
            "Щоб створити новий селектор",
        ],
        correct: 1,
    },
    {
        question: "Яка властивість CSS визначає, чи повинні межі таблиці згорнутися в одну?",
        options: [
            "border-collapse",
            "border-spacing",
            "table-layout",
            "width",
        ],
        correct: 0,
    }, 
  ]
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (index:number) => {
    if (index === questions[current].correct) {
      setScore((prev) => prev + 1);
    }  

    setCurrent((prev) => prev + 1);
  }
  const isFinished = current === questions.length

  return (
    <div className="TestCSS">
      <button className="back-btn" onClick={() => navigate("/")}>Back</button>

      {!isFinished ? (
        <div className="test-box">
          <h2>Питання {current + 1} / {questions.length}</h2>

          <h3>{questions[current].question}</h3>

          <div className="answers">
            {questions[current].options.map((option, index) => (
              <button
                key={index}
                className="answer-btn"
                onClick={() => handleAnswer(index)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        ) : (
        <div className="result-box">
          <h2>Тест завершено </h2>
            <p>Результат:{score} з {questions.length}</p>
         </div>
        )}
    </div>
  )
}
