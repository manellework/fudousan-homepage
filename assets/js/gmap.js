/**
 * Google Map functions for fixed maps
 */

function initializeMap(mapID, address) {
  var geocoder = new google.maps.Geocoder();
  var mapProp = {
    zoom: 15,
    mapTypeId: google.maps.MapTypeId.ROADMAP,
  };
  var infowindow = new google.maps.InfoWindow();

  var map = new google.maps.Map(document.getElementById(mapID), mapProp);
  codeAddress(geocoder, map, infowindow, address);
}

//google.maps.event.addDomListener(window, 'load', initialize);

codeAddress = function codeAddress(geocoder, map, infowindow, address) {
  geocoder.geocode({ address: address }, function (results, status) {
    if (status === google.maps.GeocoderStatus.OK) {
      var location = results[0].geometry.location;

      var marker = new google.maps.Marker({
        map: map,
        position: location,
        title: "Click to zoom",
      });

      map.setCenter(location);

      var content = `
                <p style="color: var(--bs-body-color);">
                    ${address}
                </p>
            `;

      infowindow.setContent(content);
      infowindow.open(map, marker);

      google.maps.event.addListener(marker, "click", function () {
        map.setZoom(12);
        map.setCenter(marker.getPosition());
      });
    } else {
      alert("Geocode was not successful for the following reason: " + status);
    }
  });
};

window.onload = function () {
  initializeMap(
    "google-map-footer",
    "〒391-0002　長野県茅野市塚原１丁目１４番４３号",
  );
};
