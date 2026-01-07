import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss"
import image65 from "../images/image65.png";
import image66 from "../images/image66.png";
import image67 from "../images/image67.png";
import image68 from "../images/image68.png";
import image69 from "../images/image69.png";

export default function PageCSS5() {
    const navigate = useNavigate();

    return (
        <div className={"PageCSS5"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <div className="intro2_3">
                    <h1>CSS Посилання</h1><br/>
                </div>
                <br/>

                <h2>Стилізація посилань</h2><br/>
                <p>Посилання можуть бути оформлені за допомогою будь-якої CSS-властивості (наприклад, <code
                    className="w3-codespan">&lt;color&gt;</code>, <code
                    className="w3-codespan">&lt;font-family&gt;</code>, <code
                    className="w3-codespan">&lt;background&gt;</code> і т.д.).</p><br/>
                <h3>Приклад:</h3>
                <img src={image65} width="250"/><br/><br/>
                <p>Крім того, посилання можуть бути оформлені по-різному в залежності від того, в якому стані вони
                    знаходяться.</p><br/>
                <p><strong>Чотири стани посилань:</strong></p><br/>
                <div style={{maxWidth: "700px", margin: "0 auto", lineHeight: "1.2"}}>
                    <p><code className="w3-codespan">&lt;a:hover&gt;</code> - посилання, коли користувач наводить на
                        нього курсор миші</p>
                    <p><code className="w3-codespan">&lt;a:active&gt;</code> - посилання в той момент, коли воно
                        натиснуте (активне)</p>
                    <p><code className="w3-codespan">&lt;a:visited&gt;</code> - посилання, яке вже відвідав користувач
                    </p>
                    <p><code className="w3-codespan">&lt;a:link&gt;</code> - звичайне, не відвідуване посилання</p>
                </div>
                <br/>
                <h3>Приклад:</h3>
                <img src={image66} width="350"/><br/><br/>
                <p><strong>При налаштуванні стилю для кількох станів посилань існують деякі правила порядку:</strong>
                </p><br/>
                <div style={{maxWidth: "700px", margin: "0 auto", lineHeight: "1.2"}}>
                    <p>a:hover ПОВИНЕН слідувати після a:link та a:visited</p>
                    <p>a:active ПОВИНЕН слідувати після a:hover</p>
                </div>
                <br/>

                <h2>Text Decoration - Оформлення тексту</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;text-decoration&gt;</code> в основному використовується
                    для видалення підкреслень із посилань:</p><br/>
                <h3>Приклад:</h3>
                <img src={image67} width="350"/><br/><br/>

                <h2>Background Color - Колір фону</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;background-color&gt;</code> може бути використано для
                    визначення кольору фону для посилань:</p><br/>
                <h3>Приклад:</h3>
                <img src={image68} width="350"/><br/><br/>

                <h2>Кнопки-посилання</h2><br/>
                <p>Цей приклад демонструє більш складний приклад, де об’єднуються кілька властивостей CSS для
                    відображення посилань у вигляді блоків / кнопок:</p><br/>
                <h3>Приклад:</h3>
                <img src={image69} width="350"/><br/><br/>
            </div>
        </div>
    );
}
