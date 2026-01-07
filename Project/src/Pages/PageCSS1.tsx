import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss"
import image55 from "../images/image55.png";
import image56 from "../images/image56.png";


export default function PageCSS1() {
    const navigate = useNavigate();


    return (
        <div className={"PageCSS1"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className={"page-container"}>
                
                <div className="intro2_3">
                    <h1>CSS Синтаксис</h1><br />
                    <p> <strong>Синтаксис CSS</strong> — це набір правил для опису візуального стилю веб-сторінок (кольори, шрифти, розташування),
                        що розділяє дизайн від змісту (HTML); він складається із <strong>селекторів</strong>, які вказують на елементи,
                        та <strong>блоків декларацій</strong> (властивість: значення;)</p>
                </div><br />

                <h3>Набір правил CSS складається із селектора та блоку об’яви (декларації):</h3><br />
                <img src={image55} width="450"/>
                <div style={{ maxWidth: "630px", margin: "0 auto", textAlign: "left",}}> 
                    <p><strong>Селектор</strong> вказує на елемент HTML, який ви хочете стилізувати.</p>
                    <p><strong>Блок об’яв</strong> містить одну або кілька об’яв, розділених крапкою з комою.</p>
                    <p>Кожна об’ява включає назву <strong>CSS</strong>-властивості та значення, розділені двокрапкою.</p>
                    <p>Об’ява <strong>CSS</strong> завжди закінчюється крапкою з комою, а блоки об’яв беруться у фігурні дужки.</p><br />
                </div>
                

                <h3>Приклад:</h3>
                <p>В цьому прикладі всі <code className="w3-codespan">&lt;/p&gt;</code> елементи будуть вирівняні по центру з текстом червоного кольору:</p><br />
                <img src={image56} width="400" />

                <h4>Пояснення прикладу</h4>
                <p><code className="w3-codespan">&lt;/p&gt;</code> - це селектор у CSS (він вказує на елемент HTML, який потрібно стилізувати: </p>
                <p><code className="w3-codespan">&lt;color&gt;</code> - це властивість, а red (червоний колір) - це значення властивості</p>
                <p><code className="w3-codespan">&lt;text-align&gt;</code> - це властивість, а center (по центру) - це значення властивості</p>

            </div>
        </div>
    );
}

