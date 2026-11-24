(function () {
  'use strict';

  const model = new TripStorageModel();
  const view = new TripMVCView();

  let userEmail = localStorage.getItem(STORAGE_KEY_USER) || '';
  let activeFilter = {};
  let pageSize = 10;

  function render() {
    view.renderUser(userEmail);
    view.renderAuthors(model.getAuthors());
    const { items, total } = model.getObjs(0, pageSize, activeFilter);
    view.renderTrips(items, total, items.length, userEmail);
    view.renderOrders(model.getOrders());
  }

  // Auth form submit
  document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    if (!email) return;
    userEmail = email;
    localStorage.setItem(STORAGE_KEY_USER, userEmail);
    e.target.reset();
    view.showMessage(`Добро пожаловать, ${userEmail}!`);
    render();
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    userEmail = '';
    localStorage.removeItem(STORAGE_KEY_USER);
    view.showMessage('Вы вышли из системы.');
    render();
  });

  // Filter form submit / reset
  document.getElementById('filter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    activeFilter = {
      from: document.getElementById('filter-from').value.trim(),
      to: document.getElementById('filter-to').value.trim(),
      author: document.getElementById('filter-author').value,
      maxPrice: Number(document.getElementById('filter-max-price').value) || 0,
      sortBy: document.getElementById('filter-sort').value,
    };
    pageSize = 10;
    render();
  });

  document.getElementById('filter-form').addEventListener('reset', () => {
    setTimeout(() => {
      activeFilter = {};
      pageSize = 10;
      render();
    }, 0);
  });

  // Pagination
  document.getElementById('btn-load-more').addEventListener('click', () => {
    pageSize += 10;
    render();
  });

  // Add / Edit trip form submit
  document.getElementById('trip-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!userEmail) {
      view.showMessage('Войдите в систему, чтобы добавлять или изменять рейсы.', true);
      return;
    }
    const id = document.getElementById('trip-id').value;
    const payload = {
      from: document.getElementById('trip-from').value.trim(),
      to: document.getElementById('trip-to').value.trim(),
      description: document.getElementById('trip-desc').value.trim(),
      departAt: document.getElementById('trip-date').value,
      price: Number(document.getElementById('trip-price').value),
      seatsTotal: Number(document.getElementById('trip-seats').value) || 40,
      seatsFree: Number(document.getElementById('trip-seats').value) || 40,
      author: document.getElementById('trip-author').value.trim() || 'Автопарк №2',
    };
    const ok = id ? model.editObj(id, payload) : model.addObj(payload);
    if (!ok) {
      view.showMessage('Проверьте корректность полей (описание < 200 симв., цена > 0).', true);
      return;
    }
    document.getElementById('trip-id').value = '';
    e.target.reset();
    view.showMessage(id ? 'Рейс успешно обновлён и сохранён в localStorage.' : 'Новый рейс добавлен и сохранён в localStorage.');
    render();
  });

  // Refund form submit
  document.getElementById('refund-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = document.getElementById('refund-code').value.trim();
    const order = model.refundOrder(code);
    if (!order) {
      view.showMessage('Заказ с таким кодом не найден или уже возвращён.', true);
      return;
    }
    e.target.reset();
    view.showMessage(`Возврат по коду ${order.code} выполнен. Места возвращены в продажу.`);
    render();
  });

  // Event delegation on dynamic trip cards
  document.getElementById('trips-container').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const card = btn.closest('.trip-card');
    if (!card) return;
    const id = card.dataset.id;
    const action = btn.dataset.action;

    if (action === 'buy') {
      if (!userEmail) {
        view.showMessage('Для покупки билета сначала выполните вход.', true);
        return;
      }
      const raw = prompt('Сколько билетов купить? (от 1 до 3)', '1');
      if (raw === null) return;
      const count = Number(raw);
      if (!Number.isInteger(count) || count < 1 || count > 3) {
        view.showMessage('Единовременно можно купить от 1 до 3 билетов.', true);
        return;
      }
      const order = model.buyTickets(id, count, userEmail);
      if (!order) {
        view.showMessage('Недостаточно свободных мест на выбранном рейсе.', true);
        return;
      }
      view.showMessage(`Успешно! Код заказа: ${order.code} (${order.total.toFixed(2)} BYN)`);
      render();
    } else if (action === 'edit') {
      const trip = model.getObj(id);
      if (!trip) return;
      document.getElementById('trip-id').value = trip.id;
      document.getElementById('trip-from').value = trip.from;
      document.getElementById('trip-to').value = trip.to;
      document.getElementById('trip-desc').value = trip.description;
      document.getElementById('trip-date').value = trip.departAt || '';
      document.getElementById('trip-price').value = trip.price;
      document.getElementById('trip-seats').value = trip.seatsFree;
      document.getElementById('trip-author').value = trip.author;
      document.getElementById('trip-form').scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'delete') {
      if (confirm('Удалить выбранный рейс?')) {
        model.removeObj(id);
        view.showMessage('Рейс удалён.');
        render();
      }
    }
  });

  render();
})();
