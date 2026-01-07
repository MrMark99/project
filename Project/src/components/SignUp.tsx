import { useState } from "react";
import "../styles/Signup.scss";
import type {UserData} from "../types/UserTypes.ts";
import { useAppStore } from "../store/storeSignUpForm.ts";

export default function SignUp() {
    const users = useAppStore(state => state.users);
    const setUsers = useAppStore(state => state.setUsers);
    const loggedInUser = useAppStore(state => state.loggedInUser);
    const setLoggedInUser = useAppStore(state => state.setLoggedInUser);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [message, setMessage] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = () => {
        if (!username || !password) return;

        if (mode === "signup") {
            if (users.has(username)) {
                setMessage("Користувач вже існує!");
            } else {
                const newUser: UserData = { username, password, testModeHTML: null, testModeCSS: null };
                const updatedUsers = new Map(users);
                updatedUsers.set(username, newUser);
                setUsers(updatedUsers);
                setMode("login");
            }
        } else {
            const user = users.get(username);
            if (user && user.password === password) {
                setLoggedInUser(user);
                setIsOpen(false);
            } else {
                setMessage("Неправильний логін або пароль");
            }
        }

        setUsername("");
        setPassword("");
    };

    return (
        <>
            <button
                className={"btn-signup"}
                onClick={() => {
                    if (loggedInUser) {
                        setLoggedInUser(null);
                    } else {
                        setMode("signup");
                        setIsOpen(true);
                    }
                }}
            >
                {loggedInUser ? "Sign Out" : "Sign Up"}
            </button>

            {isOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h1 className={"text"}>{mode === "login" ? "Log In" : "Sign Up"}</h1>
                        <p className={"msg"}>{message}</p>
                        <input
                            className={"input-name"}
                            placeholder="UserName"
                            value={username}
                            onChange={e => {
                                setUsername(e.target.value);
                                setMessage("");
                            }}
                            onKeyDown={e => {
                                if (e.key === "Enter") handleSubmit();
                            }}
                        />
                        <input
                            className={"input-password"}
                            placeholder="Password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            onKeyDown={e => {
                                if (e.key === "Enter") handleSubmit();
                            }}
                        />

                        <button className={"btn-Submit"} onClick={handleSubmit}>Submit</button>
                        <button
                            className={"switch-signup-login"}
                            onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage("") }}
                        >
                            {mode === "login" ? "Sign Up" : "Log In"}
                        </button>
                    </div>
                    <button className={"btn-close"} onClick={() => { setIsOpen(false); setMessage("") }}>❌</button>
                </div>
            )}
        </>
    );
}
