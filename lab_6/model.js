const INITIAL_TRIPS = [
  { id: '1', from: 'Минск', to: 'Гродно', description: 'Комфортабельный МАЗ-251, Wi-Fi, кондиционер.', createdAt: new Date('2026-11-18T08:30:00'), departAt: '2026-12-01T08:30', author: 'Автопарк №2', price: 32.0, seatsTotal: 45, seatsFree: 14 },
  { id: '2', from: 'Минск', to: 'Брест', description: 'Экспресс-рейс без промежуточных остановок.', createdAt: new Date('2026-11-18T09:15:00'), departAt: '2026-12-01T11:00', author: 'Брестоблавтотранс', price: 38.5, seatsTotal: 40, seatsFree: 9 },
  { id: '3', from: 'Минск', to: 'Витебск', description: 'Ежедневный рейс с остановкой в Лепеле.', createdAt: new Date('2026-11-18T10:00:00'), departAt: '2026-12-01T14:15', author: 'Витебскоблавтотранс', price: 29.0, seatsTotal: 42, seatsFree: 3 },
  { id: '4', from: 'Минск', to: 'Гомель', description: 'Скорый автобус повышенной комфортности.', createdAt: new Date('2026-11-18T10:45:00'), departAt: '2026-12-01T16:00', author: 'Гомельоблавтотранс', price: 35.0, seatsTotal: 48, seatsFree: 22 },
  { id: '5', from: 'Минск', to: 'Могилёв', description: 'Регулярный рейс через Березино.', createdAt: new Date('2026-11-18T11:20:00'), departAt: '2026-12-01T18:10', author: 'Могилёвоблавтотранс', price: 26.5, seatsTotal: 44, seatsFree: 17 },
  { id: '6', from: 'Гродно', to: 'Минск', description: 'Обратный утренний рейс, есть багажное отделение.', createdAt: new Date('2026-11-18T12:00:00'), departAt: '2026-12-02T07:00', author: 'Автопарк №2', price: 32.0, seatsTotal: 45, seatsFree: 19 },
  { id: '7', from: 'Брест', to: 'Минск', description: 'Прямой рейс, остановка только на автовокзале.', createdAt: new Date('2026-11-18T12:30:00'), departAt: '2026-12-02T09:30', author: 'Брестоблавтотранс', price: 38.5, seatsTotal: 40, seatsFree: 11 },
  { id: '8', from: 'Витебск', to: 'Минск', description: 'Автобус туристического класса с USB-розетками.', createdAt: new Date('2026-11-18T13:10:00'), departAt: '2026-12-02T12:00', author: 'Витебскоблавтотранс', price: 29.0, seatsTotal: 42, seatsFree: 8 },
  { id: '9', from: 'Гомель', to: 'Минск', description: 'Вечерний экспресс, прибытие на Центральный АВ.', createdAt: new Date('2026-11-18T13:45:00'), departAt: '2026-12-02T17:45', author: 'Гомельоблавтотранс', price: 35.0, seatsTotal: 48, seatsFree: 25 },
  { id: '10', from: 'Могилёв', to: 'Минск', description: 'Дневной рейс, кондиционер, откидные сиденья.', createdAt: new Date('2026-11-18T14:20:00'), departAt: '2026-12-02T15:20', author: 'Могилёвоблавтотранс', price: 26.5, seatsTotal: 44, seatsFree: 15 },
  { id: '11', from: 'Минск', to: 'Барановичи', description: 'Короткий межгород, отправление каждые 2 часа.', createdAt: new Date('2026-11-18T15:00:00'), departAt: '2026-12-03T08:00', author: 'Автопарк №2', price: 18.0, seatsTotal: 36, seatsFree: 20 },
  { id: '12', from: 'Минск', to: 'Пинск', description: 'Маршрут через Барановичи и Ивацевичи.', createdAt: new Date('2026-11-18T15:30:00'), departAt: '2026-12-03T10:15', author: 'Брестоблавтотранс', price: 34.0, seatsTotal: 40, seatsFree: 6 },
  { id: '13', from: 'Минск', to: 'Полоцк', description: 'Рейс с заездом в Новополоцк.', createdAt: new Date('2026-11-18T16:00:00'), departAt: '2026-12-03T13:00', author: 'Витебскоблавтотранс', price: 27.5, seatsTotal: 38, seatsFree: 12 },
  { id: '14', from: 'Минск', to: 'Лида', description: 'Прямой рейс по трассе М6.', createdAt: new Date('2026-11-18T16:35:00'), departAt: '2026-12-03T15:40', author: 'Автопарк №2', price: 21.0, seatsTotal: 35, seatsFree: 18 },
  { id: '15', from: 'Минск', to: 'Солигорск', description: 'Экспресс через Слуцк, 2 ч 10 мин в пути.', createdAt: new Date('2026-11-18T17:10:00'), departAt: '2026-12-03T17:00', author: 'Миноблавтотранс', price: 19.5, seatsTotal: 40, seatsFree: 24 },
  { id: '16', from: 'Минск', to: 'Бобруйск', description: 'Скорый рейс по трассе М5.', createdAt: new Date('2026-11-18T17:40:00'), departAt: '2026-12-03T19:00', author: 'Могилёвоблавтотранс', price: 20.0, seatsTotal: 42, seatsFree: 16 },
  { id: '17', from: 'Брест', to: 'Гродно', description: 'Региональный маршрут через Пружаны.', createdAt: new Date('2026-11-18T18:10:00'), departAt: '2026-12-04T08:45', author: 'Брестоблавтотранс', price: 28.0, seatsTotal: 36, seatsFree: 10 },
  { id: '18', from: 'Гродно', to: 'Витебск', description: 'Дальний межобластной рейс.', createdAt: new Date('2026-11-18T18:45:00'), departAt: '2026-12-04T09:10', author: 'Автопарк №2', price: 46.0, seatsTotal: 45, seatsFree: 7 },
  { id: '19', from: 'Гомель', to: 'Могилёв', description: 'Утренний прямой автобус.', createdAt: new Date('2026-11-18T19:15:00'), departAt: '2026-12-04T11:30', author: 'Гомельоблавтотранс', price: 24.0, seatsTotal: 40, seatsFree: 21 },
  { id: '20', from: 'Минск', to: 'Орша', description: 'Быстрый рейс по трассе М1.', createdAt: new Date('2026-11-18T19:50:00'), departAt: '2026-12-04T14:50', author: 'Витебскоблавтотранс', price: 25.0, seatsTotal: 40, seatsFree: 13 },
];

class TripList {
  constructor(objs = []) {
    this._objs = [];
    this.addAll(objs);
  }

  _hasValidId(id) {
    return typeof id === 'string' && id.trim().length > 0;
  }

  _isUniqueId(id) {
    return !this._objs.some((item) => item.id === id);
  }

  validateObj(obj) {
    if (!obj || typeof obj !== 'object') return false;
    if (!this._hasValidId(obj.id)) return false;
    if (typeof obj.description !== 'string' || obj.description.length === 0 || obj.description.length >= 200) return false;
    if (!(obj.createdAt instanceof Date) || Number.isNaN(obj.createdAt.getTime())) return false;
    if (typeof obj.author !== 'string' || obj.author.trim().length === 0) return false;
    if (typeof obj.from !== 'string' || obj.from.trim().length === 0) return false;
    if (typeof obj.to !== 'string' || obj.to.trim().length === 0) return false;
    if (typeof obj.price !== 'number' || obj.price <= 0) return false;
    if (typeof obj.seatsFree !== 'number' || obj.seatsFree < 0) return false;
    return true;
  }

  getObjs(skip = 0, top = 10, filterConfig = {}) {
    let result = [...this._objs];
    const cfg = filterConfig || {};

    if (cfg.author) {
      result = result.filter((t) => t.author.toLowerCase().includes(cfg.author.toLowerCase()));
    }
    if (cfg.from) {
      result = result.filter((t) => t.from.toLowerCase().includes(cfg.from.toLowerCase()));
    }
    if (cfg.to) {
      result = result.filter((t) => t.to.toLowerCase().includes(cfg.to.toLowerCase()));
    }
    if (typeof cfg.maxPrice === 'number' && cfg.maxPrice > 0) {
      result = result.filter((t) => t.price <= cfg.maxPrice);
    }

    if (cfg.sortBy === 'price') {
      result.sort((a, b) => a.price - b.price);
    } else if (cfg.sortBy === 'seats') {
      result.sort((a, b) => b.seatsFree - a.seatsFree);
    } else if (cfg.sortBy === 'date') {
      result.sort((a, b) => b.createdAt - a.createdAt);
    } else {
      result.sort((a, b) => Number(a.id) - Number(b.id));
    }

    const s = Math.max(0, Number(skip) || 0);
    const t = Math.max(0, Number(top) || 10);
    return result.slice(s, s + t);
  }

  getObj(id) {
    return this._objs.find((item) => item.id === id) || null;
  }

  addObj(obj) {
    if (!this.validateObj(obj) || !this._isUniqueId(obj.id)) return false;
    this._objs.push({ ...obj });
    return true;
  }

  addAll(objs) {
    const invalid = [];
    if (!Array.isArray(objs)) return invalid;
    objs.forEach((item) => {
      if (!this.addObj(item)) invalid.push(item);
    });
    return invalid;
  }

  editObj(id, patch) {
    const idx = this._objs.findIndex((item) => item.id === id);
    if (idx === -1 || !patch || typeof patch !== 'object') return false;
    const current = this._objs[idx];
    const updated = {
      ...current,
      ...patch,
      id: current.id,
      author: current.author,
      createdAt: current.createdAt,
    };
    if (!this.validateObj(updated)) return false;
    this._objs[idx] = updated;
    return true;
  }

  removeObj(id) {
    const idx = this._objs.findIndex((item) => item.id === id);
    if (idx === -1) return false;
    this._objs.splice(idx, 1);
    return true;
  }

  clear() {
    this._objs = [];
  }

  count() {
    return this._objs.length;
  }

  getAuthors() {
    return [...new Set(this._objs.map((t) => t.author))];
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TripList, INITIAL_TRIPS };
}
