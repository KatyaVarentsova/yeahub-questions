import logo from '../../assets/logo.svg'
import styles from './Header.module.css'

export const Header = () => {

    return (
        <header className={styles.header}>
            <img src={logo}></img>

            <nav className={styles.header__nav}>
                <ul className={styles.header__navList}>
                    <li className={styles.header__navListItem}><a className={styles.header__navLink} to="/">База вопросов</a></li>
                    <li className={styles.header__navListItem}><a className={styles.header__navLink} to="/training">Тренажёр</a></li>
                    <li className={styles.header__navListItem}><a className={styles.header__navLink} to="/docs">Материалы</a></li>
                    <li className={styles.header__navListItem}><a className={styles.header__navLink} to="/skils">Навыки (hh)</a></li>
                </ul>
            </nav>

            <div className={styles.header__buttons}>
                <button className={styles.header__login}>Вход</button>
                <button className={styles.header__register}>Регистрация</button>
            </div>
        </header>
    )
}