import { useNavigate } from "react-router-dom";
import "../styles/PageHTML5.scss"
import "../styles/ForAll.scss"
import image21 from "../images/image21.png";
import image22 from "../images/image22.png";
import image23 from "../images/image23.png";
import image24 from "../images/image24.png";
import image25 from "../images/image25.png";
import image26 from "../images/image26.png";
import image27 from "../images/image27.png";
import image28 from "../images/image28.png";
import image29 from "../images/image29.png";
import image30 from "../images/image30.png";
import image31 from "../images/image31.png";
import image32 from "../images/image32.png";
import image33 from "../images/image33.png";

export default function PageHTML5() {
    const navigate = useNavigate();

    return (
        <div className={"PageHTML5"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1"><strong>HTML Списки</strong> дозволяють веб-розробникам групувати набір пов’язаних
                    елементів в списках.</p>
                <h2>Невпорядкований HTML Список</h2>
                <p>Невпорядкований (ненумерований) список починається з тега <code
                    className="w3-codespan"><a>&lt;ul&gt;</a></code>. Кожний елемент списку починається з тега <code
                    className="w3-codespan"><a>&lt;li&gt;</a></code>.</p>
                <p>Елементи списку будуть помічені маркерами (маленькі чорні кола) за замовчуванням:</p>
                <div className="image21">
                    <img src={image21} width="600"/>
                </div>
                <h2>Невпорядкований HTML Список - оберіть маркер елемента списка</h2>
                <p>CSS властивість <code className="w3-codespan">list-style-type</code> використовується для визначення
                    стиля маркера елемента списку:</p>
                <table className="w3-table-all">
                    <tbody>
                    <tr>
                        <th>Значення</th>
                        <th>Опис</th>
                    </tr>
                    <tr className={"tr"}>
                        <td>disc</td>
                        <td>Встановлює маркер елемента списка як маленьке чорне коло (за замовчуванням)</td>
                    </tr>
                    <tr>
                        <td>circle</td>
                        <td>Встановлює маркер елемента списка у вигляді маленького пустого кола</td>
                    </tr>
                    <tr className={"tr"}>
                        <td>square</td>
                        <td>Встановлює маркер елемента списка у вигляді квадрата</td>
                    </tr>
                    <tr>
                        <td>none</td>
                        <td>Елементи списка не будуть відмічені (маркери відсутні)</td>
                    </tr>
                    </tbody>
                </table>
                <p>Приклад - Disc</p>
                <div className="image22">
                    <img src={image22} width="600"/>
                </div>
                <p>Приклад - Circle</p>
                <div className="image23">
                    <img src={image23} width="600"/>
                </div>
                <p>Приклад - Square</p>
                <div className="image24">
                    <img src={image24} width="600"/>
                </div>
                <p>Приклад - None</p>
                <div className="image25">
                    <img src={image25} width="600"/>
                </div>
                <h2>Впорядкований HTML Список</h2>
                <p>Впорядкований (нумерований) список починається з тега <code className="w3-codespan"><a>&lt;ol&gt;</a></code>.
                    Кожний елемент списку починається з тега <code
                        className="w3-codespan"><a>&lt;li&gt;</a></code>.</p>
                <p>Елементи списку будуть помічені номерами за замовчуванням:</p>
                <div className="image26">
                    <img src={image26} width="600"/>
                </div>
                <h2>Впорядкований HTML Список - Атрибут Type</h2>
                <p>Атрибут <code className="w3-codespan">type</code> тега <code
                    className="w3-codespan"><a>&lt;ol&gt;</a></code> визначає тип маркера елемента списка:</p>
                <table className="w3-table-all">
                    <tbody>
                    <tr>
                        <th>Тип</th>
                        <th>Опис</th>
                    </tr>
                    <tr className={"tr"}>
                        <td>type="1"</td>
                        <td>Елементи списка будуть пронумеровані цифрами (за замовчуванням)</td>
                    </tr>
                    <tr>
                        <td>type="A"</td>
                        <td>Елементи списка будуть пронумеровані заглавними літерами</td>
                    </tr>
                    <tr className={"tr"}>
                        <td>type="a"</td>
                        <td>Елементи списка будуть пронумеровані рядковими літерами</td>
                    </tr>
                    <tr>
                        <td>type="I"</td>
                        <td>Елементи списка будуть пронумеровані великими римськими цифрами</td>
                    </tr>
                    <tr className={"tr"}>
                        <td>type="i"</td>
                        <td>Елементи списка будуть пронумеровані маленькими римськими цифрами</td>
                    </tr>
                    </tbody>
                </table>
                <p>Цифри:</p>
                <div className="image27">
                    <img src={image27} width="600"/>
                </div>
                <p>Заголовні (Титульні) літери:</p>
                <div className="image28">
                    <img src={image28} width="600"/>
                </div>
                <p>Рядкові літери:</p>
                <div className="image29">
                    <img src={image29} width="600"/>
                </div>
                <p>Великі римські цифри:</p>
                <div className="image30">
                    <img src={image30} width="600"/>
                </div>
                <p>Маленькі римські цифри:</p>
                <div className="image31">
                    <img src={image31} width="600"/>
                </div>
                <h2>HTML Списки опису</h2>
                <p>HTML також підтримує <strong>списки опису</strong>.</p>
                <p><strong>Список опису</strong> - це список термінів з описом кожного терміна.</p>
                <p>Тег <code className="w3-codespan"><a>&lt;dl&gt;</a></code> визначає список
                    опису, тег <code className="w3-codespan"><a>&lt;dt&gt;</a></code> визначає термін (ім’я), а
                    тег <code
                        className="w3-codespan"><a>&lt;dd&gt;</a></code> описує кожний
                    термін:</p>
                <div className="image32">
                    <img src={image32} width="600"/>
                </div>
                <h2>Вкладені HTML-списки</h2>
                <p>Список може бути вкладеним (списки всередині списків):</p>
                <div className="image33">
                    <img src={image33} width="600"/>
                </div>
            </div>
        </div>
    )
}
