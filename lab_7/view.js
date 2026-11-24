class TripMVCView {
  constructor() {
    this.tripsEl = document.getElementById('trips-container');
    this.userInfoEl = document.getElementById('user-info');
    this.authorSelect = document.getElementById('filter-author');
    this.loadMoreBtn = document.getElementById('btn-load-more');
    this.toastEl = document.getElementById('toast');
    this.ordersEl = document.getElementById('orders-list');
  }

  showMessage(text, isError = false) {
    this.toastEl.textContent = text;
    this.toastEl.className = `toast ${isError ? 'toast-error' : 'toast-ok'}`;
    this.toastEl.hidden = false;
    clearTimeout(this._timer);
    this._timer = setTimeout(() => { this.toastEl.hidden = true; }, 4500);
  }

  renderUser(userEmail) {
    if (userEmail) {
      this.userInfoEl.textContent = `Вход выполнен: ${userEmail}`;
      document.getElementById('btn-logout').hidden = false;
    } else {
      this.userInfoEl.textContent = 'Гость (войдите для управления рейсами)';
      document.getElementById('btn-logout').hidden = true;
    }
  }

  renderAuthors(authors) {
    const prev = this.authorSelect.value;
    this.authorSelect.innerHTML = '<option value="">Все перевозчики</option>';
    authors.forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a;
      opt.textContent = a;
      this.authorSelect.appendChild(opt);
    });
    this.authorSelect.value = prev;
  }

  renderTrips(items, total, shownCount, userEmail) {
    this.tripsEl.innerHTML = '';
    if (!items.length) {
      this.tripsEl.innerHTML = '<p class="subtitle">Рейсы не найдены. Попробуйте изменить фильтры.</p>';
    } else {
      items.forEach((t) => {
        const card = document.createElement('article');
        card.className = 'trip-card';
        card.dataset.id = t.id;
        const pillClass = t.seatsFree <= 5 ? 'status-few' : 'status-open';
        const pillText = t.seatsFree === 0 ? 'Нет мест' : (t.seatsFree <= 5 ? 'Мало мест' : 'Доступно');
        const adminBtns = userEmail
          ? `<button type="button" class="btn btn-secondary btn-sm" data-action="edit">Изменить</button>
             <button type="button" class="btn btn-danger btn-sm" data-action="delete">Удалить</button>`
          : '';
        card.innerHTML = `
          <div class="trip-route">
            <h2>${t.from} → ${t.to}</h2>
            <span class="status-pill ${pillClass}">${pillText}</span>
          </div>
          <p class="trip-desc">${t.description}</p>
          <dl class="trip-meta">
            <div><dt>Отправление</dt><dd>${(t.departAt || '').replace('T', ' ')}</dd></div>
            <div><dt>Свободно мест</dt><dd>${t.seatsFree} из ${t.seatsTotal}</dd></div>
            <div><dt>Цена</dt><dd class="price">${t.price.toFixed(2)} BYN</dd></div>
            <div><dt>Перевозчик</dt><dd>${t.author}</dd></div>
          </dl>
          <div class="card-actions">
            <button type="button" class="btn btn-primary btn-sm" data-action="buy" ${t.seatsFree === 0 ? 'disabled' : ''}>Купить билет</button>
            ${adminBtns}
          </div>
        `;
        this.tripsEl.appendChild(card);
      });
    }
    this.loadMoreBtn.hidden = shownCount >= total;
    this.loadMoreBtn.textContent = `Загрузить ещё (показано ${shownCount} из ${total})`;
  }

  renderOrders(orders) {
    if (!orders.length) {
      this.ordersEl.innerHTML = '<li class="subtitle">Пока нет оформленных заказов.</li>';
      return;
    }
    this.ordersEl.innerHTML = orders.slice(0, 6).map((o) =>
      `<li><strong>${o.code}</strong> — ${o.route}, ${o.count} шт., ${o.total.toFixed(2)} BYN `
      + (o.refunded ? '<span class="status-pill status-few">Возвращён</span>' : '<span class="status-pill status-open">Оплачен</span>')
      + '</li>'
    ).join('');
  }
}
