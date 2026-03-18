import Head from 'next/head';
import { useState, useEffect } from 'react';
import styles from '../styles/Home.module.css';

export default function Stats() {
  const [stats, setStats] = useState({ animalsCount: 0, shopsCount: 0, usersCount: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Загрузка...</div>;

  return (
    <div className={styles.container}>
      <Head>
        <title>Статистика</title>
      </Head>
      <main className={styles.main}>
        <h1>Статистика сайта</h1>
        <ul style={{ listStyle: 'none', fontSize: '1.5rem' }}>
          <li>📦 Объявлений о потерянных животных: {stats.animalsCount}</li>
          <li>🏪 Зоомагазинов: {stats.shopsCount}</li>
          <li>👥 Пользователей: {stats.usersCount}</li>
        </ul>
      </main>
    </div>
  );
}