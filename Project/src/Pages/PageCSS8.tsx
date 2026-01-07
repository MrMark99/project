import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss"
import image77 from "../images/image77.png"
import image78 from "../images/image78.png"
import image79 from "../images/image79.png"
import image80 from "../images/image80.png"

export default function PageCSS5() {
    const navigate = useNavigate();

    return (
        <div className={"PageCSS8"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <div className="intro2_3">
                    <h1>CSS Списки</h1><br/>
                </div>
                <br/>

                <div className="lists"  style={{borderCollapse: "collapse", fontSize: "20px"}}>
                    <div>
                        <h2>Невпорядковані списки:</h2>

                        <ul className="circle">
                            <li>Coffee</li>
                            <li>Tea</li>
                            <li>Coca Cola</li>
                        </ul>

                        <ul className="square">
                            <li>Coffee</li>
                            <li>Tea</li>
                            <li>Coca Cola</li>
                        </ul>
                    </div>

                    <div>
                        <h2>Впорядковані списки:</h2>

                        <ol className="decimal">
                            <li>Coffee</li>
                            <li>Tea</li>
                            <li>Coca Cola</li>
                        </ol>

                        <ol className="roman">
                            <li>Coffee</li>
                            <li>Tea</li>
                            <li>Coca Cola</li>
                        </ol>
                    </div>
                </div>

                <h2>HTML-списки та CSS-властивості списків</h2><br/>
                <p>В HTML є два основних типи списків:</p><br/>
                <div style={{maxWidth: "700px", margin: "0 auto", lineHeight: "1.2"}}>
                    <p>невпорядковані списки (<code className="w3-codespan">&lt;ul&gt;</code>) - елементи списку
                        помічені маркерами</p>
                    <p>впорядковані списки (<code className="w3-codespan">&lt;ol&gt;</code>) - елементи списку помічені
                        цифрами або буквами</p>
                </div>
                <br/>
                <p>Властивості CSS списку дозволяють вам:</p><br/>
                <div style={{maxWidth: "700px", margin: "0 auto", lineHeight: "1.2"}}>
                    <p>Встановити різні маркери елементів списку для невпорядкованих списків</p>
                    <p>Встановити різні маркери елементів списку для впорядкованих списків</p>
                    <p>Встановити зображення як маркер елемента списку</p>
                    <p>Додати кольори фону в списки та елементи списку</p>
                </div>
                <br/>

                <h2>Різні маркери списку</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;list-style-type&gt;</code> визначає тип маркера
                    елемента списку.</p><br/>
                <p>В наступному прикладі показані деякі з доступних маркерів елементів списку:</p><br/>
                <h3>Приклад:</h3>
                <img src={image77} width="400"/><br/><br/>

                <h2>Зображення як маркер елемента списку</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;list-style-image&gt;</code> визначає зображення як
                    маркер елемента списку:</p><br/>
                <h3>Приклад:</h3>
                <img src={image78} width="450"/><br/><br/>

                <h2>Видалити налаштування за замовчуванням</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;list-style-type:none&gt;</code> також може бути
                    використано для видалення міток/маркерів. Зверніть увагу, що в списку також є поля за замовчуванням
                    та відступи. Щоб видалити їх, додайте <code className="w3-codespan">&lt;margin:0&gt;</code> та <code
                        className="w3-codespan">&lt;padding:0&gt;</code> до <code
                        className="w3-codespan">&lt;ul&gt;</code> або <code className="w3-codespan">&lt;ol&gt;</code>:
                </p><br/>
                <h3>Приклад:</h3>
                <img src={image79} width="450"/><br/><br/>

                <h2>Список - Скорочена властивість</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;list-style&gt;</code> є скороченою властивістю.
                    Використовується для встановлення всіх властивостей списку в одній об’яві:</p><br/>
                <h3>Приклад:</h3>
                <img src={image80} width="450"/><br/><br/>
                <p>При використанні скороченої властивості порядок значень властивостей:</p><br/>
                <div style={{maxWidth: "700px", margin: "0 auto", lineHeight: "1.2"}}>
                    <p><code className="w3-codespan">&lt;list-style-type&gt;</code> (якщо вказано list-style-image,
                        значення цієї властивості буде відображатися, якщо зображення з якоїсь причини не може бути
                        відображено)</p>
                    <p><code className="w3-codespan">&lt;list-style-position&gt;</code> (визначає, чи повинні маркери
                        елементів списку з’являтися всередині або поза потоком контенту)</p>
                    <p><code className="w3-codespan">&lt;list-style-image&gt;</code> (визначає зображення як маркер
                        елемента списку)</p>
                </div>
                <br/>
                <p>Якщо одні зі значень властивості вище відсутнє, буде вставлено значення за замовчуванням для
                    відсутньої властивості, якщо вона є.</p>
            </div>
        </div>
    );
}
