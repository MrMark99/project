import { useNavigate } from "react-router-dom";
import "../styles/ForAll.scss"
import image75 from "../images/image75.png"
import image76 from "../images/image76.png"

export default function PageCSS5() {
    const navigate = useNavigate();

    return (
        <div className={"PageCSS7"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <div className="intro2_3">
                    <h1>CSS Розмір таблиці</h1><br/>
                </div>
                <br/>

                <h2>Ширина та висота таблиці</h2><br/>
                <p>Ширина та висота таблиці визначаються властивостями <code
                    className="w3-codespan">&lt;width&gt;</code> та <code className="w3-codespan">&lt;height&gt;</code>.
                </p><br/>
                <p>В наведеному нижче прикладі ширина таблиці встановлюється рівною 100%, а висота елементів <code
                    className="w3-codespan">&lt;th&gt;</code> до 70px:</p><br/>
                <table style={{border: "1px solid black", borderCollapse: "collapse", fontSize: "30px", marginLeft: "430px"}}>
                    <tr>
                        <th>Имя</th>
                        <th>Фамилия</th>
                        <th>Заработок</th>
                    </tr>
                    <tr>
                        <td>Peter</td>
                        <td>Griffin</td>
                        <td>$100</td>
                    </tr>
                    <tr>
                        <td>Lois</td>
                        <td>Griffin</td>
                        <td>$150</td>
                    </tr>
                    <tr>
                        <td>Joe</td>
                        <td>Swanson</td>
                        <td>$300</td>
                    </tr>
                    <tr>
                        <td>Cleveland</td>
                        <td>Brown</td>
                        <td>$250</td>
                    </tr>
                </table>
                <br/>
                <h3>Приклад:</h3>
                <img src={image75} width="350"/><br/><br/>
                <p>Щоб створити таблицю, яка займає лише половину сторінки, використовуйте <code
                    className="w3-codespan">&lt;width: 50%&gt;</code>:</p><br/>
                <h3>Приклад:</h3>
                <img src={image76} width="350"/><br/><br/>
            </div>
        </div>
    );
}
