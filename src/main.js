import './style.css'
import './micromodal.css'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc.js'
import timezone from 'dayjs/plugin/timezone.js'
dayjs.extend(utc)
dayjs.extend(timezone)
import MicroModal from 'micromodal'


  function updateTime() {
    const selectedTimezone = document.getElementById('timezone').value;
    const selectedTimezoneElement = document.getElementById('selected-timezone');
    const timeElement = document.getElementById('time');
    const dateElement = document.getElementById('date');

    selectedTimezoneElement.textContent = selectedTimezone;
    timeElement.textContent = dayjs().tz(selectedTimezone).format("HH:mm:ss");
    dateElement.textContent = dayjs().tz(selectedTimezone).format("DD MMMM YYYY");
  }

//Pakai overlay buat backgroundnya yang gelap sama lebih gampang centring di css
document.querySelector('#app').innerHTML = `
  <div class="date-container">
  <button data-micromodal-trigger="modal-1" id="open-modal">Open Modal</button>
  <div class="modal micromodal-slide" id="modal-1" aria-hidden="true">
    <div class="modal__overlay" tabindex="-1" data-micromodal-close>
      <div class="modal__container" role="dialog" aria-modal="true" aria-labelledby="modal-1-title">
        <header class="modal__header">
          <h2 class="modal__title" id="modal-1-title">
            Change Timezone
          </h2>
          <button class="modal__close" aria-label="Close modal" data-micromodal-close></button>
        </header>
        <main class="modal__content" id="modal-1-content">
          <p>
            <select name="timezone" id="timezone">
              <option value="Asia/Jakarta" selected>Asia/Jakarta</option>
              <option value="Europe/London">Europe/London</option>
              <option value="America/New_York">America/New_York</option>]
              <option value="Australia/Sydney">Australia/Sydney</option>
            </select>
          </p>
        </main>
        <footer class="modal__footer">
          <button class="modal__btn modal__btn-primary">Continue</button>
          <button class="modal__btn" data-micromodal-close aria-label="Close this dialog window">Close</button>
        </footer>
      </div>
    </div>
  </div>
        
  <p id="selected-timezone"></p>
    <h1 id="time"></h1>
    <p id="date"></p>
  </div>
`

  MicroModal.init();

  document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    document.querySelector('.modal__btn-primary').addEventListener('click', () => {
    updateTime();
    MicroModal.close('modal-1'); // Sekalian menutup modal setelah dipilih
    });

  });


// setupCounter(document.querySelector('#counter'))
