// Dated colonial areas share the Native territory layer, renderer, and popup.
{
  const styles = {
    english: {color:'#b32932', weight:1, fillOpacity:0.28},
    dutch: {color:'#c15c0a', weight:1, fillOpacity:0.28},
    'deed-extent': {color:'#885a23', weight:2, fillOpacity:0.16, dashArray:'5 4'},
    'territorial-claim': {color:'#60447f', weight:2, fillOpacity:0.045, dashArray:'11 7'},
    'royal-district': {color:'#495765', weight:2, fillOpacity:0.045, dashArray:'11 3 2 3'},
  };
  const polygons = window.authorityRecords
    .filter(record => record.ring && styles[record.status])
    .map(record => {
      const style = styles[record.status];
      const polygon = addPolygonToMap({
        name: record.name,
        overlay: 'Territories',
        dated: true,
        outlineClick: record.status === 'territorial-claim' || record.status === 'royal-district',
        coords: record.ring.map(point => map.unproject(point, 5)),
        style: {...style, fillColor: style.color},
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
