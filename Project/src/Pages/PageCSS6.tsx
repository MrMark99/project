import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss"
import image70 from "../images/image70.png"
import image71 from "../images/image71.png"
import image72 from "../images/image72.png"
import image73 from "../images/image73.png"
import image74 from "../images/image74.png"

export default function PageCSS5() {
    const navigate = useNavigate();

    return (
        <div className={"PageCSS6"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <div className="intro2_3">
                    <h1>CSS Таблиці</h1><br/>
                </div>
                <br/>

                <h2>Межі таблиці</h2><br/>
                <p>Щоб вказати межі таблиці в CSS, використовуйте властивість <code
                    className="w3-codespan">&lt;border&gt;</code>.</p><br/>
                <p>В наведеному нижче прикладі вказана чорна межа для елементів <code
                    className="w3-codespan">&lt;table&gt;</code>, <code
                    className="w3-codespan">&lt;th&gt;</code> та <code className="w3-codespan">&lt;td&gt;</code>:</p>
                <br/>
                <table style={{border: "1px solid black", borderCollapse: "collapse", marginLeft: "530px", fontSize: "30px"}}>
                    <tr>
                        <th>Ім’я</th>
                        <th>Прізвище</th>
                    </tr>
                    <tr>
                        <td>Peter</td>
                        <td>Griffin</td>
                    </tr>
                    <tr>
                        <td>Ivan</td>
                        <td>Griffin</td>
                    </tr>
                </table>
                <br/>
                <h3>Приклад:</h3>
                <img src={image70} width="350"/><br/><br/>

                <h2>Таблиця на всю ширину</h2><br/>
                <p>В деяких випадках наведена вище таблиця може здатися маленькою. Якщо вам потрібна таблиця, яка має
                    заповнити весь екран (на всю ширину), додайте <code className="w3-codespan">&lt;width:
                        100%&gt;</code> до елементу <code className="w3-codespan">&lt;table&gt;</code>:</p><br/>
                <table style={{width: "100%", border: "1px solid black", borderCollapse: "collapse", fontSize: "30px"}}>
                    <tr>
                        <th>Ім’я</th>
                        <th>Прізвище</th>
                    </tr>
                    <tr>
                        <td>Peter</td>
                        <td>Griffin</td>
                    </tr>
                    <tr>
                        <td>Ivan</td>
                        <td>Griffin</td>
                    </tr>
                </table>
                <br/>
                <h3>Приклад:</h3>
                <img src={image71} width="350"/><br/><br/>


                <h2>Згорнути межі таблиці</h2><br/>
                <p>Властивість <code className="w3-codespan">&lt;border-collapse&gt;</code> визначає, чи повинні межі
                    таблиці згортатися в одну межу:</p><br/>
                <table style={{width: "100%", border: "1px solid black", borderCollapse: "collapse", fontSize: "30px"}}>
                    <tr>
                        <th>Ім’я</th>
                        <th>Прізвище</th>
                    </tr>
                    <tr>
                        <td>Peter</td>
                        <td>Griffin</td>
                    </tr>
                    <tr>
                        <td>Ivan</td>
                        <td>Griffin</td>
                    </tr>
                </table>
                <br/>
                <h3>Приклад:</h3>
                <img src={image72} width="350"/><br/><br/>
                <p>Якщо вам потрібна лише межа навколо таблиці, вкажіть лише властивість border для <code
                    className="w3-codespan">&lt;table&gt;</code>:</p><br/>
                <img src={image73} width="1200"/>
                <h3>Приклад:</h3>
                <img src={image74} width="350"/><br/><br/>
            </div>
        </div>
    );
}
