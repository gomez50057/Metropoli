import styles from './ChatbotMain.module.css';

export default function ChatbotWelcome() {
  return (
    <div className={styles.welcome}>
      <img src="/img/sidebarRecurso.webp" alt="" width="76" height="76" />
      <div>
        <p className={styles.welcomeHello}>¡Hola! Bienvenido al</p>
        <h2>Chatbot de <em>Metrópoli Hidalgo</em></h2>
        <p className={styles.welcomeDescription}>Un asistente metropolitano</p>
      </div>
    </div>
  );
}
