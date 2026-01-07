import { useNavigate } from "react-router-dom";
import "../styles/PageHTML1.scss"
import "../styles/ForAll.scss"
import image1 from "../images/image1.png"
import image2 from "../images/image2.png"
import image3 from "../images/image3.png"
import image4 from "../images/image4.png"


export default function PageHTML1() {
    const navigate = useNavigate();


    return (
        <div className={"PageHTML1"}>
            <button className={"back-btn"} onClick={() => navigate("/")}>Back</button>
            <div className={"page-container"}>
                <p className="intro1"><strong>Простий текстовий редактор</strong> - це все, що вам потрібно, щоб <strong>вивчити
                    HTML</strong>.</p>
                <div className="intro2">
                    <h2>Писати HTML, використовуючи Блокнот або TextEdit</h2>
                    <p>Писати <strong>HTML</strong> код можна, використовуючи стандартні
                        програми <strong>Блокнот</strong> (на Windows) та <strong>TextEdit</strong> (на MacOS). Але
                        зараз
                        існує досить велика кількість різних професійних редакторів коду, за допомогою яких можна
                        писати <strong>HTML</strong>-код. Хоча для вивчення мови <strong>HTML</strong> рекомендується
                        спочатку писати код як-раз за допомогою простих текстових редакторів -
                        стандартних <strong>Блокнота</strong> або <strong>TextEdit</strong>. А навчившись писати
                        простий <strong>HTML</strong> код, потім перейти до більш професійних редакторів або IDE.</p>
                    <p>Виконайте чотири кроки нижче, щоб створити свою першу вебсторінку за
                        допомогою <strong>Блокноту</strong> або <strong>TextEdit</strong>.</p>
                </div>
                <h3>Крок 1: Відкрити Блокнот (на Windows)</h3>
                <p><b>Windows 8 або більш пізні версії</b>:</p>
                <p>Відкрийте початкове меню (символ вікна зліва внизу на екрані). Оберіть
                    програму <strong>Блокнот</strong>.
                </p>
                <h3>Крок 2. Напишіть HTML код</h3>
                <p>Перепишіть даний <strong>HTML</strong>-код в <strong>Блокнот</strong>:</p>
                <img src={image1} width="900"/>
                <img src={image2} width="500"/>
                <h3>Крок 3: Збережіть HTML сторінку</h3>
                <p>Збережіть файл на вашому комп’ютері. Оберіть <strong>Файл &gt; Зберегти як</strong> в меню Блокноту.
                </p>
                <p>Дайте ім’я файлу <strong>"index.html"</strong> та встановіть кодування <strong>UTF-8</strong> (яке є
                    найкращим кодуванням для HTML файлів).</p>
                <img src={image3} width="500"/>
                <h3>Крок 4. Відкрийте і перегляньте створену HTML-сторінку в браузері</h3>
                <p>Відкрийте збережений HTML файл в браузері (двічі кликніть файл або клацніть правою кнопкою миші - і
                    оберіть "Відкрити за допомогою").</p>
                <p>Результат матиме вигляд приблизно такий:</p>
                <img src={image4} width="500"/>
            </div>
        </div>
    );
}
