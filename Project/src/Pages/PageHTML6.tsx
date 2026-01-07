import {useNavigate} from "react-router-dom";
import "../styles/PageHTML6.scss"
import "../styles/ForAll.scss"
import image34 from "../images/image34.png";
import image35 from "../images/image35.png";
import image36 from "../images/image36.png";


export default function PageHTML6() {
    const navigate = useNavigate();
    return (
        <div className={"PageHTML6"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1"><strong>Посилання</strong> знаходяться майже на всіх вебсторінках. Посилання
                    дозволяють користувачам переходити від сторінки до сторінки по всьому сайту або перейти на інший
                    сайт.</p>
                <h2>HTML Посилання - Гіперпосилання</h2>
                <p><strong>HTML посилання</strong> - це <strong>гіперпосилання</strong>.</p>
                <p>Ви можете натиснути на посилання і перейти до іншого документу.</p>
                <p>При наведенні миші на посилання стрілка миші перетвориться в маленьку стрілку.</p>
                <h2>HTML Посилання - Синтаксис</h2>
                <p>Гіперпосилання визначаються за допомогою HTML тега <code
                    className="w3-codespan">&lt;a&gt;</code> (від слова <strong>anchor</strong> - <em>якір</em>):</p>
                <div className="image34">
                    <img src={image34} width="700"/>
                </div>
                <div className="image35">
                    <img src={image35} width="900"/>
                </div>
                <p>Атрибут <code className="w3-codespan">href</code> вказує адресу призначення посилання (<a
                    href="https://youtu.be/xvFZjo5PgG0?si=ZTPh3nV1ZuRPw3m6">Натисни на мене</a>).</p>
                <p>Натиснувши на текст посилання, вас відправить за вказаною адресою.</p>
                <h2>Локальні посилання</h2>
                <p>У наведеному вище прикладі використовується абсолютний URL (повна вебадреса).</p>
                <p>Локальне посилання (посилання на той самий веб-сайт) вказується з відносним URL (без
                    https://www....).</p>
                <div className="image36">
                    <img src={image36} width="700"/>
                </div>
                <h2>HTML Кольори посилань</h2>
                <p>За замовчуванням посилання буде виглядати так (у всіх браузерах):</p>
                <ul>
                    <li>
                        <span className={"txt1"}>Невідвідуване посилання</span> - підкреслене
                        і синім кольором
                    </li>
                    <li>
                        <span className={"txt2"}>Відвідуване посилання</span> - підкреслене
                        і фіолетовим кольором
                    </li>
                    <li>
                        <span className={"txt3"}>Активне посилання</span> - підкреслене і
                        червоним кольором
                    </li>
                </ul>
                <p>Ви можете змінити кольори за замовчуванням, використовуючи CSS:</p>

            </div>
        </div>
    )
}