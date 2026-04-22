<template>
  <div class="flower-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">鲜花</div>
      <div class="placeholder"></div>
    </div>

    <div class="flower-banner">
      <div class="banner-content">
        <h2>浪漫花语</h2>
        <p>精选鲜花，传递心意</p>
      </div>
    </div>

    <div class="occasion-section">
      <div class="section-title">
        <span class="title-icon">🎁</span>
        <span>送花场合</span>
      </div>
      <div class="occasion-list">
        <div class="occasion-item" v-for="occasion in occasions" :key="occasion.id" @click="handleOccasionClick(occasion)">
          <div class="occasion-icon">{{ occasion.emoji }}</div>
          <span class="occasion-name">{{ occasion.name }}</span>
        </div>
      </div>
    </div>

    <div class="category-filter">
      <div 
        class="filter-item" 
        :class="{'active': activeFilter === filter.id}" 
        v-for="filter in filters" 
        :key="filter.id"
        @click="activeFilter = filter.id"
      >
        {{ filter.name }}
      </div>
    </div>

    <div class="flower-grid">
      <div class="flower-item" v-for="flower in filteredFlowers" :key="flower.id" @click="handleFlowerClick(flower)">
        <div class="flower-image">
          <img :src="flower.image" :alt="flower.name">
          <div class="hot-tag" v-if="flower.hot">热销</div>
          <div class="new-tag" v-if="flower.new">新品</div>
        </div>
        <div class="flower-info">
          <div class="flower-name">{{ flower.name }}</div>
          <div class="flower-desc">{{ flower.description }}</div>
          <div class="flower-tags">
            <span class="tag" v-for="tag in flower.tags" :key="tag">{{ tag }}</span>
          </div>
          <div class="flower-price-row">
            <div class="flower-price">
              <span class="current-price">¥{{ flower.price }}</span>
              <span class="original-price" v-if="flower.originalPrice">¥{{ flower.originalPrice }}</span>
            </div>
            <button class="buy-btn" @click.stop="handleBuy(flower)">立即购买</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FlowerPage',
  data() {
    return {
      activeFilter: 'all',
      occasions: [
        { id: 1, name: '生日', emoji: '🎂' },
        { id: 2, name: '节日', emoji: '🎉' },
        { id: 3, name: '表白', emoji: '💖' },
        { id: 4, name: '探望', emoji: '🤗' },
        { id: 5, name: '感谢', emoji: '🙏' },
        { id: 6, name: '道歉', emoji: '🥺' }
      ],
      filters: [
        { id: 'all', name: '全部' },
        { id: 'rose', name: '玫瑰' },
        { id: 'bouquet', name: '花束' },
        { id: 'box', name: '礼盒' },
        { id: 'plant', name: '绿植' }
      ],
      flowers: [
        {
          id: 1,
          name: '红玫瑰花束',
          description: '11朵红玫瑰+满天星+尤加利叶',
          price: 199,
          originalPrice: 299,
          image: 'https://picsum.photos/200/200?random=801',
          hot: true,
          new: false,
          tags: ['热销', '表白'],
          category: 'rose'
        },
        {
          id: 2,
          name: '粉色康乃馨花束',
          description: '19朵粉色康乃馨+情人草',
          price: 168,
          originalPrice: null,
          image: 'https://picsum.photos/200/200?random=802',
          hot: false,
          new: true,
          tags: ['母亲节', '温馨'],
          category: 'bouquet'
        },
        {
          id: 3,
          name: '向日葵花束',
          description: '6朵向日葵+黄莺+尤加利叶',
          price: 158,
          originalPrice: 198,
          image: 'https://picsum.photos/200/200?random=803',
          hot: true,
          new: false,
          tags: ['阳光', '毕业'],
          category: 'bouquet'
        },
        {
          id: 4,
          name: '玫瑰永生花礼盒',
          description: '精选厄瓜多尔玫瑰，精美礼盒装',
          price: 399,
          originalPrice: 599,
          image: 'https://picsum.photos/200/200?random=804',
          hot: false,
          new: false,
          tags: ['高端', '永生花'],
          category: 'box'
        },
        {
          id: 5,
          name: '绿萝盆栽',
          description: '大叶绿萝，净化空气首选',
          price: 58,
          originalPrice: null,
          image: 'https://picsum.photos/200/200?random=805',
          hot: false,
          new: false,
          tags: ['绿植', '净化空气'],
          category: 'plant'
        },
        {
          id: 6,
          name: '白玫瑰花束',
          description: '19朵白玫瑰+满天星',
          price: 228,
          originalPrice: 268,
          image: 'https://picsum.photos/200/200?random=806',
          hot: false,
          new: true,
          tags: ['纯洁', '婚礼'],
          category: 'rose'
        },
        {
          id: 7,
          name: '郁金香花束',
          description: '10朵粉色郁金香+小雏菊',
          price: 188,
          originalPrice: null,
          image: 'https://picsum.photos/200/200?random=807',
          hot: true,
          new: false,
          tags: ['优雅', '荷兰进口'],
          category: 'bouquet'
        },
        {
          id: 8,
          name: '多肉植物组合',
          description: '精选3盆多肉+精美花盆',
          price: 88,
          originalPrice: 128,
          image: 'https://picsum.photos/200/200?random=808',
          hot: false,
          new: false,
          tags: ['多肉', '可爱'],
          category: 'plant'
        }
      ]
    }
  },
  computed: {
    filteredFlowers() {
      if (this.activeFilter === 'all') {
        return this.flowers
      }
      return this.flowers.filter(flower => flower.category === this.activeFilter)
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    handleOccasionClick(occasion) {
      this.$createToast({
        txt: '选择送花场合：' + occasion.name,
        time: 1500
      }).show()
    },
    handleFlowerClick(flower) {
      this.$createToast({
        txt: '查看鲜花详情：' + flower.name,
        time: 1500
      }).show()
    },
    handleBuy(flower) {
      this.$createToast({
        txt: '已加入购物车：' + flower.name,
        time: 1500
      }).show()
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .flower-page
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

    .flower-banner
      padding: 16px
      background-color: $color-white
      border-bottom: 1px solid $color-col-line

      .banner-content
        background: linear-gradient(135deg, #fd79a8 0%, #e84393 100%)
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

    .occasion-section
      background-color: $color-white
      padding: 16px
      margin-top: 10px

      .section-title
        display: flex
        align-items: center
        margin-bottom: 12px

        .title-icon
          font-size: 18px
          margin-right: 8px

        span:last-child
          font-size: 15px
          font-weight: bold
          color: $color-background

      .occasion-list
        display: flex
        overflow-x: auto
        gap: 16px

        .occasion-item
          display: flex
          flex-direction: column
          align-items: center
          flex-shrink: 0
          cursor: pointer

          .occasion-icon
            width: 50px
            height: 50px
            background-color: $color-background-ssss
            border-radius: 50%
            display: flex
            align-items: center
            justify-content: center
            font-size: 24px
            margin-bottom: 6px

          .occasion-name
            font-size: 11px
            color: $color-background

    .category-filter
      display: flex
      overflow-x: auto
      gap: 8px
      padding: 12px 16px
      background-color: $color-white
      margin-top: 10px

      .filter-item
        flex-shrink: 0
        padding: 8px 16px
        background-color: $color-background-ssss
        border-radius: 16px
        font-size: 13px
        color: $color-light-grey
        cursor: pointer
        transition: all 0.3s

        &.active
          background-color: #fd79a8
          color: $color-white
          font-weight: bold

    .flower-grid
      display: grid
      grid-template-columns: repeat(2, 1fr)
      gap: 12px
      padding: 16px

      .flower-item
        background-color: $color-white
        border-radius: 12px
        overflow: hidden
        cursor: pointer
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05)

        .flower-image
          position: relative
          width: 100%
          height: 160px
          overflow: hidden

          img
            width: 100%
            height: 100%
            object-fit: cover

          .hot-tag
            position: absolute
            top: 8px
            left: 8px
            background-color: $color-red
            color: $color-white
            font-size: 11px
            padding: 2px 8px
            border-radius: 4px
            font-weight: bold

          .new-tag
            position: absolute
            top: 8px
            left: 56px
            background-color: $color-green
            color: $color-white
            font-size: 11px
            padding: 2px 8px
            border-radius: 4px
            font-weight: bold

        .flower-info
          padding: 12px

          .flower-name
            font-size: 14px
            font-weight: bold
            color: $color-background
            margin-bottom: 4px

          .flower-desc
            font-size: 11px
            color: $color-light-grey
            margin-bottom: 6px
            overflow: hidden
            text-overflow: ellipsis
            white-space: nowrap

          .flower-tags
            display: flex
            flex-wrap: wrap
            gap: 4px
            margin-bottom: 8px

            .tag
              font-size: 10px
              color: #fd79a8
              background-color: rgba(253, 121, 168, 0.1)
              padding: 2px 6px
              border-radius: 4px

          .flower-price-row
            display: flex
            justify-content: space-between
            align-items: center

            .flower-price
              display: flex
              align-items: baseline

              .current-price
                font-size: 18px
                font-weight: bold
                color: $color-red

              .original-price
                font-size: 12px
                color: $color-light-grey
                text-decoration: line-through
                margin-left: 6px

            .buy-btn
              background: linear-gradient(135deg, #fd79a8 0%, #e84393 100%)
              color: $color-white
              border: none
              border-radius: 12px
              padding: 6px 12px
              font-size: 12px
              cursor: pointer
</style>
