const appData = require('../../data.json')

function createFood(name, price, description, icon, type = -1) {
  return {
    name,
    price,
    oldPrice: '',
    description: description || '',
    sellCount: Math.floor(Math.random() * 500) + 50,
    rating: Math.floor(Math.random() * 20) + 80,
    info: '',
    ratings: [],
    icon: icon || 'https://picsum.photos/114/114?random=' + Math.floor(Math.random() * 1000),
    image: icon || 'https://picsum.photos/750/750?random=' + Math.floor(Math.random() * 1000)
  }
}

function createGoods(shopName) {
  return [
    {
      name: '热销榜',
      type: -1,
      foods: [
        createFood(shopName + '招牌套餐1', 28, '招牌推荐必点'),
        createFood(shopName + '招牌套餐2', 35, '人气热销'),
        createFood(shopName + '经典单品', 18, '经典口味')
      ]
    },
    {
      name: '单人精选',
      type: 2,
      foods: [
        createFood('单人特惠餐', 25, '经济实惠'),
        createFood('单人豪华餐', 38, '丰盛搭配')
      ]
    },
    {
      name: '饮品',
      type: 1,
      foods: [
        createFood('经典奶茶', 12, '香浓可口', '', 1),
        createFood('鲜榨果汁', 15, '新鲜水果', '', 1)
      ]
    }
  ]
}

function createRatings(shopName) {
  return [
    {
      username: '3******c',
      rateTime: Date.now(),
      deliveryTime: 30,
      score: 5,
      rateType: 0,
      text: shopName + '的味道很不错，下次还会再来！',
      avatar: 'http://static.galileo.xiaojukeji.com/static/tms/default_header.png',
      recommend: []
    },
    {
      username: '2******3',
      rateTime: Date.now() - 3600000,
      deliveryTime: 25,
      score: 4,
      rateType: 0,
      text: '服务态度很好，送餐也很快',
      avatar: 'http://static.galileo.xiaojukeji.com/static/tms/default_header.png',
      recommend: []
    }
  ]
}

function createShop(id, name, tags, deliveryTime, minPrice, deliveryFee) {
  return {
    name: name,
    avatar: 'https://picsum.photos/80/80?random=' + id,
    seller: {
      name: name,
      description: '蜂鸟专送',
      deliveryTime: deliveryTime,
      score: 4.0 + Math.random() * 1.0,
      serviceScore: 4.0 + Math.random() * 1.0,
      foodScore: 4.0 + Math.random() * 1.0,
      rankRate: 70 + Math.random() * 30,
      minPrice: minPrice,
      deliveryPrice: deliveryFee,
      ratingCount: Math.floor(Math.random() * 3000) + 100,
      sellCount: Math.floor(Math.random() * 10000) + 1000,
      bulletin: name + '是一家知名的' + tags.join('、') + '店，提供优质的美食和快捷的配送服务。',
      supports: [
        { type: 0, description: '在线支付满' + minPrice + '减5' },
        { type: 1, description: '新客立减8元' },
        { type: 2, description: '单人精彩套餐' },
        { type: 3, description: '该商家支持发票,请下单写好发票抬头' },
        { type: 4, description: '已加入"外卖保"计划,食品安全保障' }
      ],
      avatar: 'https://picsum.photos/80/80?random=' + id,
      pics: [
        'https://picsum.photos/180/180?random=' + (id + 100),
        'https://picsum.photos/180/180?random=' + (id + 101),
        'https://picsum.photos/180/180?random=' + (id + 102)
      ],
      infos: [
        '该商家支持发票,请下单写好发票抬头',
        '品类:' + tags.join(','),
        '北京市朝阳区某街道' + id + '号',
        '营业时间:10:00-22:00'
      ]
    },
    goods: createGoods(name),
    ratings: createRatings(name)
  }
}

const shops = {
  0: {
    name: '粥品香坊（回龙观）',
    avatar: 'http://static.galileo.xiaojukeji.com/static/tms/seller_avatar_256px.jpg',
    seller: appData.seller,
    goods: appData.goods,
    ratings: appData.ratings
  },
  1: createShop(1, '肯德基(国贸店)', ['快餐', '汉堡', '炸鸡'], 30, 20, 5),
  2: createShop(2, '麦当劳(万达广场店)', ['快餐', '汉堡', '炸鸡'], 25, 15, 3),
  3: createShop(3, '必胜客(中山路店)', ['披萨', '意面', '西餐'], 35, 30, 6),
  4: createShop(4, '星巴克(国贸中心店)', ['咖啡', '甜点'], 20, 25, 4),
  5: createShop(5, '海底捞火锅(王府井店)', ['火锅', '川菜'], 45, 50, 8),
  6: createShop(6, '喜茶(三里屯店)', ['奶茶', '饮品'], 30, 18, 3),
  7: createShop(7, '真功夫(朝阳门店)', ['中式快餐', '米饭'], 25, 22, 4),
  8: createShop(8, '一点点奶茶(五道口店)', ['奶茶', '饮品'], 20, 15, 3),
  9: createShop(9, '老北京炸酱面馆(前门大街店)', ['北京菜', '面条'], 35, 25, 5),
  10: createShop(10, '川味小馆(簋街店)', ['川菜', '麻辣'], 30, 28, 5)
}

module.exports = shops
