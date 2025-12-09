// Maplibre GL JSを使用してウェブ地図を作成するJavaScriptファイル

// 新しい地図オブジェクトを作成します
const map = new maplibregl.Map({
    // container: 地図を表示するHTML要素のIDを指定
    // index.htmlの<div id="map"></div>に地図が表示されます
    container: 'map',

    // style: 地図の見た目（スタイル）を決めるURL
    style: {
      version: 8,

      // ソース。地図データの取得元を指定
      sources: {
        // raster
        'raster-source': {
          type: 'raster',
          tiles: [
            'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',
          ],
          tileSize: 256,
          attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank">地理院タイルテスト</a>',
        },
        'kokudosuchi-1': {
          type: 'geojson',
          data: './data1.geojson',
        }
      },

      // レイヤ。配置順に描画される
      layers: [
        // ベースマップ
        {
          id: 'basemap',
          source: 'raster-source',
          type: 'raster',
        },

        // 国土数値情報のレイヤ。とりあえずポリゴンを表示してみる
        {
          id: 'kokudosuchi-fill-layer',
          source: 'kokudosuchi-1',
          type: 'fill',
          filter: ['==', '$type', 'Polygon'], // ポリゴンのみを対象
          paint: {
            'fill-color': [
              'case',
              ['==', ['get', 'A31a_205'], 1],
              'blue',
              ['==', ['get', 'A31a_205'], 2],
              'yellow',
              'red'
            ],
            'fill-opacity': 0.6,
          }
        },

        //  シンボルレイヤーを作る
        {
          id: 'kokudosuchi-symbol-layer',
          source: 'kokudosuchi-1',
          type: 'symbol',
          layout: {
            'text-field': [
              'concat',
              '浸水ランク',
              ['get', 'A31a_205'],
            ],
          },
          paint: {
            'text-halo-color': 'white',
            'text-halo-width': 3,
          },
        }
      ]
    },

    // center: 地図の初期表示位置を経度・緯度で指定
    // [経度, 緯度] の順番で指定します
    center: [139.6917, 35.6895], // 東京駅付近

    // zoom: 地図の初期ズームレベルを指定
    // 数値が大きいほど拡大表示されます
    zoom: 1,

    // hash: URLのハッシュ部分に地図の位置情報を反映させるかどうか
    hash: true,

    // maxZoom: 12,
    // minZoom: 4,
});

// クリックした時のインタラクション
map.on('click', function (e) {
    // const features = map.queryRenderedFeatures(e.point, { layers: ['my-data_circle-layer', 'my-data_symbol-layer'] });
    // if(features.length > 0){
    //     const feature = features[0];
    //     alert('クリックした地物:\n' + feature.properties.name);
    // }
})

