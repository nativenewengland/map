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

  const grantBoundaries = L.layerGroup();
  geographyControl.addOverlay(grantBoundaries, 'Land deeds and claims');
  const grantStatuses = new Set(['claim', 'deed-extent', 'territorial-claim']);
  const grants = window.authorityRecords
    .filter(record => (record.ring || record.boundary) && grantStatuses.has(record.status))
    .map(record => ({
      record,
      layer: (record.boundary ? L.polyline : L.polygon)(
        record.boundary
          ? record.boundary.map(segment => segment.map(point => map.unproject(point, 5)))
          : record.ring.map(point => map.unproject(point, 5)), {
        renderer: record.ring ? territoryRenderer : undefined, color: '#885a23', weight: 2,
        dashArray: '5 4', fillOpacity: 0.08, bubblingMouseEvents: false,
      }).bindPopup(() => {
        const popup = document.createElement('div');
        const title = document.createElement('strong');
        title.textContent = record.name;
        const detail = document.createElement('p');
        detail.textContent = record.detail;
        const source = document.createElement('a');
        source.textContent = 'Source';
        source.href = record.url;
        source.target = '_blank';
        source.rel = 'noopener';
        popup.append(title, detail, source);
        return popup;
      }),
    }));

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
    for (const {record, layer} of grants) {
      const visible = isActive(record);
      if (visible && !grantBoundaries.hasLayer(layer)) grantBoundaries.addLayer(layer);
      if (!visible && grantBoundaries.hasLayer(layer)) grantBoundaries.removeLayer(layer);
    }
  }

  document.addEventListener('mapdatechange', event => updateColonialTerritories(event.detail));
  updateColonialTerritories(dateField.value);
}
