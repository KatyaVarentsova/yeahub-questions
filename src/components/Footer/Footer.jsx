import styles from './Footer.module.css'
import logoFooter from '../../assets/logo-footer.svg'
import figma from '../../assets/figma.svg'
import telegram from '../../assets/telegram.svg'
import youtube from '../../assets/youtube.svg'
import tiktok from '../../assets/tiktok.svg'
import github from '../../assets/github.svg'

export const Footer = () => {

    return (
        <footer className={styles.footer}>
            <div className={styles.footer__row}>
                <a href='#'>
                    <img src={logoFooter}></img>
                </a>
            </div>
            <div className={styles.footer__middle}>
                <h3 className={styles.footer__slogan}>Выбери, каким будет IT завтра, вместе с нами</h3>
                <p className={styles.footer__about}>YeaHub — это полностью открытый проект, призванный объединить и улучшить IT-сферу. Наш исходный код доступен для просмотра на GitHub. Дизайн проекта также открыт для ознакомления в Figma.</p>
            </div>
            <div>
                <div className={styles.footer__line}></div>
                <div className={styles.footer__inner}>
                    <div className={styles.footer__left}>
                        <div className={styles.footer__copy}>© 2024 YeaHub</div>
                        <div className={styles.footer__docs}>Документы</div>
                    </div>
                    <div className={styles.footer__right}>
                        <div className={styles.footer__find}>Ищите нас и в других соцсетях @yeahub_it</div>
                        <a className={styles.footer__link} href='#'><img src={figma}></img></a>
                        <a className={styles.footer__link} href='#'><img src={telegram}></img></a>
                        <a className={styles.footer__link} href='#'><img src={youtube}></img></a>
                        <a className={styles.footer__link} href='#'><img src={tiktok}></img></a>
                        <a className={styles.footer__link} href='#'><img src={github}></img></a>
                    </div>
                </div>
            </div>
        </footer >

    )
}