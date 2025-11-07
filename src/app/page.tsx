import type { CSSProperties } from "react";
import styles from "./page.module.css";

const cards = [
  {
    id: "pr",
    title: "Слияние — готово",
    subtitle: "Pull Request",
    description: "Добавлен модуль аналитики облака и обновлены CI-пайплайны.",
    status: "Merged · 2 мин назад",
  },
  {
    id: "issue",
    title: "Новый запрос фичи",
    subtitle: "Issue",
    description: "Поддержка AI-код-ревью с мгновенными рекомендациями.",
    status: "High priority · 5 участников",
  },
  {
    id: "workflow",
    title: "Пайплайн прошёл",
    subtitle: "Workflow",
    description: "221 тест пройден · деплой на продакшен без задержек.",
    status: "Vercel · main",
  },
];

const contributionMatrix = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 16 }, (_, col) => {
    const intensity = Math.round(
      Math.abs(Math.sin(row * 0.6 + col * 0.45 + row * col * 0.08)) * 4
    );
    return intensity;
  })
);

export default function Home() {
  type CustomStyle = CSSProperties & { "--card-index"?: number };

  return (
    <main className={styles.wrapper}>
      <section className={styles.hero}>
        <div className={styles.copy}>
          <span className={styles.badge}>Платформа нового поколения</span>
          <h1>
            Создай экосистему, которая вдохновляет команду так же, как GitHub.
          </h1>
          <p>
            Разворачивай проекты, объединяй людей и наблюдай реал-тайм анимацию,
            которая оживляет каждый коммит. OrbitHub помогает командам двигаться
            быстрее в визуально захватывающей среде.
          </p>
          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#start">
              Начать бесплатно
            </a>
            <a className={styles.secondaryAction} href="#demo">
              Смотреть демо
            </a>
          </div>
          <dl className={styles.metrics}>
            <div>
              <dt>Коммитов в сутки</dt>
              <dd>
                48K<span>+ </span>
              </dd>
            </div>
            <div>
              <dt>Глобальных команд</dt>
              <dd>12&nbsp;800</dd>
            </div>
            <div>
              <dt>Среднее ускорение</dt>
              <dd>×3.1</dd>
            </div>
          </dl>
        </div>
        <div className={styles.scene}>
          <div className={styles.sceneGlow} />
          <div className={styles.sceneGlowSecondary} />
          <div className={styles.sceneGrid} />
          <div className={`${styles.orbit} ${styles.orbitOne}`}>
            <span />
          </div>
          <div className={`${styles.orbit} ${styles.orbitTwo}`}>
            <span />
          </div>
          <div className={`${styles.orbit} ${styles.orbitThree}`}>
            <span />
          </div>
          <div className={styles.cardStack}>
            {cards.map((card, index) => (
              <article
                key={card.id}
                className={`${styles.card} ${styles[`card_${card.id}`]}`}
                style={{ "--card-index": index } as CustomStyle}
              >
                <header>
                  <span>{card.subtitle}</span>
                  <strong>{card.title}</strong>
                </header>
                <p>{card.description}</p>
                <footer>{card.status}</footer>
              </article>
            ))}
          </div>
          <div className={styles.contributions}>
            <header>
              <span>Вклад команды</span>
              <strong>+128% к активности</strong>
            </header>
            <div className={styles.contributionGrid}>
              {contributionMatrix.map((row, rowIndex) => (
                <div key={`row-${rowIndex}`} className={styles.contributionRow}>
                  {row.map((cell, cellIndex) => (
                    <span
                      key={`cell-${rowIndex}-${cellIndex}`}
                      className={`${styles.contributionCell} ${styles[`c${cell}`]}`}
                      style={{
                        animationDelay: `${(rowIndex * 16 + cellIndex) * 0.08}s`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.features} id="start">
        <h2>Инструменты для команды любого масштаба</h2>
        <p className={styles.featuresLead}>
          Все, что нужно для построения современной платформы — от продвинутой
          аналитики до автоматизации релизов.
        </p>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <span>01</span>
            <h3>Гибкие рабочие процессы</h3>
            <p>
              Настраивай пайплайны и правила публикации так же детально, как в
              GitHub Actions, но с визуальным контролем и мгновенной обратной
              связью.
            </p>
          </div>
          <div className={styles.featureCard}>
            <span>02</span>
            <h3>Прозрачность по каждому коммиту</h3>
            <p>
              Анимированная история изменений делает сложные процессы понятными
              и вдохновляет команду двигаться быстрее.
            </p>
          </div>
          <div className={styles.featureCard}>
            <span>03</span>
            <h3>AI-помощник по умолчанию</h3>
            <p>
              Автоматические ревью, генерация документации и рекомендации по
              ускорению доставки обновлений.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.callout} id="demo">
        <div>
          <h2>Готов к запуску?</h2>
          <p>
            Подключи OrbitHub к существующим репозиториям и увидь, как анимация
            превращает работу команды в захватывающее путешествие.
          </p>
        </div>
        <a className={styles.primaryAction} href="#start">
          Попробовать OrbitHub
        </a>
      </section>
    </main>
  );
}
