import { useNavigate } from "react-router-dom";
import "../styles/PageHTML3.scss"
import "../styles/ForAll.scss"
import image12 from "../images/image12.png";
import image13 from "../images/image13.png";

export default function PageHTML3() {
    const navigate = useNavigate();

    return (
        <div className={"PageHTML3"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1"><strong>HTML-елемент</strong> визначається початковим тегом, деяким вмістом і
                    кінцевим тегом.</p>
                <h2>HTML Елементи вебсторінки</h2>
                <p><strong>HTML елемент</strong> зазвичай складається із тегу <strong>початкового</strong> і
                    тегу <strong>кінцевого</strong>, а зміст вставляється поміж ними:</p>
                <div>
                <span className="tagnamecolor"><span className="tagcolor">&lt;</span>tagname<span
                    className="tagcolor">&gt;</span></span>Зміст розміщується тут...<span
                    className="tagnamecolor"><span className="tagcolor">&lt;</span>/tagname<span
                    className="tagcolor">&gt;</span></span>
                </div>
                <p><strong>HTML елемент</strong> - це все від початкового тегу до кінцевого тегу:</p>
                <div>
                    <span className="tagcolor">&lt;</span>
                    <span className="tagnamecolor">p</span>
                    <span className="tagcolor">&gt;</span>Мій перший параграф.<span className="tagnamecolor">
                    <span className="tagcolor">&lt;</span>/p<span className="tagcolor">&gt;</span></span>
                </div>
                <table className="w3-table-all">
                    <tbody>
                    <tr>
                        <th>Початковий тег</th>
                        <th>Зміст елементу</th>
                        <th>Кінцевий тег</th>
                    </tr>
                    <tr className={"tr"}>
                        <td>&lt;h1&gt;</td>
                        <td>Мій перший заголовок</td>
                        <td>&lt;/h1&gt;</td>
                    </tr>
                    <tr>
                        <td>&lt;p&gt;</td>
                        <td>Мій перший параграф.</td>
                        <td>&lt;/p&gt;</td>
                    </tr>
                    <tr className={"tr"}>
                        <td>&lt;br&gt;</td>
                        <td>&nbsp;</td>
                        <td>&nbsp;</td>
                    </tr>
                    </tbody>
                </table>
                <h2>Порожні HTML елементи</h2>
                <p>HTML елементи без вмісту називаються <strong>порожніми елементами</strong>.</p>
                <p>Елемент <code className="w3-codespan">&lt;br&gt;</code> - це порожній елемент без закриваючого тегу
                    (тег <code className="w3-codespan">&lt;br&gt;</code> визначає обрив рядка):</p>
                <div className="image12">
                    <img src={image12} width="500"/>
                </div>
                <p>Порожні елементи можуть бути "закриті" у відкриваючому тезі наступним чином: &lt;br /&gt;.</p>
                <p>HTML5 не вимагає закриття порожніх елементів. Але якщо вам потрібна більш сувора перевірка або якщо
                    ви хочете, щоб ваш документ читався XML-аналізаторами, ви повинні правильно закрити всі HTML
                    елементи.</p>
                <h2>Вкладені HTML елементи</h2>
                <p>HTML елементи можуть бути вкладеними (елементи можуть містити елементи).</p>
                <p>Всі документи HTML складаються з вкладених елементів HTML.</p>
                <p>Цей приклад містить чотири елементи HTML:</p>
                <div className="image13">
                    <img src={image13} width="700"/>
                </div>
            </div>
        </div>
    )
}
