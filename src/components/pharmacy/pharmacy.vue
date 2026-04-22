<template>
  <div class="pharmacy-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">买药</div>
      <div class="placeholder"></div>
    </div>

    <div class="quick-access">
      <div class="quick-item" v-for="item in quickItems" :key="item.id" @click="handleQuickClick(item)">
        <div class="quick-icon" :style="{ background: item.color }">
          <span class="quick-emoji">{{ item.emoji }}</span>
        </div>
        <span class="quick-name">{{ item.name }}</span>
      </div>
    </div>

    <div class="search-section">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" placeholder="搜索药品、症状" v-model="searchText">
      </div>
    </div>

    <div class="category-section">
      <div class="category-title">
        <span class="title-icon">💊</span>
        <span>药品分类</span>
      </div>
      <div class="category-grid">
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

    <div class="medicine-section">
      <div class="section-header">
        <span class="section-title">{{ currentCategoryName }}</span>
        <span class="sort-btn" @click="toggleSort">
          价格
          <span class="sort-arrow">{{ sortAsc ? '↑' : '↓' }}</span>
        </span>
      </div>
      <div class="medicine-list">
        <div class="medicine-item" v-for="medicine in sortedMedicines" :key="medicine.id" @click="handleMedicineClick(medicine)">
          <div class="medicine-image">
            <img :src="medicine.image" :alt="medicine.name">
            <div class="otc-tag" v-if="medicine.otc">OTC</div>
          </div>
          <div class="medicine-info">
            <div class="medicine-name">{{ medicine.name }}</div>
            <div class="medicine-spec">{{ medicine.spec }}</div>
            <div class="medicine-manufacturer">{{ medicine.manufacturer }}</div>
            <div class="medicine-tags" v-if="medicine.tags">
              <span class="tag" v-for="tag in medicine.tags" :key="tag">{{ tag }}</span>
            </div>
            <div class="medicine-price-row">
              <div class="medicine-price">
                <span class="current-price">¥{{ medicine.price }}</span>
                <span class="original-price" v-if="medicine.originalPrice">¥{{ medicine.originalPrice }}</span>
              </div>
              <button class="add-btn" @click.stop="handleAddCart(medicine)">+ 加入</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PharmacyPage',
  data() {
    return {
      searchText: '',
      activeCategory: 'all',
      sortAsc: true,
      quickItems: [
        { id: 1, name: '感冒发烧', emoji: '🤒', color: '#ff6b6b' },
        { id: 2, name: '肠胃不适', emoji: '🤢', color: '#4ecdc4' },
        { id: 3, name: '头痛止痛', emoji: '😣', color: '#45b7d1' },
        { id: 4, name: '皮肤用药', emoji: '🧴', color: '#96ceb4' },
        { id: 5, name: '维生素', emoji: '💪', color: '#ffeaa7' },
        { id: 6, name: '医疗器械', emoji: '🏥', color: '#a29bfe' },
        { id: 7, name: '男科用药', emoji: '👨', color: '#fd79a8' },
        { id: 8, name: '妇科用药', emoji: '👩', color: '#636e72' }
      ],
      categories: [
        { id: 'all', name: '全部', emoji: '💊' },
        { id: 'cold', name: '感冒发烧', emoji: '🤒' },
        { id: 'stomach', name: '肠胃用药', emoji: '🤢' },
        { id: 'pain', name: '止痛镇痛', emoji: '😣' },
        { id: 'skin', name: '皮肤用药', emoji: '🧴' },
        { id: 'vitamin', name: '维生素', emoji: '💪' }
      ],
      medicines: [
        {
          id: 1,
          name: '999感冒灵颗粒',
          spec: '10g×10袋',
          manufacturer: '华润三九医药股份有限公司',
          price: 15.8,
          originalPrice: 19.8,
          image: 'https://picsum.photos/80/80?random=501',
          otc: true,
          tags: ['感冒', '发烧'],
          category: 'cold'
        },
        {
          id: 2,
          name: '布洛芬缓释胶囊',
          spec: '0.3g×20粒',
          manufacturer: '中美天津史克制药有限公司',
          price: 28.5,
          originalPrice: null,
          image: 'https://picsum.photos/80/80?random=502',
          otc: true,
          tags: ['止痛', '退烧'],
          category: 'pain'
        },
        {
          id: 3,
          name: '健胃消食片',
          spec: '0.5g×36片',
          manufacturer: '江中药业股份有限公司',
          price: 12.9,
          originalPrice: 15.9,
          image: 'https://picsum.photos/80/80?random=503',
          otc: true,
          tags: ['肠胃', '消化不良'],
          category: 'stomach'
        },
        {
          id: 4,
          name: '达克宁乳膏',
          spec: '20g',
          manufacturer: '西安杨森制药有限公司',
          price: 24.5,
          originalPrice: null,
          image: 'https://picsum.photos/80/80?random=504',
          otc: true,
          tags: ['皮肤', '脚气'],
          category: 'skin'
        },
        {
          id: 5,
          name: '维生素C咀嚼片',
          spec: '100mg×60片',
          manufacturer: '汤臣倍健股份有限公司',
          price: 39.9,
          originalPrice: 59.9,
          image: 'https://picsum.photos/80/80?random=505',
          otc: true,
          tags: ['维生素', '增强免疫力'],
          category: 'vitamin'
        },
        {
          id: 6,
          name: '复方氨酚烷胺片',
          spec: '12片',
          manufacturer: '吉林省吴太感康药业有限公司',
          price: 18.5,
          originalPrice: 22.5,
          image: 'https://picsum.photos/80/80?random=506',
          otc: true,
          tags: ['感冒', '鼻塞'],
          category: 'cold'
        },
        {
          id: 7,
          name: '藿香正气水',
          spec: '10ml×10支',
          manufacturer: '四川太极集团',
          price: 8.9,
          originalPrice: null,
          image: 'https://picsum.photos/80/80?random=507',
          otc: true,
          tags: ['中暑', '肠胃'],
          category: 'stomach'
        },
        {
          id: 8,
          name: '维生素E软胶囊',
          spec: '100mg×30粒',
          manufacturer: '浙江医药股份有限公司',
          price: 29.9,
          originalPrice: 45.0,
          image: 'https://picsum.photos/80/80?random=508',
          otc: true,
          tags: ['维生素', '美容养颜'],
          category: 'vitamin'
        }
      ]
    }
  },
  computed: {
    currentCategoryName() {
      const category = this.categories.find(c => c.id === this.activeCategory)
      return category ? category.name : '全部药品'
    },
    filteredMedicines() {
      let medicines = this.medicines
      
      if (this.activeCategory !== 'all') {
        medicines = medicines.filter(medicine => medicine.category === this.activeCategory)
      }
      
      if (this.searchText) {
        const searchLower = this.searchText.toLowerCase()
        medicines = medicines.filter(medicine => {
          if (medicine.name.toLowerCase().includes(searchLower)) {
            return true
          }
          if (medicine.manufacturer.toLowerCase().includes(searchLower)) {
            return true
          }
          if (medicine.tags) {
            return medicine.tags.some(tag =>
              tag.toLowerCase().includes(searchLower)
            )
          }
          return false
        })
      }
      
      return medicines
    },
    sortedMedicines() {
      const medicines = [...this.filteredMedicines]
      return medicines.sort((a, b) => {
        if (this.sortAsc) {
          return a.price - b.price
        } else {
          return b.price - a.price
        }
      })
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    handleQuickClick(item) {
      this.searchText = item.name
      this.activeCategory = 'all'
    },
    handleMedicineClick(medicine) {
      this.$createToast({
        txt: '查看药品详情：' + medicine.name,
        time: 1500
      }).show()
    },
    handleAddCart(medicine) {
      this.$createToast({
        txt: '已加入购物车：' + medicine.name,
        time: 1500
      }).show()
    },
    toggleSort() {
      this.sortAsc = !this.sortAsc
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .pharmacy-page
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

    .quick-access
      padding: 16px
      background-color: $color-white
      border-bottom: 1px solid $color-col-line

      .quick-item
        display: inline-block
        width: 25%
        text-align: center
        padding: 8px
        cursor: pointer
        box-sizing: border-box

        .quick-icon
          width: 44px
          height: 44px
          border-radius: 50%
          display: flex
          align-items: center
          justify-content: center
          margin: 0 auto 6px

          .quick-emoji
            font-size: 20px

        .quick-name
          font-size: 11px
          color: $color-background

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

    .category-section
      padding: 16px
      background-color: $color-white
      margin-top: 10px

      .category-title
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

      .category-grid
        display: flex
        flex-wrap: wrap
        gap: 8px

        .category-item
          display: flex
          align-items: center
          padding: 8px 12px
          background-color: $color-background-ssss
          border-radius: 16px
          cursor: pointer
          transition: all 0.3s

          &.active
            background-color: $color-blue
            color: $color-white

            .category-name
              color: $color-white

          .category-emoji
            font-size: 16px
            margin-right: 4px

          .category-name
            font-size: 12px
            color: $color-background

    .medicine-section
      padding: 16px
      background-color: $color-white
      margin-top: 10px

      .section-header
        display: flex
        justify-content: space-between
        align-items: center
        margin-bottom: 12px

        .section-title
          font-size: 15px
          font-weight: bold
          color: $color-background

        .sort-btn
          display: flex
          align-items: center
          font-size: 12px
          color: $color-blue
          cursor: pointer

          .sort-arrow
            margin-left: 2px

      .medicine-list
        display: flex
        flex-direction: column
        gap: 12px

        .medicine-item
          display: flex
          padding: 12px
          background-color: $color-background-ssss
          border-radius: 8px
          cursor: pointer

          .medicine-image
            position: relative
            width: 80px
            height: 80px
            flex-shrink: 0
            border-radius: 8px
            overflow: hidden
            margin-right: 12px
            background-color: $color-white

            img
              width: 100%
              height: 100%
              object-fit: contain

            .otc-tag
              position: absolute
              top: 4px
              right: 4px
              background-color: $color-green
              color: $color-white
              font-size: 10px
              padding: 2px 6px
              border-radius: 4px
              font-weight: bold

          .medicine-info
            flex: 1
            display: flex
            flex-direction: column
            justify-content: space-between

            .medicine-name
              font-size: 14px
              font-weight: bold
              color: $color-background
              margin-bottom: 4px

            .medicine-spec
              font-size: 11px
              color: $color-light-grey
              margin-bottom: 2px

            .medicine-manufacturer
              font-size: 10px
              color: rgba(7, 17, 27, 0.5)
              margin-bottom: 4px

            .medicine-tags
              display: flex
              flex-wrap: wrap
              gap: 4px
              margin-bottom: 6px

              .tag
                font-size: 10px
                color: $color-blue
                background-color: $color-light-blue
                padding: 2px 4px
                border-radius: 2px

            .medicine-price-row
              display: flex
              justify-content: space-between
              align-items: center

              .medicine-price
                display: flex
                align-items: baseline

                .current-price
                  font-size: 16px
                  font-weight: bold
                  color: $color-red

                .original-price
                  font-size: 11px
                  color: $color-light-grey
                  text-decoration: line-through
                  margin-left: 6px

              .add-btn
                background-color: $color-red
                color: $color-white
                border: none
                border-radius: 12px
                padding: 4px 12px
                font-size: 12px
                cursor: pointer
</style>
