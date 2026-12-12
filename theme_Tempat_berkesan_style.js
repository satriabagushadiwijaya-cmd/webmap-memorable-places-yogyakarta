var size = 0;
var placement = 'point';

var style_Tempat_berkesan_3 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("");
    var labelFont = "600 13px 'Poppins', 'Segoe UI', sans-serif";
    var labelFill = "#0f2a44";
    var bufferColor = "#ffffff";
    var bufferWidth = 4;
    var textAlign = 'left';
    var offsetX = 16;
    var offsetY = -14;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';
    if (feature.get("NAME") !== null) {
        labelText = String(feature.get("NAME"));
    }
    var style = [ new ol.style.Style({
        image: new ol.style.Icon({
                  imgSize: [48, 64],
                  scale: 0.6,
                  anchor: [24, 62],
                  anchorXUnits: "pixels",
                  anchorYUnits: "pixels",
                  rotation: 0.0,
                  src: "styles/theme_pin.svg"
            }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];

    return style;
};
