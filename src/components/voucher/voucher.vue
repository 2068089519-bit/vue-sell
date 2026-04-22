<template>
  <div class="voucher-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">我的代金券</div>
      <div class="placeholder"></div>
    </div>

    <div class="tab-section">
      <div 
        class="tab-item" 
        :class="{'active': activeTab === 'available'}" 
        @click="activeTab = 'available'"
      >
        <span class="tab-name">可使用</span>
        <span class="tab-count" v-if="availableVouchers.length > 0">({{ availableVouchers.length }})</span>
      </div>
      <div 
        class="tab-item" 
        :class="{'active': activeTab === 'used'}" 
        @click="activeTab = 'used'"
      >
        <span class="tab-name">已使用</span>
        <span class="tab-count" v-if="usedVouchers.length > 0">({{ usedVouchers.length }})</span>
      </div>
      <div 
        class="tab-item" 
        :class="{'active': activeTab === 'expired'}" 
        @click="activeTab = 'expired'"
      >
        <span class="tab-name">已过期</span>
        <span class="tab-count" v-if="expiredVouchers.length > 0">({{ expiredVouchers.length }})</span>
      </div>
    </div>

    <div class="voucher-list" v-if="activeTab === 'available' && availableVouchers.length > 0">
      <div class="voucher-item available" v-for="voucher in availableVouchers" :key="voucher.id">
        <div class="voucher-left">
          <div class="voucher-value">
            <span class="currency">¥</span>
            <span class="amount">{{ voucher.value }}</span>
          </div>
          <div class="voucher-condition" v-if="voucher.minAmount">
            满{{ voucher.minAmount }}可用
          </div>
          <div class="voucher-condition" v-else>
            无门槛
          </div>
        </div>
        <div class="voucher-divider">
          <div class="divider-circle top"></div>
          <div class="divider-dashes"></div>
          <div class="divider-circle bottom"></div>
        </div>
        <div class="voucher-right">
          <div class="voucher-name">{{ voucher.name }}</div>
          <div class="voucher-scope" v-if="voucher.scope">{{ voucher.scope }}</div>
          <div class="voucher-time">
            有效期至：{{ formatDate(voucher.expireTime) }}
          </div>
          <button class="use-btn" @click="handleUseVoucher(voucher)">立即使用</button>
        </div>
      </div>
    </div>

    <div class="voucher-list" v-if="activeTab === 'used' && usedVouchers.length > 0">
      <div class="voucher-item used" v-for="voucher in usedVouchers" :key="voucher.id">
        <div class="voucher-left">
          <div class="voucher-value">
            <span class="currency">¥</span>
            <span class="amount">{{ voucher.value }}</span>
          </div>
          <div class="voucher-condition" v-if="voucher.minAmount">
            满{{ voucher.minAmount }}可用
          </div>
          <div class="voucher-condition" v-else>
            无门槛
          </div>
        </div>
        <div class="voucher-divider">
          <div class="divider-circle top"></div>
          <div class="divider-dashes"></div>
          <div class="divider-circle bottom"></div>
        </div>
        <div class="voucher-right">
          <div class="voucher-name">{{ voucher.name }}</div>
          <div class="voucher-scope" v-if="voucher.scope">{{ voucher.scope }}</div>
          <div class="voucher-time">
            使用时间：{{ formatDate(voucher.usedAt) }}
          </div>
          <div class="used-tag">已使用</div>
        </div>
      </div>
    </div>

    <div class="voucher-list" v-if="activeTab === 'expired' && expiredVouchers.length > 0">
      <div class="voucher-item expired" v-for="voucher in expiredVouchers" :key="voucher.id">
        <div class="voucher-left">
          <div class="voucher-value">
            <span class="currency">¥</span>
            <span class="amount">{{ voucher.value }}</span>
          </div>
          <div class="voucher-condition" v-if="voucher.minAmount">
            满{{ voucher.minAmount }}可用
          </div>
          <div class="voucher-condition" v-else>
            无门槛
          </div>
        </div>
        <div class="voucher-divider">
          <div class="divider-circle top"></div>
          <div class="divider-dashes"></div>
          <div class="divider-circle bottom"></div>
        </div>
        <div class="voucher-right">
          <div class="voucher-name">{{ voucher.name }}</div>
          <div class="voucher-scope" v-if="voucher.scope">{{ voucher.scope }}</div>
          <div class="voucher-time">
            有效期至：{{ formatDate(voucher.expireTime) }}
          </div>
          <div class="expired-tag">已过期</div>
        </div>
      </div>
    </div>

    <div class="empty-section" v-if="currentVouchers.length === 0">
      <div class="empty-icon">🎫</div>
      <div class="empty-text">{{ emptyText }}</div>
      <button class="go-shop-btn" @click="goToShop">去逛逛</button>
    </div>
  </div>
</template>

<script>
import { loadVouchers, getAvailableVouchers, getUsedVouchers, getExpiredVouchers, useVoucher, addVoucher } from 'common/js/user'

export default {
  name: 'VoucherPage',
  data() {
    return {
      activeTab: 'available',
      vouchers: []
    }
  },
  created() {
    this.vouchers = loadVouchers()
    if (this.vouchers.length === 0) {
      this.initSampleVouchers()
    }
  },
  computed: {
    availableVouchers() {
      return getAvailableVouchers()
    },
    usedVouchers() {
      return getUsedVouchers()
    },
    expiredVouchers() {
      return getExpiredVouchers()
    },
    currentVouchers() {
      if (this.activeTab === 'available') {
        return this.availableVouchers
      } else if (this.activeTab === 'used') {
        return this.usedVouchers
      }
      return this.expiredVouchers
    },
    emptyText() {
      if (this.activeTab === 'available') {
        return '暂无可用代金券'
      } else if (this.activeTab === 'used') {
        return '暂无已使用代金券'
      }
      return '暂无已过期代金券'
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    initSampleVouchers() {
      const sampleVouchers = [
        {
          name: '新用户专享券',
          value: 10,
          minAmount: 50,
          scope: '全场通用',
          expireTime: Date.now() + 86400000 * 30
        },
        {
          name: '外卖满减券',
          value: 8,
          minAmount: 35,
          scope: '外卖商家可用',
          expireTime: Date.now() + 86400000 * 15
        },
        {
          name: '无门槛券',
          value: 5,
          minAmount: 0,
          scope: '全场通用',
          expireTime: Date.now() + 86400000 * 7
        },
        {
          name: '超市满减券',
          value: 20,
          minAmount: 99,
          scope: '超市商家可用',
          expireTime: Date.now() - 86400000 * 5
        }
      ]

      sampleVouchers.forEach(voucher => {
        addVoucher(voucher)
      })
    },
    formatDate(timestamp) {
      if (!timestamp) return ''
      const date = new Date(timestamp)
      const year = date.getFullYear()
      const month = (date.getMonth() + 1).toString().padStart(2, '0')
      const day = date.getDate().toString().padStart(2, '0')
      return `${year}-${month}-${day}`
    },
    handleUseVoucher(voucher) {
      this.$createToast({
        txt: '立即使用：' + voucher.name,
        time: 1500
      }).show()
    },
    goToShop() {
      this.$emit('goToHome')
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .voucher-page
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

    .tab-section
      display: flex
      background-color: $color-white
      padding: 0 16px
      border-bottom: 1px solid $color-col-line

      .tab-item
        flex: 1
        display: flex
        align-items: center
        justify-content: center
        padding: 14px 0
        cursor: pointer
        position: relative

        &.active
          .tab-name
            color: $color-red
            font-weight: bold

          &::after
            content: ''
            position: absolute
            bottom: 0
            left: 50%
            transform: translateX(-50%)
            width: 40px
            height: 2px
            background-color: $color-red

        .tab-name
          font-size: 14px
          color: $color-background

        .tab-count
          font-size: 12px
          color: $color-light-grey
          margin-left: 4px

    .voucher-list
      padding: 12px 16px

      .voucher-item
        display: flex
        background-color: $color-white
        border-radius: 8px
        margin-bottom: 12px
        overflow: hidden
        position: relative
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05)

        &.used, &.expired
          .voucher-left
            background-color: #e0e0e0

            .voucher-value
              .currency, .amount
                color: #999

          .voucher-right
            .voucher-name
              color: #999

        .voucher-left
          width: 100px
          flex-shrink: 0
          display: flex
          flex-direction: column
          align-items: center
          justify-content: center
          background: linear-gradient(135deg, $color-red 0%, #ff9500 100%)
          padding: 16px 8px

          .voucher-value
            display: flex
            align-items: baseline
            margin-bottom: 4px

            .currency
              font-size: 14px
              color: $color-white
              font-weight: bold

            .amount
              font-size: 32px
              color: $color-white
              font-weight: bold
              line-height: 1

          .voucher-condition
            font-size: 11px
            color: rgba(255, 255, 255, 0.9)

        .voucher-divider
          width: 16px
          flex-shrink: 0
          position: relative

          .divider-circle
            position: absolute
            left: -8px
            width: 16px
            height: 16px
            background-color: $color-background-ssss
            border-radius: 50%
            z-index: 1

            &.top
              top: -8px

            &.bottom
              bottom: -8px

          .divider-dashes
            position: absolute
            left: 50%
            top: 8px
            bottom: 8px
            width: 1px
            border-left: 1px dashed $color-col-line
            transform: translateX(-50%)

        .voucher-right
          flex: 1
          padding: 16px
          display: flex
          flex-direction: column
          position: relative

          .voucher-name
            font-size: 15px
            font-weight: bold
            color: $color-background
            margin-bottom: 4px

          .voucher-scope
            font-size: 12px
            color: $color-light-grey
            margin-bottom: 4px

          .voucher-time
            font-size: 11px
            color: $color-light-grey
            margin-bottom: 12px

          .use-btn
            align-self: flex-start
            background: linear-gradient(135deg, $color-red 0%, #ff9500 100%)
            color: $color-white
            border: none
            border-radius: 12px
            padding: 6px 16px
            font-size: 13px
            cursor: pointer
            margin-top: auto

          .used-tag, .expired-tag
            position: absolute
            right: 16px
            bottom: 16px
            font-size: 13px
            color: #999
            font-weight: 500

    .empty-section
      display: flex
      flex-direction: column
      align-items: center
      padding: 60px 20px

      .empty-icon
        font-size: 64px
        margin-bottom: 16px

      .empty-text
        font-size: 14px
        color: $color-light-grey
        margin-bottom: 24px

      .go-shop-btn
        background-color: $color-blue
        color: $color-white
        border: none
        border-radius: 20px
        padding: 10px 32px
        font-size: 14px
        cursor: pointer
</style>
