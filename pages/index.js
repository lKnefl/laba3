import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import 'react-awesome-slider/dist/styles.css';
import 'react-awesome-slider/dist/captioned.css';
import styles from '../styles/Home.module.css';
import Link from 'next/link';

// Динамический импорт слайдера (без SSR)
const AwesomeSlider = dynamic(() => import('react-awesome-slider'), { ssr: false });

const buttonStyle = {
  padding: "15px",
  borderRadius: "50%",
  background: "white",
  opacity: 0.7,
  fontSize: "20px"
};

const headerStyle = {
  color: 'white',
  position: "absolute",
  zIndex: 4,
  top: '30%',
  left: '40%'
};

const contentStyle = {
  color: 'white',
  textAlign: "center",
  top: '50%',
  left: '25%',
  position: "absolute",
  zIndex: 4
};

const bgImg = {
  position: "fixed",
  zIndex: 3,
  left: 0,
  top: 0,
  width: "100%",
  height: "100%"
};

function sendEmail(email) {
  const body = `Здравствуйте, я нашел вашего питомца.%0A-----------%0AС уважением, ${localStorage.user}`;
  window.open(`mailto:${email}?subject=Потерянный зверь&body=${body}`);
}

function Animal(props) {
  if (!props.data) return <p>Loading</p>;
  const { header, content, img } = props.data;
  return (
    <div>
      <h1 style={headerStyle}>{header}</h1>
      <h2 style={contentStyle}>{content}</h2>
      <img style={bgImg} alt="" src={img} />
    </div>
  );
}

export default function Home() {
  const [animals, setAnimals] = React.useState([]);
  
  React.useEffect(() => {
    fetch('/animals.json')
      .then(data => data.json())
      .then(data => setAnimals(data));
  }, []);

  React.useEffect(() => {
    let user = localStorage.getItem('user');
    if (user === null) {
      while (user === null) {
        user = prompt("Введите ваше имя пользователя");
        if (!user) {
          alert('Обязательно!');
        } else {
          localStorage.setItem('user', user);
        }
      }
    }
  }, []);

  function logout() {
    localStorage.clear();
    location.reload();
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Социальная сеть для питомцев</title>
        <meta name="description" content="Социальная сеть для питомцев" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <button onClick={logout}>logout</button>
        <h1>Petto</h1>
        <Link href="/stats">
          <button style={{ margin: '10px', padding: '20px' }}>Статистика для администрации</button>
        </Link>
        <AwesomeSlider style={{ "--slider-height-percentage": "100%" }}>
          {animals.map((data, i) => (
            <div key={i} style={{ zIndex: 2 }} onClick={() => sendEmail(data?.email)}>
              <Animal data={data} />
            </div>
          ))}
        </AwesomeSlider>
      </main>

      <footer className={styles.footer}>
        Курушин Я.С., Ганин И.Р. - 22ВВВ1
      </footer>
    </div>
  );
}