import {useNavigate} from "react-router-dom";
import "../styles/PageHTML7.scss"
import "../styles/ForAll.scss"
import image37 from "../images/image37.png";
import image38 from "../images/image38.png";
import image39 from "../images/image39.png";

export default function PageHTML7() {
    const navigate = useNavigate();
    return (
        <div className={"PageHTML7"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1"><strong>Теги коментарів</strong> використовуються для вставки коментарів у
                    вихідний
                    HTML код.</p>
                <h2>HTML Теги коментарів</h2>
                <p>Ви можете додавати коментарі на своїй HTML сторінці, використовуючи наступний синтаксис:</p>
                <div className="image37">
                    <img src={image37} width="600"/>
                </div>
                <p>Зверніть увагу, що у відкриваючому тезі є знак оклику (!), а у закриваючому - його немає.</p>
                <p>За допомогою коментарів ви можете розміщувати повідомлення і нагадування у своєму HTML коді:</p>
                <div className="image38">
                    <img src={image38} width="600"/>
                </div>
                <p>Коментарі також відмінно підходять для налагодження HTML, тому що ви можете закоментувати рядки HTML
                    коду, по одному, для пошуку помилок:</p>
                <div className="image39">
                    <img src={image39} width="600"/>
                </div>
            </div>
        </div>
    )
}