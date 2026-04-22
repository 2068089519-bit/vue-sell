<template>
  <div class="takeout-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">外卖</div>
      <div class="placeholder"></div>
    </div>

    <div class="search-section">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索商家名称、标签" v-model="searchText">
      </div>
    </div>

    <div class="shop-list">
      <div class="shop-item" v-for="shop in filteredShops" :key="shop.id" @click="handleShopClick(shop)">
        <div class="shop-avatar">
          <img :src="shop.avatar" :alt="shop.name">
        </div>
        <div class="shop-info">
          <div class="shop-name">{{ shop.name }}</div>
          <div class="shop-tags">
            <span class="tag" v-for="tag in shop.tags" :key="tag">{{ tag }}</span>
          </div>
          <div class="shop-desc">
            <span class="rating">★ {{ shop.rating }}</span>
            <span class="sales">月售 {{ shop.sales }}</span>
            <span class="delivery-time">{{ shop.deliveryTime }}分钟</span>
          </div>
          <div class="shop-price">
            <span>起送 ¥{{ shop.minPrice }}</span>
            <span>配送费 ¥{{ shop.deliveryFee }}</span>
          </div>
          <div class="shop-promotion" v-if="shop.promotion">
            <span class="promotion-label">{{ shop.promotion.label }}</span>
            <span class="promotion-text">{{ shop.promotion.text }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TakeoutPage',
  data() {
    return {
      searchText: '',
      shops: [
        {
          id: 1,
          name: '肯德基(国贸店)',
          avatar: 'https://picsum.photos/80/80?random=11',
          rating: 4.8,
          sales: 1234,
          deliveryTime: 30,
          minPrice: 20,
          deliveryFee: 5,
          tags: ['快餐', '汉堡'],
          promotion: {
            label: '满减',
            text: '满30减5，满50减10'
          }
        },
        {
          id: 2,
          name: '麦当劳(万达广场店)',
          avatar: 'https://picsum.photos/80/80?random=12',
          rating: 4.9,
          sales: 2345,
          deliveryTime: 25,
          minPrice: 15,
          deliveryFee: 3,
          tags: ['快餐', '炸鸡'],
          promotion: {
            label: '折扣',
            text: '全场8折'
          }
        },
        {
          id: 3,
          name: '必胜客(中山路店)',
          avatar: 'https://picsum.photos/80/80?random=13',
          rating: 4.7,
          sales: 890,
          deliveryTime: 35,
          minPrice: 30,
          deliveryFee: 6,
          tags: ['披萨', '意面'],
          promotion: {
            label: '新客',
            text: '新客立减8元'
          }
        },
        {
          id: 4,
          name: '星巴克(国贸中心店)',
          avatar: 'https://picsum.photos/80/80?random=14',
          rating: 4.9,
          sales: 567,
          deliveryTime: 20,
          minPrice: 25,
          deliveryFee: 4,
          tags: ['咖啡', '甜点'],
          promotion: null
        },
        {
          id: 5,
          name: '海底捞火锅(王府井店)',
          avatar: 'https://picsum.photos/80/80?random=15',
          rating: 4.9,
          sales: 3456,
          deliveryTime: 45,
          minPrice: 50,
          deliveryFee: 8,
          tags: ['火锅', '川菜'],
          promotion: {
            label: '满减',
            text: '满200减30'
          }
        },
        {
          id: 6,
          name: '喜茶(三里屯店)',
          avatar: 'https://picsum.photos/80/80?random=16',
          rating: 4.8,
          sales: 1890,
          deliveryTime: 30,
          minPrice: 18,
          deliveryFee: 3,
          tags: ['奶茶', '饮品'],
          promotion: {
            label: '折扣',
            text: '第二杯半价'
          }
        },
        {
          id: 7,
          name: '真功夫(朝阳门店)',
          avatar: 'https://picsum.photos/80/80?random=17',
          rating: 4.6,
          sales: 789,
          deliveryTime: 25,
          minPrice: 22,
          deliveryFee: 4,
          tags: ['中式快餐', '米饭'],
          promotion: {
            label: '满减',
            text: '满35减6'
          }
        },
        {
          id: 8,
          name: '一点点奶茶(五道口店)',
          avatar: 'https://picsum.photos/80/80?random=18',
          rating: 4.7,
          sales: 2345,
          deliveryTime: 20,
          minPrice: 15,
          deliveryFee: 3,
          tags: ['奶茶', '饮品'],
          promotion: null
        },
        {
          id: 9,
          name: '老北京炸酱面馆(前门大街店)',
          avatar: 'https://picsum.photos/80/80?random=19',
          rating: 4.5,
          sales: 456,
          deliveryTime: 35,
          minPrice: 25,
          deliveryFee: 5,
          tags: ['北京菜', '面条'],
          promotion: {
            label: '新客',
            text: '首单立减5元'
          }
        },
        {
          id: 10,
          name: '川味小馆(簋街店)',
          avatar: 'https://picsum.photos/80/80?random=20',
          rating: 4.8,
          sales: 1234,
          deliveryTime: 30,
          minPrice: 28,
          deliveryFee: 5,
          tags: ['川菜', '麻辣'],
          promotion: {
            label: '满减',
            text: '满68减15'
          }
        }
      ]
    }
  },
  computed: {
    filteredShops() {
      if (!this.searchText) {
        return this.shops
      }
      const searchLower = this.searchText.toLowerCase()
      return this.shops.filter(shop => {
        if (shop.name.toLowerCase().includes(searchLower)) {
          return true
        }
        if (shop.tags) {
          return shop.tags.some(tag =>
            tag.toLowerCase().includes(searchLower)
          )
        }
        return false
      })
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    handleShopClick(shop) {
      this.$emit('goToShop', shop)
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .takeout-page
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

    .search-section
      padding: 12px 16px
      background-color: $color-white
      border-bottom: 1px solid $color-col-line

      .search-box
        display: flex
        align-items: center
        padding: 8px 16px
        background-color: $color-background-ssss
        border-radius: 20px

        .search-icon
          font-size: 16px
          margin-right: 8px
          color: rgba(7, 17, 27, 0.5)

        input
          flex: 1
          background: transparent
          border: none
          outline: none
          color: $color-background
          font-size: 14px

          &::placeholder
            color: rgba(7, 17, 27, 0.4)

    .shop-list
      padding: 0 16px

      .shop-item
        display: flex
        padding: 16px 0
        border-bottom: 1px solid $color-row-line
        cursor: pointer

        &:last-child
          border-bottom: none

        .shop-avatar
          width: 80px
          height: 80px
          margin-right: 12px
          border-radius: 4px
          overflow: hidden
          flex-shrink: 0

          img
            width: 100%
            height: 100%
            object-fit: cover

        .shop-info
          flex: 1
          display: flex
          flex-direction: column

          .shop-name
            font-size: 16px
            font-weight: bold
            color: $color-background
            margin-bottom: 6px

          .shop-tags
            display: flex
            flex-wrap: wrap
            margin-bottom: 6px

            .tag
              font-size: 10px
              color: $color-blue
              background-color: $color-light-blue
              padding: 2px 6px
              border-radius: 2px
              margin-right: 6px
              margin-bottom: 4px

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

          .shop-price
            display: flex
            align-items: center
            margin-bottom: 6px

            span
              font-size: 12px
              color: rgba(7, 17, 27, 0.5)
              margin-right: 12px

          .shop-promotion
            display: flex
            align-items: center

            .promotion-label
              font-size: 10px
              color: $color-red
              border: 1px solid $color-red
              padding: 1px 4px
              border-radius: 2px
              margin-right: 6px

            .promotion-text
              font-size: 12px
              color: rgba(7, 17, 27, 0.5)
</style>
