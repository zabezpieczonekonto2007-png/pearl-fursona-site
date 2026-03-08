window.addEventListener('load', () => {
  const wrapper = document.querySelector('.card-wrapper');
  const extra = document.querySelector('.extra-desc');

  const textToType = `Pearl to uroczy i wrażliwy chłopak, który uwielbia poznawać nowe osoby i spędzać z nimi czas w przyjaznej atmosferze. Każdy, kto go pozna, od razu zauważa jego ciepło i empatię – zawsze słucha innych z uwagą i potrafi pocieszyć, gdy ktoś ma gorszy dzień.  

Uwielbia drobne przyjemności, serdeczne gesty i szczere komplementy, które sprawiają, że rumieni się z uroczego zawstydzenia. Pearl ma też w sobie odrobinę cwaniackiego uroku, dzięki czemu potrafi sprytnie poradzić sobie w trudnych sytuacjach.  

Jego energia jest lekka i radosna, a każdy moment spędzony w jego towarzystwie nabiera ciepła i pozytywnej magii. Pearl to połączenie delikatności, wrażliwości i subtelnego humoru – prawdziwy skarb dla tych, którzy chcą go bliżej poznać. 🍓💗`;

  setTimeout(() => {
    wrapper.style.transform = 'translateX(-420px)';  // przesunięcie karty w lewo
    extra.style.opacity = '1';                       // pokazanie pola tekstu

    const p = document.createElement('p');
    extra.appendChild(p);

    let index = 0;
    const interval = setInterval(() => {
      p.textContent += textToType[index];
      index++;
      if(index === textToType.length) clearInterval(interval);
    }, 50);
  }, 2000);
});