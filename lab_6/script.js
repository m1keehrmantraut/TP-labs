var currentUser = 'Соломевич Михаил';

const App = (function () {
  const model = new TripList(INITIAL_TRIPS);
  const view = new TripView('trips-container', 'user-badge', 'filter-author');
  let activeFilter = {};

  function refresh() {
    view.renderUser(currentUser);
    view.renderFilterAuthors(model.getAuthors());
    view.renderTrips(model.getObjs(0, 10, activeFilter), currentUser);
  }

  refresh();

  return {
    model,
    getObjs: (skip = 0, top = 10, filter = {}) => model.getObjs(skip, top, filter),
    addObj(obj) {
      const ok = model.addObj(obj);
      if (ok) refresh();
      return ok;
    },
    editObj(id, patch) {
      const ok = model.editObj(id, patch);
      if (ok) refresh();
      return ok;
    },
    removeObj(id) {
      const ok = model.removeObj(id);
      if (ok) refresh();
      return ok;
    },
    setUser(user) {
      currentUser = user;
      refresh();
    },
    filter(filterConfig = {}) {
      activeFilter = filterConfig;
      refresh();
    },
  };
})();
