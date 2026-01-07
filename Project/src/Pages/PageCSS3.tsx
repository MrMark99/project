import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss"
import image59 from "../images/image59.png";
import image60 from "../images/image60.png";
import image61 from "../images/image61.png";

export default function PageCSS3() {
    const navigate = useNavigate();

    return (
        <div className={"PageCSS3"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <div className="intro2_3">
                    <h1>Стиль шрифту</h1><br/>
                    <p><strong>Стиль шрифту</strong> – це зовнішній вигляд та оформлення літер і символів у тексті</p>
                </div>
                <br/>

                <h2>Font-Style - Стиль шрифту</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;font-style&gt;</code> в основному використовується для
                    визначення курсивного тексту.</p><br/>
                <p>Ця властивість має три значення:</p><br/>
                <div style={{maxWidth: "700px", margin: "0 auto", lineHeight: "1.2"}}>
                    <p><strong>oblique</strong> - текст "нахилений" (нахилений шрифт дуже схожий на курсив, але
                        підтримується меншою мірою) </p>
                    <p><strong>italic</strong> - текст відображається курсивом</p>
                    <p><strong>normal</strong> - текст відображається нормально</p>
                </div>
                <br/>
                <h3>Приклад:</h3>
                <img src={image59} width="350"/><br/><br/>

                <h2>Font-Weight - Товщина шрифту</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;font-weight&gt;</code> визначає товщину шрифту:</p>
                <br/>
                <h3>Приклад:</h3>
                <img src={image60} width="350"/><br/><br/>

                <h2>Font-Variant - Варіант шрифту</h2>
                <p>Властивість <code className="w3-codespan">&lt;font-variant&gt;</code> визначає, чи має текст
                    відображатися дрібним шрифтом.</p><br/>
                <p>В шрифті з маленькими заголовними літерами всі рядкові літери перетворюються в великі літери. Однак
                    перетворені великі літери відображаються меньшим<br/>
                    розміром шрифту, ніж початкові великі літери в тексті.</p><br/>
                <h3>Приклад:</h3>
                <img src={image61} width="350"/><br/><br/>
            </div>
        </div>
    );
}
