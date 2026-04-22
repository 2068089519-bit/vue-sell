<template>
  <div class="supermarket-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">超市</div>
      <div class="placeholder"></div>
    </div>

    <div class="banner-section">
      <div class="banner">
        <div class="banner-content">
          <h2>超市特惠</h2>
          <p>满99减20，满199减50</p>
        </div>
      </div>
    </div>

    <div class="category-tabs">
      <div 
        class="tab-item" 
        :class="{'active': activeTab === 'shop'}" 
        @click="activeTab = 'shop'"
      >
        <span class="tab-icon">🏪</span>
        <span class="tab-name">超市</span>
      </div>
      <div 
        class="tab-item" 
        :class="{'active': activeTab === 'convenience'}" 
        @click="activeTab = 'convenience'"
      >
        <span class="tab-icon">🏬</span>
        <span class="tab-name">便利店</span>
      </div>
    </div>

    <div class="shop-list" v-if="activeTab === 'shop'">
      <div class="shop-item" v-for="shop in supermarkets" :key="shop.id" @click="handleShopClick(shop)">
        <div class="shop-image">
          <img :src="shop.image" :alt="shop.name">
          <div class="delivery-tag" v-if="shop.freeDelivery">免配送费</div>
        </div>
        <div class="shop-info">
          <div class="shop-header">
            <div class="shop-name">{{ shop.name }}</div>
            <div class="shop-tag" v-if="shop.tag">{{ shop.tag }}</div>
          </div>
          <div class="shop-desc">
            <span class="rating">★ {{ shop.rating }}</span>
            <span class="sales">月售 {{ shop.sales }}</span>
            <span class="delivery-time">{{ shop.deliveryTime }}分钟</span>
          </div>
          <div class="shop-delivery">
            <span>起送 ¥{{ shop.minPrice }}</span>
            <span>配送费 ¥{{ shop.deliveryFee }}</span>
          </div>
          <div class="shop-promotion" v-if="shop.promotion">
            <span class="promotion-icon">🎉</span>
            <span class="promotion-text">{{ shop.promotion }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="convenience-list" v-else>
      <div class="convenience-item" v-for="shop in convenienceStores" :key="shop.id" @click="handleShopClick(shop)">
        <div class="convenience-image">
          <img :src="shop.image" :alt="shop.name">
        </div>
        <div class="convenience-info">
          <div class="convenience-name">{{ shop.name }}</div>
          <div class="convenience-desc">
            <span class="rating">★ {{ shop.rating }}</span>
            <span class="delivery-time">{{ shop.deliveryTime }}分钟</span>
          </div>
          <div class="convenience-tags">
            <span class="tag" v-for="tag in shop.tags" :key="tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SupermarketPage',
  data() {
    return {
      activeTab: 'shop',
      supermarkets: [
        {
          id: 1,
          name: '永辉超市(国贸店)',
          image: 'https://picsum.photos/100/100?random=601',
          rating: 4.8,
          sales: 5678,
          deliveryTime: 35,
          minPrice: 30,
          deliveryFee: 5,
          freeDelivery: true,
          tag: '品牌',
          promotion: '满99减20，满199减50'
        },
        {
          id: 2,
          name: '家乐福(万达广场店)',
          image: 'https://picsum.photos/100/100?random=602',
          rating: 4.7,
          sales: 4567,
          deliveryTime: 40,
          minPrice: 50,
          deliveryFee: 6,
          freeDelivery: false,
          tag: '满减',
          promotion: '新客立减10元'
        },
        {
          id: 3,
          name: '盒马鲜生(三里屯店)',
          image: 'https://picsum.photos/100/100?random=603',
          rating: 4.9,
          sales: 8901,
          deliveryTime: 30,
          minPrice: 39,
          deliveryFee: 0,
          freeDelivery: true,
          tag: '新鲜',
          promotion: '日日鲜7折起'
        },
        {
          id: 4,
          name: '沃尔玛(朝阳门店)',
          image: 'https://picsum.photos/100/100?random=604',
          rating: 4.6,
          sales: 3456,
          deliveryTime: 45,
          minPrice: 59,
          deliveryFee: 8,
          freeDelivery: false,
          tag: null,
          promotion: '会员享95折'
        },
        {
          id: 5,
          name: '7FRESH(望京店)',
          image: 'https://picsum.photos/100/100?random=605',
          rating: 4.8,
          sales: 2345,
          deliveryTime: 35,
          minPrice: 29,
          deliveryFee: 5,
          freeDelivery: true,
          tag: '品质',
          promotion: '水果买一送一'
        }
      ],
      convenienceStores: [
        {
          id: 1,
          name: '7-Eleven(国贸店)',
          image: 'https://picsum.photos/80/80?random=611',
          rating: 4.7,
          deliveryTime: 20,
          tags: ['24小时', '便当', '饮料']
        },
        {
          id: 2,
          name: '全家便利店(三里屯店)',
          image: 'https://picsum.photos/80/80?random=612',
          rating: 4.8,
          deliveryTime: 18,
          tags: ['关东煮', '饭团', '咖啡']
        },
        {
          id: 3,
          name: '罗森便利店(望京店)',
          image: 'https://picsum.photos/80/80?random=613',
          rating: 4.6,
          deliveryTime: 22,
          tags: ['冰皮月饼', '便当', '饭团']
        },
        {
          id: 4,
          name: '快客便利店(朝阳门店)',
          image: 'https://picsum.photos/80/80?random=614',
          rating: 4.5,
          deliveryTime: 25,
          tags: ['零食', '饮料', '日用品']
        }
      ]
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    handleShopClick(shop) {
      this.$createToast({
        txt: '进入超市：' + shop.name,
        time: 1500
      }).show()
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .supermarket-page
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

    .banner-section
      padding: 16px

      .banner
        background: linear-gradient(135deg, #ff9500 0%, #ff6b6b 100%)
        border-radius: 12px
        padding: 20px
        color: $color-white

        .banner-content
          h2
            font-size: 20px
            font-weight: bold
            margin-bottom: 4px

          p
            font-size: 14px
            opacity: 0.9

    .category-tabs
      display: flex
      background-color: $color-white
      padding: 12px 16px
      gap: 12px

      .tab-item
        flex: 1
        display: flex
        flex-direction: column
        align-items: center
        padding: 12px
        background-color: $color-background-ssss
        border-radius: 12px
        cursor: pointer
        transition: all 0.3s

        &.active
          background-color: $color-light-blue
          border: 2px solid $color-blue

          .tab-name
            color: $color-blue
            font-weight: bold

        .tab-icon
          font-size: 28px
          margin-bottom: 4px

        .tab-name
          font-size: 13px
          color: $color-background

    .shop-list
      padding: 0 16px

      .shop-item
        display: flex
        padding: 16px 0
        border-bottom: 1px solid $color-row-line
        cursor: pointer

        &:last-child
          border-bottom: none

        .shop-image
          position: relative
          width: 100px
          height: 100px
          flex-shrink: 0
          border-radius: 8px
          overflow: hidden
          margin-right: 12px

          img
            width: 100%
            height: 100%
            object-fit: cover

          .delivery-tag
            position: absolute
            bottom: 4px
            left: 4px
            background-color: $color-red
            color: $color-white
            font-size: 10px
            padding: 2px 6px
            border-radius: 4px

        .shop-info
          flex: 1
          display: flex
          flex-direction: column
          justify-content: space-between

          .shop-header
            display: flex
            align-items: center
            margin-bottom: 6px

            .shop-name
              font-size: 15px
              font-weight: bold
              color: $color-background

            .shop-tag
              font-size: 10px
              background-color: $color-red
              color: $color-white
              padding: 2px 6px
              border-radius: 4px
              margin-left: 8px

          .shop-desc
            display: flex
            align-items: center
            margin-bottom: 6px

            span
              font-size: 12px
              color: rgba(7, 17, 27, 0.5)
              margin-right: 12px

              &.rating
                color: $color-green

          .shop-delivery
            display: flex
            margin-bottom: 6px

            span
              font-size: 12px
              color: rgba(7, 17, 27, 0.5)
              margin-right: 12px

          .shop-promotion
            display: flex
            align-items: center

            .promotion-icon
              font-size: 12px
              margin-right: 4px

            .promotion-text
              font-size: 11px
              color: $color-red

    .convenience-list
      padding: 0 16px

      .convenience-item
        display: flex
        padding: 16px 0
        border-bottom: 1px solid $color-row-line
        cursor: pointer

        &:last-child
          border-bottom: none

        .convenience-image
          width: 70px
          height: 70px
          flex-shrink: 0
          border-radius: 8px
          overflow: hidden
          margin-right: 12px

          img
            width: 100%
            height: 100%
            object-fit: cover

        .convenience-info
          flex: 1
          display: flex
          flex-direction: column
          justify-content: center

          .convenience-name
            font-size: 15px
            font-weight: bold
            color: $color-background
            margin-bottom: 6px

          .convenience-desc
            display: flex
            align-items: center
            margin-bottom: 6px

            span
              font-size: 12px
              color: rgba(7, 17, 27, 0.5)
              margin-right: 12px

              &.rating
                color: $color-green

          .convenience-tags
            display: flex
            flex-wrap: wrap
            gap: 4px

            .tag
              font-size: 10px
              color: $color-blue
              background-color: $color-light-blue
              padding: 2px 6px
              border-radius: 4px
</style>
