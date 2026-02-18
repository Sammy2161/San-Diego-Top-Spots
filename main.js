$(document).ready(function () {
    $.getJSON("data.json", function(topSpots){
$.each(topSpots, function(index, spot) {    

        var row = '<tr>';
        row += '<td>' + spot.name + '</td>';
        row += '<td>' + spot.description + '</td>';

        var link = 'https://www.google.com/maps?q=' + spot.location[0] + ',' + spot.location[1];
        row += '<td><a href="' + link + '" target="_blank">Open in Map</a></td>';
        row += '</tr>';

        $('table').append(row);
    });
    });
});

