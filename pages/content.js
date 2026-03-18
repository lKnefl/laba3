import Head from 'next/head';
import { useState } from 'react';
import Modal from 'react-modal';
import styles from '../styles/Home.module.css';

// Для доступности модального окна
Modal.setAppElement('#__next');

export default function Content() {
  const [modalIsOpen, setModalIsOpen] = useState(false);

  const openModal = () => setModalIsOpen(true);
  const closeModal = () => setModalIsOpen(false);

  return (
    <div className={styles.container}>
      <Head>
        <title>Страница content</title>
      </Head>
      <main className={styles.main}>
        <h1>Страница с модальным окном</h1>
        <button onClick={openModal}>Открыть модальное окно</button>

        <Modal
          isOpen={modalIsOpen}
          onRequestClose={closeModal}
          contentLabel="Пример модального окна"
          style={{
            overlay: { backgroundColor: 'rgba(0,0,0,0.5)' },
            content: { color: 'black', width: '300px', margin: 'auto' }
          }}
        >
          <h2>Привет!</h2>
          <p>Это модальное окно из react-modal.</p>
          <button onClick={closeModal}>Закрыть</button>
        </Modal>
      </main>
    </div>
  );
}