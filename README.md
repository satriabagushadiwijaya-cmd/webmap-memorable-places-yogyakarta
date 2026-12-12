# Memorable Places in Yogyakarta — Interactive Web Map

An interactive web map of ten places in Yogyakarta that hold personal meaning to me, from the stations I travel through to the heritage sites that shaped my view of the city. Click any marker to see a photo, a short story, and its coordinates.

**Live map:** https://satriabagushadiwijaya-cmd.github.io/webmap-memorable-places-yogyakarta/

![Preview](preview.png)

## What I did
- Compiled point data for 10 locations with geographic (WGS 84) and projected (UTM zone 49S) coordinates, then imported it into QGIS as a point layer.
- Styled the map with village boundaries and a road network from the Indonesian 1:25,000 base map (RBI), on top of an OpenStreetMap-based basemap (ÖPNVKarte).
- Designed card-style popups with HTML and CSS, including photos, categories, and coordinates.
- Exported the project with **qgis2web** (OpenLayers) and customised the exported styles, header, and popup theme.
- Published as a static site with GitHub Pages.

## Tools
QGIS · qgis2web · OpenLayers · HTML/CSS/JavaScript · GitHub Pages

## Project structure
- `index.html` main page
- `Tempat_berkesan_3.js`, `layers.js` and the other layer files: GeoJSON data and layer setup
- `theme_*_style.js`, `legend/`: symbology and legend images
- `custom-theme.css`: custom theme for the header, controls and place-card popups
- `*.jpg`: place photos shown in the popups

## Context
Built as part of the Cartographic Visualization practicum, Department of Geodetic Engineering, Universitas Gadjah Mada.

Basemap © ÖPNVKarte, data © OpenStreetMap contributors (CC-BY-SA).
