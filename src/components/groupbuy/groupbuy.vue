<template>
  <div class="groupbuy-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">团购</div>
      <div class="placeholder"></div>
    </div>

    <div class="banner-section">
      <div class="banner">
        <div class="banner-content">
          <h2>限时特惠</h2>
          <p>精选好物，低价抢购</p>
        </div>
      </div>
    </div>

    <div class="tabs-section">
      <div class="tabs">
        <div 
          class="tab-item" 
          :class="{'active': activeTab === 'promotion'}" 
          @click="activeTab = 'promotion'"
        >
          促销商品
        </div>
        <div 
          class="tab-item" 
          :class="{'active': activeTab === 'group'}" 
          @click="activeTab = 'group'"
        >
          低价多人团
        </div>
      </div>
    </div>

    <div class="content-section" v-if="activeTab === 'promotion'">
      <div class="section-title">
        <span class="title-icon">🔥</span>
        <span>限时促销</span>
      </div>
      <div class="goods-list">
        <div class="good-item" v-for="item in promotionGoods" :key="item.id">
          <div class="good-image">
            <img :src="item.image" :alt="item.name">
            <div class="discount-tag" v-if="item.discount">{{ item.discount }}</div>
          </div>
          <div class="good-info">
            <h3 class="good-name">{{ item.name }}</h3>
            <p class="good-desc">{{ item.description }}</p>
            <div class="good-price">
              <span class="current-price">¥{{ item.price }}</span>
              <span class="original-price" v-if="item.originalPrice">¥{{ item.originalPrice }}</span>
            </div>
            <div class="good-action">
              <span class="sold-count">已售{{ item.soldCount }}件</span>
              <button class="buy-btn" @click="handleBuy(item)">立即抢购</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="content-section" v-else>
      <div class="section-title">
        <span class="title-icon">👥</span>
        <span>多人团购</span>
      </div>
      <div class="group-list">
        <div class="group-item" v-for="group in groupDeals" :key="group.id">
          <div class="group-image">
            <img :src="group.image" :alt="group.name">
            <div class="group-tag">{{ group.peopleCount }}人团</div>
          </div>
          <div class="group-info">
            <h3 class="group-name">{{ group.name }}</h3>
            <p class="group-desc">{{ group.description }}</p>
            <div class="group-price">
              <span class="group-price-current">¥{{ group.groupPrice }}</span>
              <span class="group-price-original">¥{{ group.originalPrice }}</span>
            </div>
            <div class="group-status">
              <span class="group-count">{{ group.currentCount }}人已成团</span>
              <span class="group-remain">还差{{ group.peopleCount - group.currentCount }}人</span>
            </div>
            <button class="join-btn" @click="handleJoinGroup(group)">去凑团</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GroupBuyPage',
  data() {
    return {
      activeTab: 'promotion',
      promotionGoods: [
        {
          id: 1,
          name: '香辣鸡腿堡套餐',
          description: '香辣鸡腿堡+中杯可乐+薯条',
          price: 29.9,
          originalPrice: 39.9,
          image: 'https://picsum.photos/120/120?random=201',
          soldCount: 1234,
          discount: '7.5折'
        },
        {
          id: 2,
          name: '经典披萨双人餐',
          description: '9寸披萨+2份小吃+2杯饮料',
          price: 68,
          originalPrice: 98,
          image: 'https://picsum.photos/120/120?random=202',
          soldCount: 567,
          discount: '6.9折'
        },
        {
          id: 3,
          name: '珍珠奶茶买一送一',
          description: '经典珍珠奶茶，香浓丝滑',
          price: 12,
          originalPrice: 24,
          image: 'https://picsum.photos/120/120?random=203',
          soldCount: 2345,
          discount: '买一送一'
        },
        {
          id: 4,
          name: '麻辣香锅三人餐',
          description: '荤素搭配，麻辣鲜香',
          price: 88,
          originalPrice: 128,
          image: 'https://picsum.photos/120/120?random=204',
          soldCount: 456,
          discount: '6.9折'
        },
        {
          id: 5,
          name: '日式拉面套餐',
          description: '招牌豚骨拉面+煎饺+饮料',
          price: 35,
          originalPrice: 48,
          image: 'https://picsum.photos/120/120?random=205',
          soldCount: 890,
          discount: '7.3折'
        },
        {
          id: 6,
          name: '水果拼盘特惠',
          description: '新鲜时令水果，营养健康',
          price: 25,
          originalPrice: 35,
          image: 'https://picsum.photos/120/120?random=206',
          soldCount: 678,
          discount: '7.1折'
        }
      ],
      groupDeals: [
        {
          id: 1,
          name: '豪华炸鸡套餐',
          description: '整鸡+薯条+4杯可乐',
          groupPrice: 59.9,
          originalPrice: 99.9,
          image: 'https://picsum.photos/150/150?random=301',
          peopleCount: 4,
          currentCount: 2,
          endTime: Date.now() + 3600000
        },
        {
          id: 2,
          name: '火锅四人套餐',
          description: '锅底+12种菜品+调料',
          groupPrice: 188,
          originalPrice: 298,
          image: 'https://picsum.photos/150/150?random=302',
          peopleCount: 4,
          currentCount: 3,
          endTime: Date.now() + 7200000
        },
        {
          id: 3,
          name: '下午茶三人套餐',
          description: '3杯咖啡+3份甜点',
          groupPrice: 68,
          originalPrice: 108,
          image: 'https://picsum.photos/150/150?random=303',
          peopleCount: 3,
          currentCount: 1,
          endTime: Date.now() + 5400000
        },
        {
          id: 4,
          name: '家庭聚餐套餐',
          description: '6人份家常菜套餐',
          groupPrice: 199,
          originalPrice: 299,
          image: 'https://picsum.photos/150/150?random=304',
          peopleCount: 6,
          currentCount: 4,
          endTime: Date.now() + 10800000
        }
      ]
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    handleBuy(item) {
      this.$createToast({
        txt: '已加入购物车：' + item.name,
        time: 1500
      }).show()
    },
    handleJoinGroup(group) {
      this.$createToast({
        txt: '已加入团购：' + group.name,
        time: 1500
      }).show()
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .groupbuy-page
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
        background: linear-gradient(135deg, $color-red 0%, #ff9500 100%)
        border-radius: 12px
        padding: 20px
        color: $color-white

        .banner-content
          h2
            font-size: 20px
            font-weight: bold
            margin-bottom: 8px

          p
            font-size: 14px
            opacity: 0.9

    .tabs-section
      background-color: $color-white
      padding: 12px 16px

      .tabs
        display: flex
        background-color: $color-background-ssss
        border-radius: 8px
        padding: 4px

        .tab-item
          flex: 1
          text-align: center
          padding: 10px
          border-radius: 6px
          font-size: 14px
          color: $color-grey
          cursor: pointer
          transition: all 0.3s

          &.active
            background-color: $color-white
            color: $color-background
            font-weight: bold
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1)

    .content-section
      padding: 16px

      .section-title
        display: flex
        align-items: center
        margin-bottom: 16px

        .title-icon
          font-size: 18px
          margin-right: 8px

        span:last-child
          font-size: 16px
          font-weight: bold
          color: $color-background

      .goods-list
        display: flex
        flex-direction: column
        gap: 12px

        .good-item
          display: flex
          background-color: $color-white
          border-radius: 12px
          padding: 12px
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05)

          .good-image
            position: relative
            width: 100px
            height: 100px
            flex-shrink: 0
            border-radius: 8px
            overflow: hidden

            img
              width: 100%
              height: 100%
              object-fit: cover

            .discount-tag
              position: absolute
              top: 4px
              left: 4px
              background-color: $color-red
              color: $color-white
              font-size: 10px
              padding: 2px 6px
              border-radius: 4px

          .good-info
            flex: 1
            margin-left: 12px
            display: flex
            flex-direction: column

            .good-name
              font-size: 15px
              font-weight: bold
              color: $color-background
              margin-bottom: 4px

            .good-desc
              font-size: 12px
              color: $color-light-grey
              margin-bottom: 8px
              overflow: hidden
              text-overflow: ellipsis
              white-space: nowrap

            .good-price
              margin-bottom: 8px

              .current-price
                font-size: 18px
                font-weight: bold
                color: $color-red

              .original-price
                font-size: 12px
                color: $color-light-grey
                text-decoration: line-through
                margin-left: 8px

            .good-action
              display: flex
              justify-content: space-between
              align-items: center

              .sold-count
                font-size: 12px
                color: $color-light-grey

              .buy-btn
                background: linear-gradient(135deg, $color-red 0%, #ff9500 100%)
                color: $color-white
                border: none
                border-radius: 16px
                padding: 6px 16px
                font-size: 13px
                cursor: pointer

      .group-list
        display: flex
        flex-direction: column
        gap: 16px

        .group-item
          background-color: $color-white
          border-radius: 12px
          overflow: hidden
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05)

          .group-image
            position: relative
            width: 100%
            height: 180px

            img
              width: 100%
              height: 100%
              object-fit: cover

            .group-tag
              position: absolute
              bottom: 8px
              right: 8px
              background-color: $color-red
              color: $color-white
              font-size: 12px
              padding: 4px 12px
              border-radius: 12px

          .group-info
            padding: 12px

            .group-name
              font-size: 16px
              font-weight: bold
              color: $color-background
              margin-bottom: 4px

            .group-desc
              font-size: 13px
              color: $color-light-grey
              margin-bottom: 12px

            .group-price
              margin-bottom: 12px

              .group-price-current
                font-size: 20px
                font-weight: bold
                color: $color-red

              .group-price-original
                font-size: 13px
                color: $color-light-grey
                text-decoration: line-through
                margin-left: 8px

            .group-status
              display: flex
              justify-content: space-between
              margin-bottom: 12px
              font-size: 12px

              .group-count
                color: $color-green

              .group-remain
                color: $color-red

            .join-btn
              width: 100%
              background: linear-gradient(135deg, $color-red 0%, #ff9500 100%)
              color: $color-white
              border: none
              border-radius: 20px
              padding: 12px
              font-size: 15px
              font-weight: bold
              cursor: pointer
</style>
