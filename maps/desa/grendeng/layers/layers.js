var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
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
var format_Rw_2 = new ol.format.GeoJSON();
var features_Rw_2 = format_Rw_2.readFeatures(json_Rw_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rw_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rw_2.addFeatures(features_Rw_2);
var lyr_Rw_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rw_2,
maxResolution:7.00111653806549,
 
                style: style_Rw_2,
                popuplayertitle: 'Rw',
                interactive: true,
    title: 'Rw<br />\
    <img src="styles/legend/Rw_2_0.png" /> <br />\
    <img src="styles/legend/Rw_2_1.png" /> Rw 1<br />\
    <img src="styles/legend/Rw_2_2.png" /> RW 2<br />\
    <img src="styles/legend/Rw_2_3.png" /> RW 3<br />\
    <img src="styles/legend/Rw_2_4.png" /> Rw 4<br />\
    <img src="styles/legend/Rw_2_5.png" /> RW 5<br />\
    <img src="styles/legend/Rw_2_6.png" /> RW 6<br />\
    <img src="styles/legend/Rw_2_7.png" /> RW 7<br />\
    <img src="styles/legend/Rw_2_8.png" /> RW 8<br />' });
var format_DesaGrendeng_3 = new ol.format.GeoJSON();
var features_DesaGrendeng_3 = format_DesaGrendeng_3.readFeatures(json_DesaGrendeng_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaGrendeng_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaGrendeng_3.addFeatures(features_DesaGrendeng_3);
var lyr_DesaGrendeng_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaGrendeng_3,
maxResolution:14.00223307613098,
 
                style: style_DesaGrendeng_3,
                popuplayertitle: 'Desa Grendeng',
                interactive: true,
                title: '<img src="styles/legend/DesaGrendeng_3.png" /> Desa Grendeng'
            });
var format_BalaidesaGrendeng_4 = new ol.format.GeoJSON();
var features_BalaidesaGrendeng_4 = format_BalaidesaGrendeng_4.readFeatures(json_BalaidesaGrendeng_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BalaidesaGrendeng_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BalaidesaGrendeng_4.addFeatures(features_BalaidesaGrendeng_4);
var lyr_BalaidesaGrendeng_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BalaidesaGrendeng_4,
maxResolution:5.5,
 
                style: style_BalaidesaGrendeng_4,
                popuplayertitle: 'Balai desa Grendeng',
                interactive: true,
                title: '<img src="styles/legend/BalaidesaGrendeng_4.png" /> Balai desa Grendeng'
            });
var format_rumahsaya_5 = new ol.format.GeoJSON();
var features_rumahsaya_5 = format_rumahsaya_5.readFeatures(json_rumahsaya_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rumahsaya_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rumahsaya_5.addFeatures(features_rumahsaya_5);
var lyr_rumahsaya_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rumahsaya_5,
maxResolution:5.5,
 
                style: style_rumahsaya_5,
                popuplayertitle: 'rumah saya',
                interactive: true,
                title: '<img src="styles/legend/rumahsaya_5.png" /> rumah saya'
            });
var format_pendidikan_6 = new ol.format.GeoJSON();
var features_pendidikan_6 = format_pendidikan_6.readFeatures(json_pendidikan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pendidikan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pendidikan_6.addFeatures(features_pendidikan_6);
var lyr_pendidikan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pendidikan_6,
maxResolution:5.5,
 
                style: style_pendidikan_6,
                popuplayertitle: 'pendidikan',
                interactive: true,
                title: '<img src="styles/legend/pendidikan_6.png" /> pendidikan'
            });
var format_klinik_7 = new ol.format.GeoJSON();
var features_klinik_7 = format_klinik_7.readFeatures(json_klinik_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_klinik_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_klinik_7.addFeatures(features_klinik_7);
var lyr_klinik_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_klinik_7,
maxResolution:5.5,
 
                style: style_klinik_7,
                popuplayertitle: 'klinik',
                interactive: true,
                title: '<img src="styles/legend/klinik_7.png" /> klinik'
            });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_GoogleMaps_1.setVisible(true);lyr_Rw_2.setVisible(true);lyr_DesaGrendeng_3.setVisible(true);lyr_BalaidesaGrendeng_4.setVisible(true);lyr_rumahsaya_5.setVisible(true);lyr_pendidikan_6.setVisible(true);lyr_klinik_7.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_GoogleMaps_1,lyr_Rw_2,lyr_DesaGrendeng_3,lyr_BalaidesaGrendeng_4,lyr_rumahsaya_5,lyr_pendidikan_6,lyr_klinik_7];
lyr_Rw_2.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_DesaGrendeng_3.set('fieldAliases', {'GID_4': 'GID_4', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'GID_3': 'GID_3', 'NAME_3': 'NAME_3', 'NAME_4': 'NAME_4', 'VARNAME_4': 'VARNAME_4', 'TYPE_4': 'TYPE_4', 'ENGTYPE_4': 'ENGTYPE_4', 'CC_4': 'CC_4', });
lyr_BalaidesaGrendeng_4.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_rumahsaya_5.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_pendidikan_6.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_klinik_7.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_Rw_2.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_DesaGrendeng_3.set('fieldImages', {'GID_4': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'GID_3': 'TextEdit', 'NAME_3': 'TextEdit', 'NAME_4': 'TextEdit', 'VARNAME_4': 'TextEdit', 'TYPE_4': 'TextEdit', 'ENGTYPE_4': 'TextEdit', 'CC_4': 'TextEdit', });
lyr_BalaidesaGrendeng_4.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_rumahsaya_5.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_pendidikan_6.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_klinik_7.set('fieldImages', {'id': 'TextEdit', 'nama': 'TextEdit', });
lyr_Rw_2.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_DesaGrendeng_3.set('fieldLabels', {'GID_4': 'no label', 'GID_0': 'no label', 'COUNTRY': 'no label', 'GID_1': 'no label', 'NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'GID_3': 'no label', 'NAME_3': 'no label', 'NAME_4': 'inline label - always visible', 'VARNAME_4': 'no label', 'TYPE_4': 'no label', 'ENGTYPE_4': 'no label', 'CC_4': 'no label', });
lyr_BalaidesaGrendeng_4.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_rumahsaya_5.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_pendidikan_6.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_klinik_7.set('fieldLabels', {'id': 'no label', 'nama': 'inline label - always visible', });
lyr_klinik_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});