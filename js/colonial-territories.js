// Dated colonial areas share the Native territory layer, renderer, and popup.
{
  const controls = {
    english: {color: '#b32932', label: 'English control'},
    dutch: {color: '#c15c0a', label: 'Dutch control'},
  };
  const eventStatuses = new Set(['claim', 'deed-extent', 'territorial-claim', 'royal-district']);
  for (const record of window.authorityRecords) {
    if (eventStatuses.has(record.status) || (record.ring && controls[record.status])) {
      registerTimelineNews(record.from, record.name + ' — ' + record.detail, record.url);
    }
  }
  const polygons = window.authorityRecords
    .filter(record => record.ring && controls[record.status])
    .map(record => {
      const {color, label} = controls[record.status];
      const polygon = addPolygonToMap({
        name: record.name,
        overlay: 'Territories',
        dated: true,
        popupTitle: label,
        coords: record.ring.map(point => map.unproject(point, 5)),
        style: {color, fillColor: color, weight: 1, fillOpacity: 0.28},
      });
      return {record, polygon};
    });

  function updateColonialTerritories(date) {
    for (const {record, polygon} of polygons) {
      const visible = date >= record.from && (!record.until || date < record.until);
      if (visible && !territoryMarkersLayer.hasLayer(polygon)) territoryMarkersLayer.addLayer(polygon);
      if (!visible && territoryMarkersLayer.hasLayer(polygon)) territoryMarkersLayer.removeLayer(polygon);
    }
  }

  document.addEventListener('mapdatechange', event => updateColonialTerritories(event.detail));
  updateColonialTerritories(dateField.value);
}
