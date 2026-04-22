const appData = require('../../data.json')

const shops = {
  0: {
    name: '粥品香坊（回龙观）',
    avatar: 'http://static.galileo.xiaojukeji.com/static/tms/seller_avatar_256px.jpg',
    seller: appData.seller,
    goods: appData.goods,
    ratings: appData.ratings
  },
  1: {
    name: '肯德基(国贸店)',
    avatar: 'https://picsum.photos/80/80?random=1',
    seller: {
      name: '肯德基(国贸店)',
      description: '蜂鸟专送',
      deliveryTime: 30,
      score: 4.8,
      serviceScore: 4.7,
      foodScore: 4.9,
      rankRate: 89.2,
      minPrice: 20,
      deliveryPrice: 5,
      ratingCount: 1234,
      sellCount: 5678,
      bulletin: '肯德基，简称KFC，是美国跨国连锁餐厅之一，也是世界第二大速食及最大炸鸡连锁企业，1952年由创始人哈兰·山德士创建，主要出售炸鸡、汉堡、薯条、盖饭、蛋挞、汽水等高热量快餐食品。',
      supports: [
        { type: 0, description: '在线支付满30减5' },
        { type: 1, description: '新客立减8元' },
        { type: 2, description: '单人精彩套餐' },
        { type: 3, description: '该商家支持发票,请下单写好发票抬头' },
        { type: 4, description: '已加入"外卖保"计划,食品安全保障' }
      ],
      avatar: 'https://picsum.photos/80/80?random=1',
      pics: [
        'https://picsum.photos/180/180?random=101',
        'https://picsum.photos/180/180?random=102',
        'https://picsum.photos/180/180?random=103'
      ],
      infos: [
        '该商家支持发票,请下单写好发票抬头',
        '品类:快餐,汉堡,炸鸡',
        '北京市朝阳区建国门外大街1号国贸大厦B座',
        '营业时间:07:00-23:00'
      ]
    }
  },
  2: {
    name: '麦当劳(万达广场店)',
    avatar: 'https://picsum.photos/80/80?random=2',
    seller: {
      name: '麦当劳(万达广场店)',
      description: '蜂鸟专送',
      deliveryTime: 25,
      score: 4.9,
      serviceScore: 4.8,
      foodScore: 4.9,
      rankRate: 92.3,
      minPrice: 15,
      deliveryPrice: 3,
      ratingCount: 2345,
      sellCount: 8901,
      bulletin: '麦当劳是全球大型跨国连锁餐厅，1955年创立于美国芝加哥，在世界上大约拥有3万间分店。主要售卖汉堡包，以及薯条、炸鸡、汽水、冰品、沙拉、水果等快餐食品。',
      supports: [
        { type: 0, description: '在线支付满25减3' },
        { type: 1, description: '全场8折' },
        { type: 2, description: '早餐特惠套餐' },
        { type: 3, description: '该商家支持发票,请下单写好发票抬头' },
        { type: 4, description: '已加入"外卖保"计划,食品安全保障' }
      ],
      avatar: 'https://picsum.photos/80/80?random=2',
      pics: [
        'https://picsum.photos/180/180?random=201',
        'https://picsum.photos/180/180?random=202',
        'https://picsum.photos/180/180?random=203'
      ],
      infos: [
        '该商家支持发票,请下单写好发票抬头',
        '品类:快餐,汉堡,炸鸡',
        '北京市朝阳区建国路88号万达广场B1层',
        '营业时间:06:00-24:00'
      ]
    }
  },
  3: {
    name: '必胜客(中山路店)',
    avatar: 'https://picsum.photos/80/80?random=3',
    seller: {
      name: '必胜客(中山路店)',
      description: '蜂鸟专送',
      deliveryTime: 35,
      score: 4.7,
      serviceScore: 4.6,
      foodScore: 4.8,
      rankRate: 78.5,
      minPrice: 30,
      deliveryPrice: 6,
      ratingCount: 890,
      sellCount: 3456,
      bulletin: '必胜客是比萨专卖连锁企业之一，由法兰克·卡尼和丹·卡尼两兄弟在1958年创办。必胜客的标识特点是把屋顶作为餐厅外观显著标志，属于百胜餐饮集团。',
      supports: [
        { type: 0, description: '在线支付满68减15' },
        { type: 1, description: '新客立减8元' },
        { type: 2, description: '双人精选套餐' },
        { type: 3, description: '该商家支持发票,请下单写好发票抬头' },
        { type: 4, description: '已加入"外卖保"计划,食品安全保障' }
      ],
      avatar: 'https://picsum.photos/80/80?random=3',
      pics: [
        'https://picsum.photos/180/180?random=301',
        'https://picsum.photos/180/180?random=302',
        'https://picsum.photos/180/180?random=303'
      ],
      infos: [
        '该商家支持发票,请下单写好发票抬头',
        '品类:披萨,意面,西餐',
        '北京市东城区中山路123号',
        '营业时间:10:00-22:00'
      ]
    }
  }
}

module.exports = shops
