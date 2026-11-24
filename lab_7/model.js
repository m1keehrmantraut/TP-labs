const STORAGE_KEY_TRIPS = 'tp_bus_trips_v1';
const STORAGE_KEY_ORDERS = 'tp_bus_orders_v1';
const STORAGE_KEY_USER = 'tp_bus_user_v1';

const SEED_TRIPS = [
  { id: '1', from: 'Минск', to: 'Гродно', description: 'Комфортабельный МАЗ-251, Wi-Fi, кондиционер.', createdAt: '2026-11-24T08:30:00.000Z', departAt: '2026-12-01T08:30', author: 'Автопарк №2', price: 32.0, seatsTotal: 45, seatsFree: 14 },
  { id: '2', from: 'Минск', to: 'Брест', description: 'Экспресс-рейс без промежуточных остановок.', createdAt: '2026-11-24T09:15:00.000Z', departAt: '2026-12-01T11:00', author: 'Брестоблавтотранс', price: 38.5, seatsTotal: 40, seatsFree: 9 },
  { id: '3', from: 'Минск', to: 'Витебск', description: 'Ежедневный рейс с остановкой в Лепеле.', createdAt: '2026-11-24T10:00:00.000Z', departAt: '2026-12-01T14:15', author: 'Витебскоблавтотранс', price: 29.0, seatsTotal: 42, seatsFree: 3 },
  { id: '4', from: 'Минск', to: 'Гомель', description: 'Скорый автобус повышенной комфортности.', createdAt: '2026-11-24T10:45:00.000Z', departAt: '2026-12-01T16:00', author: 'Гомельоблавтотранс', price: 35.0, seatsTotal: 48, seatsFree: 22 },
  { id: '5', from: 'Минск', to: 'Могилёв', description: 'Регулярный рейс через Березино.', createdAt: '2026-11-24T11:20:00.000Z', departAt: '2026-12-01T18:10', author: 'Могилёвоблавтотранс', price: 26.5, seatsTotal: 44, seatsFree: 17 },
  { id: '6', from: 'Гродно', to: 'Минск', description: 'Обратный утренний рейс, багажное отделение.', createdAt: '2026-11-24T12:00:00.000Z', departAt: '2026-12-02T07:00', author: 'Автопарк №2', price: 32.0, seatsTotal: 45, seatsFree: 19 },
  { id: '7', from: 'Брест', to: 'Минск', description: 'Прямой рейс, остановка только на автовокзале.', createdAt: '2026-11-24T12:30:00.000Z', departAt: '2026-12-02T09:30', author: 'Брестоблавтотранс', price: 38.5, seatsTotal: 40, seatsFree: 11 },
  { id: '8', from: 'Витебск', to: 'Минск', description: 'Автобус туристического класса с USB-розетками.', createdAt: '2026-11-24T13:10:00.000Z', departAt: '2026-12-02T12:00', author: 'Витебскоблавтотранс', price: 29.0, seatsTotal: 42, seatsFree: 8 },
  { id: '9', from: 'Гомель', to: 'Минск', description: 'Вечерний экспресс на Центральный АВ.', createdAt: '2026-11-24T13:45:00.000Z', departAt: '2026-12-02T17:45', author: 'Гомельоблавтотранс', price: 35.0, seatsTotal: 48, seatsFree: 25 },
  { id: '10', from: 'Могилёв', to: 'Минск', description: 'Дневной рейс, кондиционер, откидные сиденья.', createdAt: '2026-11-24T14:20:00.000Z', departAt: '2026-12-02T15:20', author: 'Могилёвоблавтотранс', price: 26.5, seatsTotal: 44, seatsFree: 15 },
  { id: '11', from: 'Минск', to: 'Барановичи', description: 'Короткий межгород каждые 2 часа.', createdAt: '2026-11-24T15:00:00.000Z', departAt: '2026-12-03T08:00', author: 'Автопарк №2', price: 18.0, seatsTotal: 36, seatsFree: 20 },
  { id: '12', from: 'Минск', to: 'Пинск', description: 'Маршрут через Барановичи и Ивацевичи.', createdAt: '2026-11-24T15:30:00.000Z', departAt: '2026-12-03T10:15', author: 'Брестоблавтотранс', price: 34.0, seatsTotal: 40, seatsFree: 6 },
  { id: '13', from: 'Минск', to: 'Полоцк', description: 'Рейс с заездом в Новополоцк.', createdAt: '2026-11-24T16:00:00.000Z', departAt: '2026-12-03T13:00', author: 'Витебскоблавтотранс', price: 27.5, seatsTotal: 38, seatsFree: 12 },
  { id: '14', from: 'Минск', to: 'Лида', description: 'Прямой рейс по трассе М6.', createdAt: '2026-11-24T16:35:00.000Z', departAt: '2026-12-03T15:40', author: 'Автопарк №2', price: 21.0, seatsTotal: 35, seatsFree: 18 },
  { id: '15', from: 'Минск', to: 'Солигорск', description: 'Экспресс через Слуцк, 2 ч 10 мин в пути.', createdAt: '2026-11-24T17:10:00.000Z', departAt: '2026-12-03T17:00', author: 'Миноблавтотранс', price: 19.5, seatsTotal: 40, seatsFree: 24 },
  { id: '16', from: 'Минск', to: 'Бобруйск', description: 'Скорый рейс по трассе М5.', createdAt: '2026-11-24T17:40:00.000Z', departAt: '2026-12-03T19:00', author: 'Могилёвоблавтотранс', price: 20.0, seatsTotal: 42, seatsFree: 16 },
  { id: '17', from: 'Брест', to: 'Гродно', description: 'Региональный маршрут через Пружаны.', createdAt: '2026-11-24T18:10:00.000Z', departAt: '2026-12-04T08:45', author: 'Брестоблавтотранс', price: 28.0, seatsTotal: 36, seatsFree: 10 },
  { id: '18', from: 'Гродно', to: 'Витебск', description: 'Дальний межобластной рейс.', createdAt: '2026-11-24T18:45:00.000Z', departAt: '2026-12-04T09:10', author: 'Автопарк №2', price: 46.0, seatsTotal: 45, seatsFree: 7 },
  { id: '19', from: 'Гомель', to: 'Могилёв', description: 'Утренний прямой автобус.', createdAt: '2026-11-24T19:15:00.000Z', departAt: '2026-12-04T11:30', author: 'Гомельоблавтотранс', price: 24.0, seatsTotal: 40, seatsFree: 21 },
  { id: '20', from: 'Минск', to: 'Орша', description: 'Быстрый рейс по трассе М1.', createdAt: '2026-11-24T19:50:00.000Z', departAt: '2026-12-04T14:50', author: 'Витебскоблавтотранс', price: 25.0, seatsTotal: 40, seatsFree: 13 },
];

class TripStorageModel {
  constructor() {
    this._objs = [];
    this._orders = [];
    this.restore();
  }

  _normalize(item) {
    return { ...item, createdAt: item.createdAt instanceof Date ? item.createdAt : new Date(item.createdAt) };
  }

  restore() {
    try {
      const rawTrips = localStorage.getItem(STORAGE_KEY_TRIPS);
      if (rawTrips) {
        this._objs = JSON.parse(rawTrips).map((i) => this._normalize(i));
      } else {
        this._objs = SEED_TRIPS.map((i) => this._normalize(i));
        this.save();
      }
      const rawOrders = localStorage.getItem(STORAGE_KEY_ORDERS);
      this._orders = rawOrders ? JSON.parse(rawOrders) : [];
    } catch (e) {
      this._objs = SEED_TRIPS.map((i) => this._normalize(i));
      this._orders = [];
    }
  }

  save() {
    localStorage.setItem(STORAGE_KEY_TRIPS, JSON.stringify(this._objs));
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(this._orders));
  }

  validateObj(obj) {
    if (!obj || typeof obj !== 'object') return false;
    if (typeof obj.id !== 'string' || !obj.id.trim()) return false;
    if (typeof obj.from !== 'string' || !obj.from.trim()) return false;
    if (typeof obj.to !== 'string' || !obj.to.trim()) return false;
    if (typeof obj.description !== 'string' || !obj.description.trim() || obj.description.length >= 200) return false;
    if (typeof obj.author !== 'string' || !obj.author.trim()) return false;
    if (typeof obj.price !== 'number' || Number.isNaN(obj.price) || obj.price <= 0) return false;
    if (typeof obj.seatsFree !== 'number' || obj.seatsFree < 0) return false;
    return true;
  }

  _applyFilter(cfg = {}) {
    let res = [...this._objs];
    if (cfg.from) res = res.filter((t) => t.from.toLowerCase().includes(cfg.from.toLowerCase()));
    if (cfg.to) res = res.filter((t) => t.to.toLowerCase().includes(cfg.to.toLowerCase()));
    if (cfg.author) res = res.filter((t) => t.author === cfg.author);
    if (cfg.maxPrice > 0) res = res.filter((t) => t.price <= cfg.maxPrice);

    if (cfg.sortBy === 'price') res.sort((a, b) => a.price - b.price);
    else if (cfg.sortBy === 'seats') res.sort((a, b) => b.seatsFree - a.seatsFree);
    else res.sort((a, b) => Number(a.id) - Number(b.id));
    return res;
  }

  getObjs(skip = 0, top = 10, cfg = {}) {
    const filtered = this._applyFilter(cfg);
    return {
      items: filtered.slice(skip, skip + top),
      total: filtered.length,
    };
  }

  getObj(id) {
    return this._objs.find((t) => t.id === id) || null;
  }

  addObj(obj) {
    const next = { ...obj, id: String(Date.now()), createdAt: new Date() };
    if (!this.validateObj(next)) return false;
    this._objs.unshift(next);
    this.save();
    return true;
  }

  editObj(id, patch) {
    const idx = this._objs.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    const updated = { ...this._objs[idx], ...patch, id: this._objs[idx].id, createdAt: this._objs[idx].createdAt };
    if (!this.validateObj(updated)) return false;
    this._objs[idx] = updated;
    this.save();
    return true;
  }

  removeObj(id) {
    const idx = this._objs.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    this._objs.splice(idx, 1);
    this.save();
    return true;
  }

  buyTickets(tripId, count, buyerEmail) {
    const trip = this.getObj(tripId);
    if (!trip || count < 1 || count > 3 || trip.seatsFree < count) return null;
    trip.seatsFree -= count;
    const order = {
      code: 'BS-' + Math.floor(10000 + Math.random() * 89999),
      tripId: trip.id,
      route: `${trip.from} → ${trip.to}`,
      count,
      total: +(trip.price * count).toFixed(2),
      buyerEmail,
      refunded: false,
      createdAt: new Date().toISOString(),
    };
    this._orders.unshift(order);
    this.save();
    return order;
  }

  refundOrder(code) {
    const order = this._orders.find((o) => o.code.toUpperCase() === code.trim().toUpperCase() && !o.refunded);
    if (!order) return null;
    order.refunded = true;
    const trip = this.getObj(order.tripId);
    if (trip) trip.seatsFree = Math.min(trip.seatsTotal, trip.seatsFree + order.count);
    this.save();
    return order;
  }

  getOrders() {
    return [...this._orders];
  }

  getAuthors() {
    return [...new Set(this._objs.map((t) => t.author))];
  }
}
