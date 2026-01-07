import {useNavigate} from "react-router-dom";
import "../styles/PageHTML9.scss"
import "../styles/ForAll.scss"
import image49 from "../images/image49.png";
import image50 from "../images/image50.png";
import image51 from "../images/image51.png";
import image52 from "../images/image52.png";
import image53 from "../images/image53.png";
import image54 from "../images/image54.png";

export default function PageHTML9() {
    const navigate = useNavigate();
    return (
        <div className={"PageHTML9"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className="page-container">
                <p className="intro1">HTML атрибут <code className="w3-codespan">id</code> використовується для
                    вказівки <strong>унікального ідентифікатора</strong> HTML елемента.</p>
                <p className="intro1">У документі HTML не може бути більше одного елемента з однаковим ідентифікатором
                    (id).</p>
                <h2>Використання атрибута id</h2>
                <p>Атрибут <code className="w3-codespan">id</code> визначає унікальний ідентифікатор елемента HTML.
                    Значення атрибута <code className="w3-codespan">id</code> має бути унікальним в HTML документі.</p>
                <p>Атрибут <code className="w3-codespan">id</code> використовується для вказівки на конкретну декларацію
                    стилю в таблиці стилів. Він також використовується JavaScript для доступу та управління елементом із
                    зазначеним id.</p>
                <p>Синтаксис для id такий: напишіть хеш-символ (#), за яким слідує ім'я id. Потім визначте властивості
                    CSS у фігурних дужках {}.</p>
                <p>У наступному прикладі ми маємо елемент <code className="w3-codespan">&lt;h1&gt;</code> який вказує на
                    ім'я id "myHeader". Цей елемент <code className="w3-codespan">&lt;h1&gt;</code> буде стилізований
                    відповідно до визначення стилю <code className="w3-codespan">#myHeader</code> в head розділі:</p>
                <div className="image49">
                    <img src={image49} width="600"/>
                </div>
                <h2>Різниця між Class та ID</h2>
                <p>Ім'я класу може використовуватися декількома елементами HTML, тоді як ім'я id має використовуватися
                    лише одним елементом HTML на сторінці:</p>
                <div className="image50">
                    <img src={image50} width="600"/>
                </div>
                <h2>HTML Закладки з ID та посиланнями</h2>
                <p>Закладки HTML використовуються, щоб дозволити читачам переходити до певних частин вебсторінки.</p>
                <p>Закладки можуть бути корисними, якщо ваша сторінка дуже довга.</p>
                <p>Щоб використовувати закладку, спочатку потрібно створити її, а потім додати до неї посилання.</p>
                <p>Потім, коли натиснути посилання, сторінка прокрутиться до місця із закладкою.</p>
                <h2>Приклад</h2>
                <p>Спочатку створіть закладку з атрибутом <code className="w3-codespan">id</code>:</p>
                <div className="image51">
                    <img src={image51} width="600"/>
                </div>
                <p>Потім додайте посилання на закладку ("Перейти до розділу 4"), з тієї самої сторінки:</p>
                <div className="image52">
                    <img src={image52} width="600"/>
                </div>
                <p>Або додайте посилання на закладку ("Перейти до розділу 4"), з іншої сторінки:</p>
                <div className="image53">
                    <img src={image53} width="600"/>
                </div>
                <h2>Використання атрибута id в JavaScript</h2>
                <p>Атрибут <code className="w3-codespan">id</code> також може використовуватися JavaScript для виконання
                    деяких завдань для цього конкретного елемента.</p>
                <p>JavaScript може отримати доступ до елемента з певним id за допомогою методу <code
                    className="w3-codespan">getElementById()</code>:</p>
                <div className="image54">
                    <img src={image54} width="600"/>
                </div>
            </div>
        </div>
    )
}