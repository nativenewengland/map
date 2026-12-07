// Dated colonial areas share the Native territory layer, renderer, and popup.
{
  const controls = {
    english: {color: '#b32932', label: 'English control'},
    dutch: {color: '#c15c0a', label: 'Dutch control'},
  };
  const eventStatuses = new Set(['claim', 'deed-extent', 'territorial-claim', 'royal-district', 'historical-map']);
  function mappedAuthority(record) {
    if (record.status === 'contested' && record.territoryLabel) {
      return {color: '#76458e', label: record.territoryLabel, dashArray: '2 4'};
    }
    if (record.status === 'indigenous' && record.territoryLabel) {
      return {color: '#28704a', label: record.territoryLabel, dashArray: '5 3'};
    }
    return controls[record.status];
  }
  for (const record of window.authorityRecords) {
    if (record.timelineEvent || eventStatuses.has(record.status) || (record.ring && (mappedAuthority(record) || record.status === 'contested'))) {
      registerTimelineNews(record.from, record.name + ' — ' + record.detail, record.url);
    }
  }
  const polygons = window.authorityRecords
    .filter(record => record.ring && mappedAuthority(record))
    .map(record => {
      const {color, label, dashArray} = mappedAuthority(record);
      const merged = Object.hasOwn(controls, record.status);
      const polygon = addPolygonToMap({
        name: record.name,
        overlay: 'Territories',
        dated: true,
        popupTitle: label,
        coords: record.ring.map(point => map.unproject(point, 5)),
        style: {color, fillColor: color, weight: 1, opacity: merged ? 0 : 1,
          fillOpacity: merged ? 0 : 0.28, dashArray},
      });
      return {record, polygon};
    });

  // Draw a single footprint per authority. The original polygons still receive
  // clicks so the dated records keep their individual popups.
  const footprints = Object.entries(controls).map(([status, {color}]) => ({
    status,
    active: [],
    layer: L.polygon([], {
      color, fillColor: color, weight: 1, fillOpacity: 0.28, interactive: false, renderer: territoryRenderer,
    }).addTo(territoryMarkersLayer),
  }));

  function updateColonialTerritories(date) {
    const isActive = record => date >= record.from && (!record.until || date < record.until);
    for (const footprint of footprints) {
      const active = polygons.filter(({record}) => record.status === footprint.status && isActive(record));
      if (active.length === footprint.active.length && active.every((entry, i) => entry === footprint.active[i])) continue;
      const union = active.length ? polygonClipping.union(...active.map(({record}) => [record.ring])) : [];
      footprint.layer.setLatLngs(union.map(polygon => polygon.map(ring =>
        ring.map(point => map.unproject(point, 5)))));
      footprint.active = active;
    }
    for (const {record, polygon} of polygons) {
      const visible = isActive(record);
      if (visible && !territoryMarkersLayer.hasLayer(polygon)) territoryMarkersLayer.addLayer(polygon);
      if (!visible && territoryMarkersLayer.hasLayer(polygon)) territoryMarkersLayer.removeLayer(polygon);
    }
  }

  document.addEventListener('mapdatechange', event => updateColonialTerritories(event.detail));
  updateColonialTerritories(dateField.value);
}
