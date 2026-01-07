import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.scss";
import SignUp from "../components/SignUp";

export default function Home() {
    const navigate = useNavigate();
    const [openLeft, setOpenLeft] = useState(false);
    const closeLeft = useRef<number | null>(null);
    const [openRight, setOpenRight] = useState(false);
    const closeRight = useRef<number | null>(null);

    const handleEnterLeft = () => {
        if (closeLeft.current) clearTimeout(closeLeft.current);
        setOpenLeft(true);
    };
    const handleLeaveLeft = () => {
        closeLeft.current = window.setTimeout(() => setOpenLeft(false), 70);
    };

    const handleEnterRight = () => {
        if (closeRight.current) clearTimeout(closeRight.current);
        setOpenRight(true);
    };
    const handleLeaveRight = () => {
        closeRight.current = window.setTimeout(() => setOpenRight(false), 70);
    };
    const htmlbtns = [
        { label: "Редактори", path: "/pageHTML1" },
        { label: "Основні приклади", path: "/pageHTML2" },
        { label: "Елементи", path: "/pageHTML3" },
        { label: "Атрибути", path: "/pageHTML4" },
        { label: "Списки", path: "/pageHTML5" },
        { label: "Форматування", path: "/pageHTML6" },
        { label: "Коментарі", path: "/pageHTML7" },
        { label: "Div", path: "/pageHTML8" },
        { label: "ID", path: "/pageHTML9" },
        { label: "Класи", path: "/pageHTML10" },
        { label: "Пройти Тест", path: "/TestHTML" }
    ];

    const cssbtns = [
        { label: "Синтаксис", path: "/pageCSS1" },
        { label: "Сімейство шрифту", path: "/pageCSS2" },
        { label: "Стиль шрифту", path: "/pageCSS3"  },
        { label: "Розмір шрифту", path: "/pageCSS4" },
        { label: "Посилання", path: "/pageCSS5" },
        { label: "Таблиці", path: "/pageCSS6" },
        { label: "Розмір таблиці", path: "/pageCSS7" },
        { label: "Списки", path: "/pageCSS8" },
        { label: "Правило !important", path: "/pageCSS9" },
        { label: "Пройти Тест", path: "/TestCSS" }
    ];


    return (
        <div className="home-content">
            <h1>Навчись створювати сайти з нуля</h1>
            <p className="home-subtitle">HTML та CSS — просто, зрозуміло і без зайвої теорії</p>

            <div className="home-card">
                <p>Цей сайт створений для новачків, які тільки починають
                    шлях у веб-розробці. Тут усе пояснюється простими словами,
                    з прикладами та практикою.</p>
            </div>

            <div className="home-features">
                {/* HTML */}
                <div className="feature">
                    <h3>HTML</h3>
                    <p>Дізнаєшся, як створюється структура сторінки</p>

                    <div
                        className="menu-wrapper"
                        onMouseEnter={handleEnterLeft}
                        onMouseLeave={handleLeaveLeft}
                    >
                        <button className="menu-button">HTML</button>
                        {openLeft && (
                            <div className="dropdown-left">
                                {htmlbtns.map(item => (
                                    <button
                                        key={item.path}
                                        className="dropdown-option"
                                        onClick={() => navigate(item.path)}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                {/* CSS */}
                <div className="feature">
                    <h3>CSS</h3>
                    <p>Навчишся робити дизайн, кольори та анімації</p>

                    <div
                        className="menu-wrapper2"
                        onMouseEnter={handleEnterRight}
                        onMouseLeave={handleLeaveRight}
                    >
                        <button className="menu-button2">CSS</button>
                        {openRight && (
                            <div className="dropdown-right">
                                {cssbtns.map(item => (
                                    <button
                                        key={item.path}
                                        className="dropdown-option2"
                                        onClick={() => navigate(item.path)}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div >

            {/* Як проходить навчання */}
            <div className="learning-process">

                <h2>Як проходить навчання</h2>

                <div className="process-grid">
                    <div className="process-card">
                        <span className="step-number">1</span>
                        <h3>Пояснення теми</h3>

                        <p>На кожній сторінці є коротке пояснення теми
                            простими словами без складної теорії.</p>
                    </div>

                    <div className="process-card">
                        <span className="step-number">2</span>
                        <h3>Приклад коду</h3>

                        <p>Показується готовий HTML або CSS код,
                            який можна скопіювати і розібрати.</p>
                    </div>

                    <div className="process-card">
                        <span className="step-number">3</span>
                        <h3>Написання коду</h3>

                        <p>Ти пишеш код у Блокноті або іншому
                            текстовому редакторі.</p>
                    </div>

                    <div className="process-card">
                        <span className="step-number">4</span>
                        <h3>Перегляд результату</h3>

                        <p>Зберігаєш файл і відкриваєш його в браузері,
                            щоб побачити результат.</p>
                    </div>
                </div>
            </div>
            <div className="signup">
                <SignUp />
            </div>
        </div>

    );

}
