class TripView {
  constructor(containerId, userBadgeId, authorSelectId) {
    this._container = document.getElementById(containerId);
    this._userBadge = document.getElementById(userBadgeId);
    this._authorSelect = document.getElementById(authorSelectId);
  }

  renderUser(user) {
    if (!this._userBadge) return;
    this._userBadge.textContent = user ? `Пользователь: ${user}` : 'Гость (только просмотр)';
  }

  renderFilterAuthors(authors) {
    if (!this._authorSelect) return;
    this._authorSelect.innerHTML = '<option value="">Все перевозчики</option>';
    authors.forEach((a) => {
      const opt = document.createElement('option');
      opt.value = a;
      opt.textContent = a;
      this._authorSelect.appendChild(opt);
    });
  }

  renderTrips(trips, user) {
    if (!this._container) return;
    this._container.innerHTML = '';
    if (!trips.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'По заданным фильтрам рейсы не найдены.';
      this._container.appendChild(empty);
      return;
    }

    trips.forEach((t) => {
      const card = document.createElement('article');
      card.className = 'trip-card';
      card.dataset.id = t.id;

      const statusClass = t.seatsFree <= 5 ? 'status-few' : 'status-open';
      const statusText = t.seatsFree === 0 ? 'Мест нет' : (t.seatsFree <= 5 ? 'Мало мест' : 'Доступно');

      const adminControls = user
        ? `<button type="button" class="btn btn-secondary btn-sm">Редактировать</button>
           <button type="button" class="btn btn-danger btn-sm">Удалить</button>`
        : '';

      card.innerHTML = `
        <div class="trip-route">
          <h2>${t.from} → ${t.to}</h2>
          <span class="status-pill ${statusClass}">${statusText}</span>
        </div>
        <p class="trip-desc">${t.description}</p>
        <dl class="trip-meta">
          <div><dt>Отправление</dt><dd>${(t.departAt || '').replace('T', ' ')}</dd></div>
          <div><dt>Свободно мест</dt><dd>${t.seatsFree} из ${t.seatsTotal}</dd></div>
          <div><dt>Цена</dt><dd class="price">${t.price.toFixed(2)} BYN</dd></div>
          <div><dt>Перевозчик</dt><dd>${t.author}</dd></div>
        </dl>
        <div class="card-actions">
          <button type="button" class="btn btn-primary btn-sm">Купить билет</button>
          ${adminControls}
        </div>
      `;
      this._container.appendChild(card);
    });
  }
}
