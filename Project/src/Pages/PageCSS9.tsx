import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss"
import image81 from "../images/image81.png";
import image82 from "../images/image82.png";
import image83 from "../images/image83.png";
import image84 from "../images/image84.png";
import image85 from "../images/image85.png";

export default function PageCSS5() {
    const navigate = useNavigate();

    return (
        <div className={"PageCSS9"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <div className="intro2_3">
                    <h1>CSS Правило !important</h1><br/>
                </div>
                <br/>

                <h2>Що таке !important?</h2><br/>
                <p>Правило <code className="w3-codespan">&lt;!important&gt;</code> в CSS використовується для надання
                    більшої важливості властивості / значенню, ніж зазвичай.</p><br/>
                <p>Фактично, якщо ви використовуєте правило <code className="w3-codespan">&lt;!important&gt;</code>,
                    воно перевизначить ВСІ попередні правила стилізації для конкретної властивості даного елементу!</p>
                <br/>
                <h3>Приклад:</h3>
                <img src={image81} width="350"/><br/><br/>
                <h3>Пояснення</h3><br/>
                <p>В наведеному вище прикладі всі три параграфа отримають червоний колір фону, хоча селектор
                    ідентифікатору і селектор класу мають більш високу специфічність.
                    Правило <code className="w3-codespan">&lt;!important&gt;</code> перевизначає властивість <code
                        className="w3-codespan">&lt;background-color&gt;</code> в обох випадках.</p><br/>

                <h2>Про важливість !important</h2><br/>
                <p>Єдиний спосіб перевизначити правило <code className="w3-codespan">&lt;!important&gt;</code> - це
                    увімкнути інше правило <code className="w3-codespan">&lt;!important&gt;</code> в оголошенні з тією ж
                    (або вище)
                    специфічністю початкового коду - і тут починається проблема! Це збиває CSS-код з пантелику, й
                    відлагодження буде складним, особливо, якщо у вас велика таблиця стилів!</p><br/>
                <h3>Приклад:</h3>
                <img src={image82} width="400"/><br/><br/>

                <h2>Можливе одне або два справедливих використання !important</h2><br/>
                <p>Один зі способів використання <code className="w3-codespan">&lt;!important&gt;</code> - це
                    перевизначення стилю, який неможливо змінити жодним іншим способом. Таке може бути, якщо ви працюєте
                    в системі управління контентом (CMS)
                    і не можете редагувати CSS-код. Потім ви можете встановити декілька користувальницьких стилів, щоб
                    перевизначити деякі стилі CMS.</p><br/>
                <p>Інший спосіб використання <code className="w3-codespan">&lt;!important&gt;</code> : наприклад, вам
                    потрібен особливий вигляд для всіх кнопок на сторінці. Тут кнопки мають сірий колір фону, білий
                    текст і деякі відступи та межі:</p><br/>
                <h3>Приклад:</h3>
                <img src={image83} width="350"/><br/><br/>

                <h2>Кнопки-посилання</h2><br/>
                <p>Цей приклад демонструє більш складний приклад, де об’єднуються кілька властивостей CSS для
                    відображення посилань у вигляді блоків / кнопок:</p><br/>
                <h3>Приклад:</h3>
                <img width="350"/><br/><br/>
                <p>Зовнішній вигляд кнопки може іноді змінюватись, якщо ми розмістимо її в інший елемент з більш високою
                    специфічністю, і властивості вступлять в конфлікт. Ось приклад цього:</p><br/>
                <h3>Приклад:</h3>
                <img src={image84} width="350"/><br/><br/>
                <p>Щоб "змусити" всі кнопки виглядіти однаково, не дивлячись ні на що, ми можемо додати правило
                    !important до властивостей кнопки, наприклад:</p><br/>
                <h3>Приклад:</h3>
                <img src={image85} width="380"/><br/><br/>
            </div>
        </div>
    );
}
