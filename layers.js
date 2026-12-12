var wms_layers = [];


        var lyr_pnvkarte_0 = new ol.layer.Tile({
            'title': 'Basemap: ÖPNVKarte (OpenStreetMap)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.xn--pnvkarte-m4a.de/">© Öpnvkarte, CC-BY-SA</a>',
                url: 'https://tileserver.memomaps.de/tilegen/{z}/{x}/{y}.png'
            })
        });
var format_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1 = new ol.format.GeoJSON();
var features_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1 = format_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1.readFeatures(json_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1.addFeatures(features_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1);
var lyr_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1, 
                style: style_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1,
                popuplayertitle: 'Village Boundaries',
                interactive: false,
    title: 'Village Boundaries<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_0.png" /> 0<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_1.png" /> Baciro<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_2.png" /> Bangunharjo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_3.png" /> Banguntapan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_4.png" /> Bausasran<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_5.png" /> Bener<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_6.png" /> Brontokusuman<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_7.png" /> Bumijo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_8.png" /> Caturtunggal<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_9.png" /> Cokrodiningratan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_10.png" /> Demangan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_11.png" /> Gedongkiwo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_12.png" /> Giwangan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_13.png" /> Gowongan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_14.png" /> Jagalan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_15.png" /> Kadiraten<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_16.png" /> Karangwaru<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_17.png" /> Kepatihan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_18.png" /> Klitren<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_19.png" /> Kotabaru<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_20.png" /> Kricak<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_21.png" /> Mantrijero<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_22.png" /> Mujamuju<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_23.png" /> Ngamprilan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_24.png" /> Ngestiharjo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_25.png" /> Ngurasan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_26.png" /> Notorrajan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_27.png" /> Pandeyan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_28.png" /> Prawirodirjan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_29.png" /> Prenggan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_30.png" /> Purbayan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_31.png" /> Ranembahan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_32.png" /> Ranggungharjo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_33.png" /> Ratangruluhan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_34.png" /> Ratehan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_35.png" /> Rejowinangun<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_36.png" /> Ringgokusuman<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_37.png" /> Sinduadi<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_38.png" /> Singosaren<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_39.png" /> Smaki<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_40.png" /> Sosromenduran<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_41.png" /> Surokarsan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_42.png" /> Surosutan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_43.png" /> Suryatmajan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_44.png" /> Suryodiningrata<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_45.png" /> Tahunan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_46.png" /> Tamanan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_47.png" /> Tegalranggung<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_48.png" /> Tegalrejo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_49.png" /> Terban<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_50.png" /> Tirtonirmolo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_51.png" /> Trihanggo<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_52.png" /> Wapungboto<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_53.png" /> Wirobrajan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_54.png" /> Wirogunan<br />\
    <img src="styles/legend/BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1_55.png" /> <br />' });
var format_BahanPraktikumM1220261118JALAN_LN_25Kshp_2 = new ol.format.GeoJSON();
var features_BahanPraktikumM1220261118JALAN_LN_25Kshp_2 = format_BahanPraktikumM1220261118JALAN_LN_25Kshp_2.readFeatures(json_BahanPraktikumM1220261118JALAN_LN_25Kshp_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BahanPraktikumM1220261118JALAN_LN_25Kshp_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BahanPraktikumM1220261118JALAN_LN_25Kshp_2.addFeatures(features_BahanPraktikumM1220261118JALAN_LN_25Kshp_2);
var lyr_BahanPraktikumM1220261118JALAN_LN_25Kshp_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BahanPraktikumM1220261118JALAN_LN_25Kshp_2, 
                style: style_BahanPraktikumM1220261118JALAN_LN_25Kshp_2,
                popuplayertitle: 'Roads',
                interactive: false,
                title: '<img src="styles/legend/BahanPraktikumM1220261118JALAN_LN_25Kshp_2.png" /> Roads'
            });
var format_Tempat_berkesan_3 = new ol.format.GeoJSON();
var features_Tempat_berkesan_3 = format_Tempat_berkesan_3.readFeatures(json_Tempat_berkesan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tempat_berkesan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tempat_berkesan_3.addFeatures(features_Tempat_berkesan_3);
var lyr_Tempat_berkesan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tempat_berkesan_3, 
                style: style_Tempat_berkesan_3,
                popuplayertitle: 'Memorable Places in Yogyakarta',
                interactive: true,
                title: '<img src="styles/legend/Tempat_berkesan_3.png" /> Memorable Places'
            });

lyr_pnvkarte_0.setVisible(true);lyr_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1.setVisible(true);lyr_BahanPraktikumM1220261118JALAN_LN_25Kshp_2.setVisible(true);lyr_Tempat_berkesan_3.setVisible(true);
var layersList = [lyr_pnvkarte_0,lyr_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1,lyr_BahanPraktikumM1220261118JALAN_LN_25Kshp_2,lyr_Tempat_berkesan_3];
lyr_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_BahanPraktikumM1220261118JALAN_LN_25Kshp_2.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_Tempat_berkesan_3.set('fieldAliases', {'NO': 'NO', 'NAME': 'NAME', 'CATEGORY': 'CATEGORY', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'UTM_X': 'UTM_X', 'UTM_Y': 'UTM_Y', 'DESCRIPTION': 'DESCRIPTION', 'PHOTO': 'PHOTO', 'POPUP': 'POPUP', });
lyr_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_BahanPraktikumM1220261118JALAN_LN_25Kshp_2.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_Tempat_berkesan_3.set('fieldImages', {'NO': 'TextEdit', 'NAME': 'TextEdit', 'CATEGORY': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'UTM_X': 'TextEdit', 'UTM_Y': 'TextEdit', 'DESCRIPTION': 'TextEdit', 'PHOTO': 'TextEdit', 'POPUP': 'TextEdit', });
lyr_BahanPraktikumM1220261118ADMINISTRASIDESA_AR_25Kshp_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_BahanPraktikumM1220261118JALAN_LN_25Kshp_2.set('fieldLabels', {'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_Tempat_berkesan_3.set('fieldLabels', {'NO': 'hidden field', 'NAME': 'hidden field', 'CATEGORY': 'hidden field', 'LATITUDE': 'hidden field', 'LONGITUDE': 'hidden field', 'UTM_X': 'hidden field', 'UTM_Y': 'hidden field', 'DESCRIPTION': 'hidden field', 'PHOTO': 'hidden field', 'POPUP': 'no label', });
lyr_Tempat_berkesan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});