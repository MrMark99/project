import { useNavigate } from "react-router-dom";
import "../styles/PageHTML4.scss"
import "../styles/ForAll.scss"
import image14 from "../images/image14.png"
import image15 from "../images/image15.png"
import image16 from "../images/image16.png"
import image17 from "../images/image17.png"
import image18 from "../images/image18.png"
import image19 from "../images/image19.png"
import image20 from "../images/image20.png"

export default function PageHTML4() {
    const navigate = useNavigate();

    return (
        <div className={"PageHTML4"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1"><strong>HTML Атрибути</strong> надають додаткову інформацію про елементи HTML.</p>
                <h2>Атрибут href</h2>
                <p>HTML посилання визначаються за допомогою тега <code className="w3-codespan">&lt;a&gt;</code>. Адреса
                    посилання вказується в атрибуті <code className="w3-codespan">href</code>:</p>
                <div className="image14">
                    <img src={image14} width={450}/>
                </div>
                <h2>Атрибут src</h2>
                <p>HTML зображення визначаються за допомогою тега <code className="w3-codespan">&lt;img&gt;</code>.</p>
                <p>Ім'я файла джерела зображення вказується в атрибуті <code className="w3-codespan">src</code>:</p>
                <div className="image15">
                    <img src={image15} width={520}/>
                </div>
                <h2>Атрибути width (ширина) та height (висота)</h2>
                <p>&nbsp;HTML зображення також мають атрибути <code className="w3-codespan">width</code> (ширина)
                    та <code className="w3-codespan">height</code> (висота), які визначають ширину та висоту зображення:
                </p>
                <div className="image16">
                    <img src={image16} width={700}/>
                </div>
                <h2>Атрибут alt</h2>
                <p>Атрибут <code className="w3-codespan">alt</code> вказує альтернативний текст, який буде
                    використовуватись, якщо зображення не може бути відображене.</p>
                <p>Значення атрибута <code className="w3-codespan">alt</code> може бути прочитано програмами читання з
                    екрану (скрінрідерами). Таким чином, можна "прослуховувати" веб-сторінки, наприклад, людина з вадами
                    зору може "чути" елемент, тобто, буде знати, що зображено на картинці.</p>
                <div className="image17">
                    <img src={image17} width={700}/>
                </div>
                <h2>Атрибут style</h2>
                <p>Атрибут <code className="w3-codespan">style</code> використовується для вказівки стилю елемента,
                    такого як колір, шрифт, розмір і т.д.</p>
                <div className="image18">
                    <img src={image18} width={700}/>
                </div>
                <h2>Атрибут lang</h2>
                <p>Мова документу може бути оголошена в тезі <code className="w3-codespan">&lt;html&gt;</code>.</p>
                <p>Мова оголошується за допомогою атрибута <code className="w3-codespan">lang</code>.</p>
                <p>Оголошення мови важливо для додатків з розширеними можливостями (наприклад, засобів читання з екрану
                    - скрінрідерів) і пошукових систем:</p>
                <div className="image19">
                    <img src={image19} width={700}/>
                </div>
                <h2>Атрибут title</h2>
                <p>Тут атрибут <code className="w3-codespan">title</code> додається до елементу <code
                    className="w3-codespan">&lt;p&gt;</code>. Значення атрибута <code
                    className="w3-codespan">title</code> буде відображатися у вигляді підказки при наведенні миші на
                    параграф:</p>
                <div className="image20">
                    <img src={image20} width={700}/>
                </div>
            </div>
        </div>
    )
}
