<template>
  <div class="home">
    <div class="header">
      <div class="header-top">
        <div class="location" @click="handleLocation">
          <span class="location-icon">📍</span>
          <span class="location-text">{{ currentLocation }}</span>
          <span class="arrow">▼</span>
        </div>
        <div class="user-section">
          <template v-if="!currentUser">
            <span class="auth-btn login-btn" @click="handleLogin">登录</span>
            <span class="auth-btn register-btn" @click="handleRegister">注册</span>
          </template>
          <template v-else>
            <div class="user-info" @click="handleUserInfo">
              <img class="user-avatar" :src="currentUser.avatar" alt="用户头像">
              <span class="user-name">{{ currentUser.nickname }}</span>
            </div>
          </template>
        </div>
      </div>
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索商家、商品" v-model="searchText">
      </div>
    </div>

    <div class="category-section">
      <div class="category-grid">
        <div class="category-item" v-for="category in categories" :key="category.id" @click="handleCategoryClick(category)">
          <div class="category-icon" :style="{ background: category.color }">
            <span class="category-emoji">{{ category.emoji }}</span>
          </div>
          <span class="category-name">{{ category.name }}</span>
        </div>
      </div>
    </div>

    <div class="recommend-section">
      <h3 class="section-title">{{ searchText ? '搜索结果' : '推荐商家' }}</h3>
      <div class="shop-list" v-if="filteredShops.length > 0">
        <div class="shop-item" v-for="shop in filteredShops" :key="shop.id" @click="handleShopClick(shop)">
          <div class="shop-avatar">
            <img :src="shop.avatar" alt="shop.name">
          </div>
          <div class="shop-info">
            <div class="shop-name">{{ shop.name }}</div>
            <div class="shop-desc">
              <span class="rating">★ {{ shop.rating }}</span>
              <span class="sales">月售 {{ shop.sales }}</span>
              <span class="delivery-time">{{ shop.deliveryTime }}分钟</span>
            </div>
            <div class="shop-price">
              <span>起送 ¥{{ shop.minPrice }}</span>
              <span>配送费 ¥{{ shop.deliveryFee }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="empty-tips" v-else>
        <p>{{ searchText ? '未找到相关商家' : '暂无推荐商家' }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { loadUser, removeUser } from 'common/js/user'

export default {
  name: 'home',
  props: {
    currentUser: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      currentLocation: '定位中...',
      searchText: '',
      categories: [
        {
          id: 1,
          name: '外卖',
          emoji: '🍔',
          color: '#ff6b6b'
        },
        {
          id: 2,
          name: '团购',
          emoji: '👥',
          color: '#4ecdc4'
        },
        {
          id: 3,
          name: '酒店民宿',
          emoji: '🏨',
          color: '#45b7d1'
        },
        {
          id: 4,
          name: '买药',
          emoji: '💊',
          color: '#96ceb4'
        },
        {
          id: 5,
          name: '超市',
          emoji: '🏪',
          color: '#ffeaa7'
        },
        {
          id: 6,
          name: '生鲜',
          emoji: '🥬',
          color: '#a29bfe'
        },
        {
          id: 7,
          name: '鲜花',
          emoji: '🌸',
          color: '#fd79a8'
        },
        {
          id: 8,
          name: '代金券',
          emoji: '🎫',
          color: '#fd9644'
        }
      ],
      recommendShops: [
        {
          id: 1,
          name: '肯德基(国贸店)',
          avatar: 'https://picsum.photos/80/80?random=1',
          rating: 4.8,
          sales: 1234,
          deliveryTime: 30,
          minPrice: 20,
          deliveryFee: 5
        },
        {
          id: 2,
          name: '麦当劳(万达广场店)',
          avatar: 'https://picsum.photos/80/80?random=2',
          rating: 4.9,
          sales: 2345,
          deliveryTime: 25,
          minPrice: 15,
          deliveryFee: 3
        },
        {
          id: 3,
          name: '必胜客(中山路店)',
          avatar: 'https://picsum.photos/80/80?random=3',
          rating: 4.7,
          sales: 890,
          deliveryTime: 35,
          minPrice: 30,
          deliveryFee: 6
        }
      ]
    }
  },
  created() {
    this._initLocation()
  },
  computed: {
    filteredShops() {
      if (!this.searchText) {
        return this.recommendShops
      }
      const searchLower = this.searchText.toLowerCase()
      return this.recommendShops.filter(shop =>
        shop.name.toLowerCase().includes(searchLower)
      )
    }
  },
  methods: {
    _initLocation() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            this.currentLocation = '北京市朝阳区'
          },
          (error) => {
            console.error('定位失败', error)
            this.currentLocation = '北京市朝阳区'
          }
        )
      } else {
        this.currentLocation = '北京市朝阳区'
      }
    },
    handleLocation() {
      this.$createToast({
        txt: '定位功能开发中...',
        time: 1500
      }).show()
    },
    handleCategoryClick(category) {
      if (category.name === '外卖') {
        this.$emit('goToTakeout')
      } else if (category.name === '团购') {
        this.$emit('goToGroupbuy')
      } else if (category.name === '酒店民宿') {
        this.$emit('goToHotel')
      } else if (category.name === '买药') {
        this.$emit('goToPharmacy')
      } else if (category.name === '超市') {
        this.$emit('goToSupermarket')
      } else if (category.name === '生鲜') {
        this.$emit('goToFresh')
      } else if (category.name === '鲜花') {
        this.$emit('goToFlower')
      } else if (category.name === '代金券') {
        this.$emit('goToVoucher')
      }
    },
    handleShopClick(shop) {
      this.$emit('goToShop', shop)
    },
    handleLogin() {
      this.$emit('goToLogin')
    },
    handleRegister() {
      this.$emit('goToRegister')
    },
    handleUserInfo() {
      if (this.$createActionSheet) {
        this.$createActionSheet({
          title: '用户操作',
          data: [
            { content: '我的代金券' },
            { content: '退出登录' }
          ],
          onSelect: (item, index) => {
            if (index === 0) {
              this.$emit('goToVoucher')
            } else if (index === 1) {
              removeUser()
              this.$createToast({
                txt: '已退出登录',
                time: 1500
              }).show()
              this.$emit('userLoggedOut')
            }
          }
        }).show()
      } else {
        this.$createToast({
          txt: '用户菜单功能开发中...',
          time: 1500
        }).show()
      }
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .home
    width: 100%
    min-height: 100vh
    background-color: $color-background-ssss

    .header
      display: flex
      flex-direction: column
      padding: 12px 16px
      background-color: $color-blue
      color: $color-white

      .header-top
        display: flex
        justify-content: space-between
        align-items: center
        margin-bottom: 12px

        .location
          display: flex
          align-items: center
          cursor: pointer

          .location-icon
            font-size: 18px
            margin-right: 4px

          .location-text
            font-size: 14px
            font-weight: 500
            max-width: 100px
            overflow: hidden
            text-overflow: ellipsis
            white-space: nowrap

          .arrow
            font-size: 10px
            margin-left: 2px

        .user-section
          display: flex
          align-items: center

          .auth-btn
            font-size: 13px
            padding: 6px 16px
            border-radius: 16px
            cursor: pointer
            margin-left: 8px

            &.login-btn
              background-color: rgba(255, 255, 255, 0.2)

            &.register-btn
              background-color: $color-white
              color: $color-blue
              font-weight: 500

          .user-info
            display: flex
            align-items: center
            cursor: pointer

            .user-avatar
              width: 32px
              height: 32px
              border-radius: 50%
              margin-right: 6px
              border: 2px solid rgba(255, 255, 255, 0.5)

            .user-name
              font-size: 13px
              font-weight: 500
              max-width: 80px
              overflow: hidden
              text-overflow: ellipsis
              white-space: nowrap

      .search-box
        display: flex
        align-items: center
        padding: 8px 12px
        background-color: rgba(255, 255, 255, 0.2)
        border-radius: 20px

        .search-icon
          font-size: 16px
          margin-right: 8px

        input
          flex: 1
          background: transparent
          border: none
          outline: none
          color: $color-white
          font-size: 14px

          &::placeholder
            color: rgba(255, 255, 255, 0.7)

    .category-section
      padding: 20px 16px
      background-color: $color-white

      .category-grid
        display: grid
        grid-template-columns: repeat(4, 1fr)
        grid-gap: 20px 16px

        .category-item
          display: flex
          flex-direction: column
          align-items: center
          cursor: pointer

          .category-icon
            width: 50px
            height: 50px
            border-radius: 12px
            display: flex
            align-items: center
            justify-content: center
            margin-bottom: 8px

            .category-emoji
              font-size: 24px

          .category-name
            font-size: 12px
            color: $color-background
            text-align: center

    .recommend-section
      margin-top: 10px
      padding: 16px
      background-color: $color-white

      .section-title
        font-size: 16px
        font-weight: bold
        color: $color-background
        margin-bottom: 16px

      .shop-list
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

            img
              width: 100%
              height: 100%
              object-fit: cover

          .shop-info
            flex: 1
            display: flex
            flex-direction: column
            justify-content: space-between

            .shop-name
              font-size: 16px
              font-weight: bold
              color: $color-background
              margin-bottom: 8px

            .shop-desc
              display: flex
              align-items: center
              margin-bottom: 8px

              span
                font-size: 12px
                color: rgba(7, 17, 27, 0.5)
                margin-right: 12px

                &.rating
                  color: $color-green

            .shop-price
              display: flex
              align-items: center

              span
                font-size: 12px
                color: rgba(7, 17, 27, 0.5)
                margin-right: 12px

      .empty-tips
        text-align: center
        padding: 40px 0

        p
          font-size: 14px
          color: rgba(7, 17, 27, 0.5)
</style>
