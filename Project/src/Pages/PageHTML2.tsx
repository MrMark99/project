import { useNavigate } from "react-router-dom";
import "../styles/PageHTML2.scss"
import "../styles/ForAll.scss"
import image5 from "../images/image5.png";
import image6 from "../images/image6.png";
import image7 from "../images/image7.png";
import image8 from "../images/image8.png";
import image9 from "../images/image9.png";
import image10 from "../images/image10.png";
import image11 from "../images/image11.png";

export default function PageHTML2() {
    const navigate = useNavigate();

    return (
        <div  className={"PageHTML2"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1">У цьому розділі ми покажемо деякі основні приклади HTML. Не хвилюйтесь, якщо в цих
                    прикладах використовуються <strong>теги</strong>, яких ви ще не вивчали.</p>
                <p className="intro2">Про них ви дізнаєтесь в наступних розділах.</p>
                <h2>HTML Документи</h2>
                <p>Всі <strong>HTML документи</strong> мають починатися з оголошення типу документа: <code
                    className="w3-codespan">&lt;!DOCTYPE html&gt;</code>.</p>
                <p>Сам HTML документ починається тегом <code className="w3-codespan">&lt;html&gt;</code> и закінчується
                    тегом <code className="w3-codespan">&lt;/html&gt;</code>.</p>
                <p>Видима частина HTML документа знаходиться поміж тегами <code
                    className="w3-codespan">&lt;body&gt;</code> та <code className="w3-codespan">&lt;/body&gt;</code>.
                </p>
                <div className="image5">
                    <img src={image5} width="700"/>
                </div>
                <h2>HTML Заголовки</h2>
                <p><strong>HTML заголовки</strong> визначаються за допомогою тегів від <code
                    className="w3-codespan">&lt;h1&gt;</code> до <code className="w3-codespan">&lt;h6&gt;</code>.</p>
                <p>Тегом <code className="w3-codespan">&lt;h1&gt;</code> визначаються найбільш важливі заголовки.
                    Тегом <code className="w3-codespan">&lt;h6&gt;</code> визначаються найменш важливі заголовки:</p>
                <div className="image6">
                    <img src={image6} width="700"/>
                </div>
                <h2>HTML Параграфи</h2>
                <p><strong>HTML параграфи</strong> визначаються за допомогою тега <code
                    className="w3-codespan">&lt;p&gt;</code>:</p>
                <div className="image7">
                    <img src={image7} width="700"/>
                </div>
                <h2>HTML Посилання</h2>
                <p><strong>HTML посилання</strong> визначаються за допомогою тега <code
                    className="w3-codespan">&lt;a&gt;</code>:
                </p>
                <div className="image8">
                    <img src={image8} width="700"/>
                </div>
                <p>Призначення посилання вказується в атрибуті <code className="w3-codespan">href</code>.</p>
                <p><strong>Атрибути використовуються для надання додаткової інформації про елементи HTML</strong>.</p>
                <p>Детальніше про атрибути ви дізнаєтеся в наступному розділі.</p>
                <h2>HTML Зобрадення</h2>
                <p><strong>HTML зображення</strong> визначаються за допомогою тега <code
                    className="w3-codespan">&lt;img&gt;</code>.</p>
                <p>Початковий файл <code className="w3-codespan">src</code>, альтернативний текст <code
                    className="w3-codespan">alt</code>, ширина <code className="w3-codespan">width</code> і висота <code
                    className="w3-codespan">height</code> надаються в якості атрибутів:</p>
                <div className="image9">
                    <img src={image9} width="700"/>
                </div>
                <h2>HTML Кнопки</h2>
                <p><strong>HTML кнопки</strong> визначаються за допомогою тега <code
                    className="w3-codespan">&lt;button&gt;</code>:
                </p>
                <div className="image10">
                    <img src={image10} width="700"/>
                </div>
                <h2>HTML Списки</h2>
                <p><strong>HTML списки</strong> визначаються за допомогою тегів <code
                    className="w3-codespan">&lt;ul&gt;</code> (невпорядкований / маркований список) або <code
                    className="w3-codespan">&lt;ol&gt;</code> (упорядкований / нумерований список), з подальшими
                    тегами <code className="w3-codespan">&lt;li&gt;</code> (пункти списку):</p>
                <div className="image11">
                    <img src={image11} width="700"/>
                </div>
            </div>
        </div>
    );
}
