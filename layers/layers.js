var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_rgb_panneaux_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'rgb_panneaux<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/rgb_panneaux_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1919862.724244, 1658308.886105, -1919705.526540, 1658468.068492]
        })
    });
var format_Panneaux_2 = new ol.format.GeoJSON();
var features_Panneaux_2 = format_Panneaux_2.readFeatures(json_Panneaux_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Panneaux_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Panneaux_2.addFeatures(features_Panneaux_2);
var lyr_Panneaux_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Panneaux_2, 
                style: style_Panneaux_2,
                popuplayertitle: 'Panneaux',
                interactive: true,
                title: '<img src="styles/legend/Panneaux_2.png" /> Panneaux'
            });
var lyr_Extract_panneaux_dfectueux_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Extract_panneaux_défectueux<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Extract_panneaux_dfectueux_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1919835.348332, 1658344.211448, -1919721.726421, 1658416.505967]
        })
    });
var format_Anomalies_4 = new ol.format.GeoJSON();
var features_Anomalies_4 = format_Anomalies_4.readFeatures(json_Anomalies_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Anomalies_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Anomalies_4.addFeatures(features_Anomalies_4);
var lyr_Anomalies_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Anomalies_4, 
                style: style_Anomalies_4,
                popuplayertitle: 'Anomalies',
                interactive: true,
    title: 'Anomalies<br />\
    <img src="styles/legend/Anomalies_4_0.png" /> DiodePattern<br />\
    <img src="styles/legend/Anomalies_4_1.png" /> Multicell<br />\
    <img src="styles/legend/Anomalies_4_2.png" /> Panneaux en panne ou autre cause<br />\
    <img src="styles/legend/Anomalies_4_3.png" /> Soiling<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_rgb_panneaux_1.setVisible(true);lyr_Panneaux_2.setVisible(true);lyr_Extract_panneaux_dfectueux_3.setVisible(true);lyr_Anomalies_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_rgb_panneaux_1,lyr_Panneaux_2,lyr_Extract_panneaux_dfectueux_3,lyr_Anomalies_4];
lyr_Panneaux_2.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Anomalies_4.set('fieldAliases', {'id': 'id', 'T_anomalie': 'T_anomalie', });
lyr_Panneaux_2.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Anomalies_4.set('fieldImages', {'id': 'TextEdit', 'T_anomalie': 'TextEdit', });
lyr_Panneaux_2.set('fieldLabels', {'Shape_Leng': 'no label', 'Shape_Area': 'inline label - visible with data', });
lyr_Anomalies_4.set('fieldLabels', {'id': 'inline label - visible with data', 'T_anomalie': 'no label', });
lyr_Anomalies_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});