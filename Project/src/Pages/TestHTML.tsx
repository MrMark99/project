import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss";
import "../styles/TestHTML.scss";

export default function TestHTML() {
    const navigate = useNavigate();

    const questions = [
        {
            question: "Що таке HTML?",
            options: [
                "Мова програмування",
                "Мова розмітки для створення веб-сторінок",
                "База даних",
                "Мова стилів",
            ],
            correct: 1,
        },
        {
            question: "Для чого використовується тег <a> в HTML?",
            options: [
                "Щоб створювати таблиці",
                "Щоб створювати заголовки",
                "Щоб створювати посилання",
                "Щоб додавати зображення",
            ],
            correct: 2,
        },
        {
            question: "Для чого використовується тег <p> в HTML?",
            options: [
                "Для створення абзаців тексту",
                "Для вставки зображень",
                "Для створення списків",
                "Для вставки посилань",
            ],
            correct: 0,
        },
        {
            question: "Які основні види списків існують у HTML?",
            options: [
                "Впорядковані та невпорядковані",
                "Таблиці та форми",
                "Параграфи та заголовки",
                "Списки та блоки",
            ],
            correct: 0,
        },
        {
            question: "Що таке атрибут в HTML?",
            options: [
                "Властивість елемента, яка визначає його поведінку чи зовнішній вигляд",
                "Функція JavaScript",
                "Стиль CSS",
                "Тег документа",
            ],
            correct: 0,
        },
        {
            question: "Яка властивість HTML використовується для вставки зображення?",
            options: [
                "<img> та атрибут src",
                "<a> та атрибут href",
                "<table> та атрибут border",
                "<p> та атрибут style",
            ],
            correct: 0,
        },
        {
            question: "Що таке тег <div> в HTML?",
            options: [
                "Блоковий контейнер для групування елементів",
                "Тег для вставки зображень",
                "Тег для створення списків",
                "Тег для вставки посилань",
            ],
            correct: 0,
        },
        {
            question: "Що робить тег <h1>?",
            options: [
                "Створює найбільший заголовок сторінки",
                "Створює абзац тексту",
                "Вирівнює текст по центру",
                "Додає картинку",
            ],
            correct: 0,
        },
        {
            question: "Що робить тег <ul>?",
            options: [
                "Створює впорядкований список",
                "Створює невпорядкований список",
                "Створює таблицю",
                "Створює заголовок",
            ],
            correct: 1,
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
