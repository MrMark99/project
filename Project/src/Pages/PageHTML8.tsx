import {useNavigate} from "react-router-dom";
import "../styles/PageHTML8.scss"
import "../styles/ForAll.scss"
import image40 from "../images/image40.png";
import image41 from "../images/image41.png";
import image42 from "../images/image42.png";
import image43 from "../images/image43.png";
import image44 from "../images/image44.png";
import image45 from "../images/image45.png";
import image46 from "../images/image46.png";
import image47 from "../images/image47.png";
import image48 from "../images/image48.png";

export default function PageHTML8() {
    const navigate = useNavigate();
    return (
        <div className={"PageHTML8"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1">Елемент <code className="w3-codespan">&lt;div&gt;</code> використовується як
                    контейнер для інших елементів HTML.</p>
                <h2>Елемент &lt;div&gt;</h2>
                <p>Елемент <code className="w3-codespan">&lt;div&gt;</code> за замовчуванням є блоковим елементом, що
                    означає, що він займає всю доступну ширину та має розриви рядків перед і після.</p>
                <div className="image40">
                    <img src={image40} width="600"/>
                </div>
                <div className="image41">
                    <img src={image41} width="600"/>
                </div>
                <p>Елемент <code className="w3-codespan">&lt;div&gt;</code> не має обов’язкових атрибутів, але
                    поширені <code className="w3-codespan">style</code>, <code
                        className="w3-codespan">class</code> та <code className="w3-codespan">id</code>.</p>
                <h2>Елемент &lt;div&gt; як контейнер</h2>
                <p>Елемент <code className="w3-codespan">&lt;div&gt;</code> часто використовується для групування
                    розділів вебсторінки.</p>
                <div className="image42">
                    <img src={image42} width="600"/>
                </div>
                <div className="image43">
                    <img src={image43} width="600"/>
                </div>
                <h2>Вирівнювання елемента &lt;div&gt; по центру</h2>
                <p>Якщо у вас є елемент <code className="w3-codespan">&lt;div&gt;</code> шириною не 100%, і ви хочете
                    вирівняти його по центру, установіть CSS властивість <code
                        className="w3-codespan">margin</code> на <code className="w3-codespan">auto</code>.</p>
                <div className="image44">
                    <img src={image44} width="450"/>
                </div>
                <div className="image45">
                    <img src={image45} width="300"/>
                </div>
                <h2>Кілька &lt;div&gt; елементів</h2>
                <p>Ви можете мати багато контейнерів <code className="w3-codespan">&lt;div&gt;</code> на одній сторінці.
                </p>
                <div className="image46">
                    <img src={image46} width="600"/>
                </div>
                <div className="image47">
                    <img src={image47} width="600"/>
                </div>
                <h2>Вирівнювання елементів &lt;div&gt; один біля одного</h2>
                <p>Під час створення вебсторінок ви часто бажаєте мати два чи більше елементів <code
                    className="w3-codespan">&lt;div&gt;</code> поруч, наприклад:</p>
                <div className="image48">
                    <img src={image48} width="800"/>
                </div>
            </div>
        </div>
    )
}