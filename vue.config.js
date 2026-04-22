const webpack = require('webpack')
const path = require('path')
const appData = require('./data.json')
const shops = require('./src/data/shops')

function resolve(dir) {
  return path.join(__dirname, dir)
}

function getShopData(id) {
  const shopId = parseInt(id) || 0
  if (shops[shopId]) {
    return shops[shopId]
  }
  return {
    seller: appData.seller,
    goods: appData.goods,
    ratings: appData.ratings
  }
}

module.exports = {
  css: {
    loaderOptions: {
      stylus: {
        'resolve url': true,
        'import': [
          './src/theme'
        ]
      }
    }
  },
  pluginOptions: {
    'cube-ui': {
      postCompile: true,
      theme: true
    }
  },
  devServer: {
    before(app) {
      app.get('/api/seller', function (req, res) {
        const shopData = getShopData(req.query.id)
        res.json({
          errno: 0,
          data: shopData.seller || appData.seller
        })
      })
      app.get('/api/goods', function (req, res) {
        const shopData = getShopData(req.query.id)
        res.json({
          errno: 0,
          data: shopData.goods || appData.goods
        })
      })
      app.get('/api/ratings', function (req, res) {
        const shopData = getShopData(req.query.id)
        res.json({
          errno: 0,
          data: shopData.ratings || appData.ratings
        })
      })
    }
  },
  chainWebpack(config) {
    config.resolve.alias
      .set('components', resolve('src/components'))
      .set('common', resolve('src/common'))
      .set('api', resolve('src/api'))

    config.plugin('context')
      .use(webpack.ContextReplacementPlugin,
        [/moment[/\\]locale$/, /zh-cn/])
  },
  baseUrl: ''
}
