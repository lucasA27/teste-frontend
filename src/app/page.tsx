import Link from 'next/link';
import styles from './home.module.css';

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Bem-vindo ao Sistema</h1>

      <div className={styles.grid}>
        <Link href="/cep" className={styles.card}>
          <h2 className={styles.cardTitle}>Busca de CEP &rarr;</h2>
          <p className={styles.cardDescription}>
            Consulte endereços através do CEP utilizando nossa integração
            otimizada.
          </p>
        </Link>

        <Link href="/news" className={styles.card}>
          <h2 className={styles.cardTitle}>Notícias &rarr;</h2>
          <p className={styles.cardDescription}>
            Gerencie notícias, crie, edite e visualize as últimas atualizações
            do sistema.
          </p>
        </Link>
      </div>
    </main>
  );
}
