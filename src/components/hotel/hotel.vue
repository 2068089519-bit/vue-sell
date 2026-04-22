<template>
  <div class="hotel-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">酒店民宿</div>
      <div class="placeholder"></div>
    </div>

    <div class="filter-section">
      <div class="filter-tabs">
        <div 
          class="filter-tab" 
          :class="{'active': activeFilter === 'all'}" 
          @click="activeFilter = 'all'"
        >
          全部
        </div>
        <div 
          class="filter-tab" 
          :class="{'active': activeFilter === 'hotel'}" 
          @click="activeFilter = 'hotel'"
        >
          酒店
        </div>
        <div 
          class="filter-tab" 
          :class="{'active': activeFilter === 'homestay'}" 
          @click="activeFilter = 'homestay'"
        >
          民宿
        </div>
        <div 
          class="filter-tab" 
          :class="{'active': activeFilter === 'apartment'}" 
          @click="activeFilter = 'apartment'"
        >
          公寓
        </div>
      </div>
    </div>

    <div class="search-section">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索酒店、民宿名称" v-model="searchText">
      </div>
    </div>

    <div class="hotel-list">
      <div class="hotel-item" v-for="hotel in filteredHotels" :key="hotel.id" @click="handleHotelClick(hotel)">
        <div class="hotel-image">
          <img :src="hotel.image" :alt="hotel.name">
          <div class="hotel-tag" v-if="hotel.tag">{{ hotel.tag }}</div>
        </div>
        <div class="hotel-info">
          <div class="hotel-name">{{ hotel.name }}</div>
          <div class="hotel-tags">
            <span class="tag" v-for="tag in hotel.tags" :key="tag">{{ tag }}</span>
          </div>
          <div class="hotel-desc">
            <span class="rating">★ {{ hotel.rating }}</span>
            <span class="reviews">{{ hotel.reviews }}条评价</span>
            <span class="distance">{{ hotel.distance }}km</span>
          </div>
          <div class="hotel-location">
            <span class="location-icon">📍</span>
            <span class="location-text">{{ hotel.location }}</span>
          </div>
          <div class="hotel-price">
            <span class="price-label">起价</span>
            <span class="current-price">¥{{ hotel.price }}</span>
            <span class="original-price" v-if="hotel.originalPrice">¥{{ hotel.originalPrice }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="empty-tips" v-if="filteredHotels.length === 0">
      <p>暂无符合条件的酒店</p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HotelPage',
  data() {
    return {
      searchText: '',
      activeFilter: 'all',
      hotels: [
        {
          id: 1,
          name: '北京国贸大酒店',
          image: 'https://picsum.photos/120/120?random=401',
          rating: 4.9,
          reviews: 2345,
          distance: 0.5,
          location: '朝阳区建国门外大街1号',
          price: 888,
          originalPrice: 1288,
          tags: ['豪华酒店', '五星级', '含早餐'],
          type: 'hotel',
          tag: '豪华'
        },
        {
          id: 2,
          name: '三里屯精品民宿',
          image: 'https://picsum.photos/120/120?random=402',
          rating: 4.8,
          reviews: 567,
          distance: 1.2,
          location: '朝阳区三里屯路19号',
          price: 399,
          originalPrice: null,
          tags: ['民宿', '温馨舒适', '近地铁'],
          type: 'homestay',
          tag: '推荐'
        },
        {
          id: 3,
          name: '望京SOHO服务公寓',
          image: 'https://picsum.photos/120/120?random=403',
          rating: 4.7,
          reviews: 890,
          distance: 2.8,
          location: '朝阳区望京街8号',
          price: 588,
          originalPrice: 788,
          tags: ['服务公寓', '商务出行', '可做饭'],
          type: 'apartment',
          tag: '商务'
        },
        {
          id: 4,
          name: '故宫旁四合院民宿',
          image: 'https://picsum.photos/120/120?random=404',
          rating: 4.9,
          reviews: 345,
          distance: 3.5,
          location: '东城区南锣鼓巷56号',
          price: 688,
          originalPrice: null,
          tags: ['民宿', '四合院', '文化体验'],
          type: 'homestay',
          tag: '特色'
        },
        {
          id: 5,
          name: '希尔顿逸林酒店',
          image: 'https://picsum.photos/120/120?random=405',
          rating: 4.8,
          reviews: 1567,
          distance: 1.8,
          location: '东城区金宝街89号',
          price: 758,
          originalPrice: 998,
          tags: ['豪华酒店', '五星级', '游泳池'],
          type: 'hotel',
          tag: '豪华'
        },
        {
          id: 6,
          name: '7天连锁酒店(国贸店)',
          image: 'https://picsum.photos/120/120?random=406',
          rating: 4.3,
          reviews: 4567,
          distance: 0.8,
          location: '朝阳区建国路88号',
          price: 199,
          originalPrice: 299,
          tags: ['经济型', '连锁酒店', '性价比高'],
          type: 'hotel',
          tag: '特价'
        },
        {
          id: 7,
          name: '东直门日式公寓',
          image: 'https://picsum.photos/120/120?random=407',
          rating: 4.6,
          reviews: 234,
          distance: 2.3,
          location: '东城区东直门外大街',
          price: 458,
          originalPrice: null,
          tags: ['公寓', '日式风格', '近机场快轨'],
          type: 'apartment',
          tag: null
        },
        {
          id: 8,
          name: '后海湖景民宿',
          image: 'https://picsum.photos/120/120?random=408',
          rating: 4.7,
          reviews: 678,
          distance: 4.2,
          location: '西城区后海南沿23号',
          price: 528,
          originalPrice: 628,
          tags: ['民宿', '湖景房', '酒吧街'],
          type: 'homestay',
          tag: '湖景'
        }
      ]
    }
  },
  computed: {
    filteredHotels() {
      let hotels = this.hotels
      
      if (this.activeFilter !== 'all') {
        hotels = hotels.filter(hotel => hotel.type === this.activeFilter)
      }
      
      if (this.searchText) {
        const searchLower = this.searchText.toLowerCase()
        hotels = hotels.filter(hotel => {
          if (hotel.name.toLowerCase().includes(searchLower)) {
            return true
          }
          if (hotel.location.toLowerCase().includes(searchLower)) {
            return true
          }
          if (hotel.tags) {
            return hotel.tags.some(tag =>
              tag.toLowerCase().includes(searchLower)
            )
          }
          return false
        })
      }
      
      return hotels
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    handleHotelClick(hotel) {
      this.$createToast({
        txt: '查看酒店详情：' + hotel.name,
        time: 1500
      }).show()
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .hotel-page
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

    .filter-section
      background-color: $color-white
      padding: 12px 16px
      border-bottom: 1px solid $color-col-line

      .filter-tabs
        display: flex
        overflow-x: auto
        gap: 8px

        .filter-tab
          flex-shrink: 0
          padding: 8px 16px
          background-color: $color-background-ssss
          border-radius: 16px
          font-size: 13px
          color: $color-light-grey
          cursor: pointer
          transition: all 0.3s

          &.active
            background-color: $color-blue
            color: $color-white
            font-weight: bold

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

    .hotel-list
      padding: 0 16px

      .hotel-item
        display: flex
        padding: 16px 0
        border-bottom: 1px solid $color-row-line
        cursor: pointer

        &:last-child
          border-bottom: none

        .hotel-image
          position: relative
          width: 120px
          height: 90px
          flex-shrink: 0
          border-radius: 8px
          overflow: hidden
          margin-right: 12px

          img
            width: 100%
            height: 100%
            object-fit: cover

          .hotel-tag
            position: absolute
            top: 4px
            left: 4px
            background-color: $color-red
            color: $color-white
            font-size: 10px
            padding: 2px 6px
            border-radius: 4px

        .hotel-info
          flex: 1
          display: flex
          flex-direction: column

          .hotel-name
            font-size: 15px
            font-weight: bold
            color: $color-background
            margin-bottom: 6px

          .hotel-tags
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

          .hotel-desc
            display: flex
            align-items: center
            margin-bottom: 6px

            span
              font-size: 12px
              color: rgba(7, 17, 27, 0.5)
              margin-right: 12px

              &.rating
                color: $color-green

          .hotel-location
            display: flex
            align-items: center
            margin-bottom: 6px

            .location-icon
              font-size: 12px
              margin-right: 4px

            .location-text
              font-size: 11px
              color: rgba(7, 17, 27, 0.5)

          .hotel-price
            display: flex
            align-items: baseline

            .price-label
              font-size: 11px
              color: rgba(7, 17, 27, 0.5)
              margin-right: 4px

            .current-price
              font-size: 18px
              font-weight: bold
              color: $color-red

            .original-price
              font-size: 12px
              color: $color-light-grey
              text-decoration: line-through
              margin-left: 8px

    .empty-tips
      text-align: center
      padding: 40px 0

      p
        font-size: 14px
        color: rgba(7, 17, 27, 0.5)
</style>
