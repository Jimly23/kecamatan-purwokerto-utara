var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleMaps_1 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_karangwangkal_2 = new ol.format.GeoJSON();
var features_karangwangkal_2 = format_karangwangkal_2.readFeatures(json_karangwangkal_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_karangwangkal_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_karangwangkal_2.addFeatures(features_karangwangkal_2);
var lyr_karangwangkal_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_karangwangkal_2,
maxResolution:14.00223307613098,
 
                style: style_karangwangkal_2,
                popuplayertitle: 'karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/karangwangkal_2.png" /> karangwangkal'
            });
var format_balaidesakarangwangkal_3 = new ol.format.GeoJSON();
var features_balaidesakarangwangkal_3 = format_balaidesakarangwangkal_3.readFeatures(json_balaidesakarangwangkal_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_balaidesakarangwangkal_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_balaidesakarangwangkal_3.addFeatures(features_balaidesakarangwangkal_3);
var lyr_balaidesakarangwangkal_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_balaidesakarangwangkal_3,
maxResolution:7.00111653806549,
 
                style: style_balaidesakarangwangkal_3,
                popuplayertitle: 'balai desa karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/balaidesakarangwangkal_3.png" /> balai desa karangwangkal'
            });
var format_sekolahankarangwangkal_4 = new ol.format.GeoJSON();
var features_sekolahankarangwangkal_4 = format_sekolahankarangwangkal_4.readFeatures(json_sekolahankarangwangkal_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sekolahankarangwangkal_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sekolahankarangwangkal_4.addFeatures(features_sekolahankarangwangkal_4);
var lyr_sekolahankarangwangkal_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sekolahankarangwangkal_4,
maxResolution:7.00111653806549,
 
                style: style_sekolahankarangwangkal_4,
                popuplayertitle: 'sekolahan karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/sekolahankarangwangkal_4.png" /> sekolahan karangwangkal'
            });
var format_kesehatankarangwangkal_5 = new ol.format.GeoJSON();
var features_kesehatankarangwangkal_5 = format_kesehatankarangwangkal_5.readFeatures(json_kesehatankarangwangkal_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kesehatankarangwangkal_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kesehatankarangwangkal_5.addFeatures(features_kesehatankarangwangkal_5);
var lyr_kesehatankarangwangkal_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kesehatankarangwangkal_5,
maxResolution:7.00111653806549,
 
                style: style_kesehatankarangwangkal_5,
                popuplayertitle: 'kesehatan karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/kesehatankarangwangkal_5.png" /> kesehatan karangwangkal'
            });
var format_kuburanKarangwangkal_6 = new ol.format.GeoJSON();
var features_kuburanKarangwangkal_6 = format_kuburanKarangwangkal_6.readFeatures(json_kuburanKarangwangkal_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_kuburanKarangwangkal_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_kuburanKarangwangkal_6.addFeatures(features_kuburanKarangwangkal_6);
var lyr_kuburanKarangwangkal_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_kuburanKarangwangkal_6,
maxResolution:7.00111653806549,
 
                style: style_kuburanKarangwangkal_6,
                popuplayertitle: 'kuburan Karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/kuburanKarangwangkal_6.png" /> kuburan Karangwangkal'
            });
var format_batasdesakarangwangkal_7 = new ol.format.GeoJSON();
var features_batasdesakarangwangkal_7 = format_batasdesakarangwangkal_7.readFeatures(json_batasdesakarangwangkal_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batasdesakarangwangkal_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batasdesakarangwangkal_7.addFeatures(features_batasdesakarangwangkal_7);
var lyr_batasdesakarangwangkal_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batasdesakarangwangkal_7, 
                style: style_batasdesakarangwangkal_7,
                popuplayertitle: 'batas desa karangwangkal',
                interactive: true,
                title: '<img src="styles/legend/batasdesakarangwangkal_7.png" /> batas desa karangwangkal'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_karangwangkal_2.setVisible(true);lyr_balaidesakarangwangkal_3.setVisible(true);lyr_sekolahankarangwangkal_4.setVisible(true);lyr_kesehatankarangwangkal_5.setVisible(true);lyr_kuburanKarangwangkal_6.setVisible(true);lyr_batasdesakarangwangkal_7.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_GoogleMaps_1,lyr_karangwangkal_2,lyr_balaidesakarangwangkal_3,lyr_sekolahankarangwangkal_4,lyr_kesehatankarangwangkal_5,lyr_kuburanKarangwangkal_6,lyr_batasdesakarangwangkal_7];
lyr_karangwangkal_2.set('fieldAliases', {'GID_4': 'GID_4', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'GID_3': 'GID_3', 'NAME_3': 'NAME_3', 'NAME_4': 'NAME_4', 'VARNAME_4': 'VARNAME_4', 'TYPE_4': 'TYPE_4', 'ENGTYPE_4': 'ENGTYPE_4', 'CC_4': 'CC_4', });
lyr_balaidesakarangwangkal_3.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_sekolahankarangwangkal_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_kesehatankarangwangkal_5.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_kuburanKarangwangkal_6.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_batasdesakarangwangkal_7.set('fieldAliases', {'GID_4': 'GID_4', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'GID_3': 'GID_3', 'NAME_3': 'NAME_3', 'NAME_4': 'NAME_4', 'VARNAME_4': 'VARNAME_4', 'TYPE_4': 'TYPE_4', 'ENGTYPE_4': 'ENGTYPE_4', 'CC_4': 'CC_4', });
lyr_karangwangkal_2.set('fieldImages', {'GID_4': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'GID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'NAME_4': 'TextEdit', 'VARNAME_4': 'TextEdit', 'TYPE_4': 'TextEdit', 'ENGTYPE_4': 'TextEdit', 'CC_4': 'TextEdit', });
lyr_balaidesakarangwangkal_3.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_sekolahankarangwangkal_4.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_kesehatankarangwangkal_5.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_kuburanKarangwangkal_6.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_batasdesakarangwangkal_7.set('fieldImages', {'GID_4': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'GID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'NAME_4': 'TextEdit', 'VARNAME_4': 'TextEdit', 'TYPE_4': 'TextEdit', 'ENGTYPE_4': 'TextEdit', 'CC_4': 'TextEdit', });
lyr_karangwangkal_2.set('fieldLabels', {'GID_4': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'GID_3': 'no label', 'NAME_3': 'no label', 'NAME_4': 'inline label - always visible', 'VARNAME_4': 'no label', 'TYPE_4': 'no label', 'ENGTYPE_4': 'no label', 'CC_4': 'no label', });
lyr_balaidesakarangwangkal_3.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_sekolahankarangwangkal_4.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_kesehatankarangwangkal_5.set('fieldLabels', {'id': 'header label - visible with data', 'nama': 'inline label - always visible', });
lyr_kuburanKarangwangkal_6.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_batasdesakarangwangkal_7.set('fieldLabels', {'GID_4': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'GID_3': 'no label', 'NAME_3': 'no label', 'NAME_4': 'no label', 'VARNAME_4': 'no label', 'TYPE_4': 'no label', 'ENGTYPE_4': 'no label', 'CC_4': 'no label', });
lyr_batasdesakarangwangkal_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'screen';
});