<template>
  <div class="fresh-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">生鲜</div>
      <div class="placeholder"></div>
    </div>

    <div class="fresh-banner">
      <div class="banner-content">
        <h2>新鲜直达</h2>
        <p>每日新鲜采摘，限时特惠</p>
      </div>
    </div>

    <div class="category-section">
      <div class="category-list">
        <div 
          class="category-item" 
          :class="{'active': activeCategory === category.id}" 
          v-for="category in categories" 
          :key="category.id"
          @click="activeCategory = category.id"
        >
          <span class="category-emoji">{{ category.emoji }}</span>
          <span class="category-name">{{ category.name }}</span>
        </div>
      </div>
    </div>

    <div class="goods-grid">
      <div class="goods-item" v-for="goods in filteredGoods" :key="goods.id" @click="handleGoodsClick(goods)">
        <div class="goods-image">
          <img :src="goods.image" :alt="goods.name">
          <div class="fresh-tag" v-if="goods.fresh">新鲜</div>
          <div class="discount-tag" v-if="goods.discount">{{ goods.discount }}</div>
        </div>
        <div class="goods-info">
          <div class="goods-name">{{ goods.name }}</div>
          <div class="goods-spec">{{ goods.spec }}</div>
          <div class="goods-price-row">
            <div class="goods-price">
              <span class="current-price">¥{{ goods.price }}</span>
              <span class="unit">/{{ goods.unit }}</span>
              <span class="original-price" v-if="goods.originalPrice">¥{{ goods.originalPrice }}</span>
            </div>
            <button class="add-btn" @click.stop="handleAddCart(goods)">+</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FreshPage',
  data() {
    return {
      activeCategory: 'all',
      categories: [
        { id: 'all', name: '全部', emoji: '🥬' },
        { id: 'vegetable', name: '蔬菜', emoji: '🥒' },
        { id: 'fruit', name: '水果', emoji: '🍎' },
        { id: 'meat', name: '肉类', emoji: '🥩' },
        { id: 'seafood', name: '海鲜', emoji: '🦐' },
        { id: 'egg', name: '蛋奶', emoji: '🥚' }
      ],
      goods: [
        {
          id: 1,
          name: '新鲜生菜',
          spec: '约500g/份',
          price: 5.9,
          originalPrice: 8.9,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=701',
          fresh: true,
          discount: '限时',
          category: 'vegetable'
        },
        {
          id: 2,
          name: '红富士苹果',
          spec: '约1kg/份',
          price: 12.8,
          originalPrice: null,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=702',
          fresh: true,
          discount: null,
          category: 'fruit'
        },
        {
          id: 3,
          name: '猪里脊肉',
          spec: '约400g/份',
          price: 25.9,
          originalPrice: 32.9,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=703',
          fresh: true,
          discount: '7.9折',
          category: 'meat'
        },
        {
          id: 4,
          name: '鲜活基围虾',
          spec: '约500g/份',
          price: 48.9,
          originalPrice: null,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=704',
          fresh: true,
          discount: null,
          category: 'seafood'
        },
        {
          id: 5,
          name: '土鸡蛋',
          spec: '10枚/盒',
          price: 18.9,
          originalPrice: 22.9,
          unit: '盒',
          image: 'https://picsum.photos/150/150?random=705',
          fresh: true,
          discount: '特惠',
          category: 'egg'
        },
        {
          id: 6,
          name: '有机西兰花',
          spec: '约400g/份',
          price: 8.9,
          originalPrice: null,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=706',
          fresh: true,
          discount: null,
          category: 'vegetable'
        },
        {
          id: 7,
          name: '进口车厘子',
          spec: '约500g/份',
          price: 68.9,
          originalPrice: 88.9,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=707',
          fresh: true,
          discount: '7.8折',
          category: 'fruit'
        },
        {
          id: 8,
          name: '新鲜牛腩',
          spec: '约500g/份',
          price: 38.9,
          originalPrice: null,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=708',
          fresh: true,
          discount: null,
          category: 'meat'
        },
        {
          id: 9,
          name: '鲜活大闸蟹',
          spec: '4只/份(约2两/只)',
          price: 128.0,
          originalPrice: 168.0,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=709',
          fresh: true,
          discount: '7.6折',
          category: 'seafood'
        },
        {
          id: 10,
          name: '鲜牛奶',
          spec: '950ml/瓶',
          price: 15.9,
          originalPrice: null,
          unit: '瓶',
          image: 'https://picsum.photos/150/150?random=710',
          fresh: true,
          discount: null,
          category: 'egg'
        },
        {
          id: 11,
          name: '有机番茄',
          spec: '约500g/份',
          price: 7.9,
          originalPrice: 9.9,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=711',
          fresh: true,
          discount: '8折',
          category: 'vegetable'
        },
        {
          id: 12,
          name: '阳光玫瑰葡萄',
          spec: '约500g/份',
          price: 35.9,
          originalPrice: null,
          unit: '份',
          image: 'https://picsum.photos/150/150?random=712',
          fresh: true,
          discount: null,
          category: 'fruit'
        }
      ]
    }
  },
  computed: {
    filteredGoods() {
      if (this.activeCategory === 'all') {
        return this.goods
      }
      return this.goods.filter(goods => goods.category === this.activeCategory)
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    handleGoodsClick(goods) {
      this.$createToast({
        txt: '查看商品详情：' + goods.name,
        time: 1500
      }).show()
    },
    handleAddCart(goods) {
      this.$createToast({
        txt: '已加入购物车：' + goods.name,
        time: 1500
      }).show()
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .fresh-page
    width: 100%
    min-height: 100vh
    background-color: $color-background-ssss

    .page-header
      display: flex
      justify-content: space-between
      align-items: center
      padding: 12px 16px
      background-color: $color-white
      border-bottom: 1px solid $color-col-line

      .back-btn
        display: flex
        align-items: center
        cursor: pointer
        color: $color-blue
        font-size: 14px

        i
          font-size: 20px
          margin-right: 4px

      .page-title
        font-size: 16px
        font-weight: bold
        color: $color-background

      .placeholder
        width: 60px

    .fresh-banner
      padding: 16px
      background-color: $color-white
      border-bottom: 1px solid $color-col-line

      .banner-content
        background: linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)
        border-radius: 12px
        padding: 20px
        color: $color-white

        h2
          font-size: 20px
          font-weight: bold
          margin-bottom: 4px

        p
          font-size: 14px
          opacity: 0.9

    .category-section
      background-color: $color-white
      padding: 12px 16px
      border-bottom: 1px solid $color-col-line

      .category-list
        display: flex
        overflow-x: auto
        gap: 12px

        .category-item
          display: flex
          flex-direction: column
          align-items: center
          flex-shrink: 0
          padding: 8px 12px
          cursor: pointer
          transition: all 0.3s

          &.active
            .category-name
              color: $color-green
              font-weight: bold

          .category-emoji
            font-size: 28px
            margin-bottom: 4px

          .category-name
            font-size: 12px
            color: $color-background

    .goods-grid
      display: grid
      grid-template-columns: repeat(2, 1fr)
      gap: 12px
      padding: 16px

      .goods-item
        background-color: $color-white
        border-radius: 12px
        overflow: hidden
        cursor: pointer
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05)

        .goods-image
          position: relative
          width: 100%
          height: 140px
          overflow: hidden

          img
            width: 100%
            height: 100%
            object-fit: cover

          .fresh-tag
            position: absolute
            top: 8px
            left: 8px
            background-color: $color-green
            color: $color-white
            font-size: 11px
            padding: 2px 8px
            border-radius: 4px
            font-weight: bold

          .discount-tag
            position: absolute
            top: 8px
            right: 8px
            background-color: $color-red
            color: $color-white
            font-size: 11px
            padding: 2px 8px
            border-radius: 4px
            font-weight: bold

        .goods-info
          padding: 12px

          .goods-name
            font-size: 14px
            font-weight: bold
            color: $color-background
            margin-bottom: 4px
            overflow: hidden
            text-overflow: ellipsis
            white-space: nowrap

          .goods-spec
            font-size: 11px
            color: $color-light-grey
            margin-bottom: 8px

          .goods-price-row
            display: flex
            justify-content: space-between
            align-items: center

            .goods-price
              display: flex
              align-items: baseline

              .current-price
                font-size: 16px
                font-weight: bold
                color: $color-red

              .unit
                font-size: 11px
                color: $color-light-grey
                margin-left: 2px

              .original-price
                font-size: 11px
                color: $color-light-grey
                text-decoration: line-through
                margin-left: 6px

            .add-btn
              width: 28px
              height: 28px
              background-color: $color-red
              color: $color-white
              border: none
              border-radius: 50%
              font-size: 20px
              font-weight: bold
              cursor: pointer
              display: flex
              align-items: center
              justify-content: center
</style>
