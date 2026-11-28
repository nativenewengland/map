// Dated colonial areas share the Native territory layer, renderer, and popup.
{
  const colors = {english: '#b32932', dutch: '#c15c0a', 'deed-extent': '#885a23'};
  const polygons = window.authorityRecords
    .filter(record => record.ring && colors[record.status])
    .map(record => {
      const color = colors[record.status];
      const polygon = addPolygonToMap({
        name: record.name,
        overlay: 'Territories',
        dated: true,
        coords: record.ring.map(point => map.unproject(point, 5)),
        style: record.status === 'deed-extent'
          ? {color, fillColor: color, weight: 2, fillOpacity: 0.16, dashArray: '5 4'}
          : {color, fillColor: color, weight: 1, fillOpacity: 0.28},
        description: record.detail + '<br><a href="' + record.url + '">Historical source</a>',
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
