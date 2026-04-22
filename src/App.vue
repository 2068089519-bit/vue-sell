<template>
  <div id="app">
    <home v-if="currentPage === 'home'" @goToShop="handleGoToShop" @goToTakeout="handleGoToTakeout" @goToGroupbuy="handleGoToGroupbuy"></home>
    <takeout v-else-if="currentPage === 'takeout'" @goBack="handleGoBackHome" @goToShop="handleGoToShop"></takeout>
    <groupbuy v-else-if="currentPage === 'groupbuy'" @goBack="handleGoBackHome"></groupbuy>
    <div v-else class="shop-detail" @touchmove.prevent>
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>{{ backText }}</span>
      </div>
      <v-header :seller="seller"></v-header>
      <div class="tab-wrapper">
        <tab :tabs="tabs"></tab>
      </div>
    </div>
  </div>
</template>

<script>
  import qs from 'query-string'
  import { getSeller } from 'api'
  import Home from 'components/home/home'
  import Takeout from 'components/takeout/takeout'
  import Groupbuy from 'components/groupbuy/groupbuy'
  import VHeader from 'components/v-header/v-header'
  import Goods from 'components/goods/goods'
  import Ratings from 'components/ratings/ratings'
  import Seller from 'components/seller/seller'
  import Tab from 'components/tab/tab'

  export default {
    data() {
      return {
        currentPage: 'home',
        previousPage: 'home',
        seller: {
          id: qs.parse(location.search).id || 1
        }
      }
    },
    computed: {
      tabs() {
        return [
          {
            label: '商品',
            component: Goods,
            data: {
              seller: this.seller
            }
          },
          {
            label: '评论',
            component: Ratings,
            data: {
              seller: this.seller
            }
          },
          {
            label: '商家',
            component: Seller,
            data: {
              seller: this.seller
            }
          }
        ]
      },
      backText() {
        if (this.previousPage === 'home') {
          return '返回首页'
        } else if (this.previousPage === 'takeout') {
          return '返回外卖'
        }
        return '返回'
      }
    },
    created() {
      this._getSeller()
    },
    methods: {
      _getSeller() {
        getSeller({
          id: this.seller.id
        }).then((seller) => {
          this.seller = Object.assign({}, this.seller, seller)
        })
      },
      handleGoToTakeout() {
        this.currentPage = 'takeout'
      },
      handleGoToGroupbuy() {
        this.currentPage = 'groupbuy'
      },
      handleGoBackHome() {
        this.currentPage = 'home'
      },
      handleGoToShop(shop) {
        this.previousPage = this.currentPage
        this.seller.id = shop.id
        this._getSeller()
        this.currentPage = 'shop'
      },
      goBack() {
        this.currentPage = this.previousPage
      }
    },
    components: {
      Home,
      Takeout,
      Groupbuy,
      Tab,
      VHeader
    }
  }
</script>

<style lang="stylus" scoped>
  #app
    .shop-detail
      .back-btn
        position: fixed
        top: 0
        left: 0
        right: 0
        z-index: 100
        display: flex
        align-items: center
        padding: 12px 16px
        background-color: rgba(0, 0, 0, 0.3)
        color: $color-white
        cursor: pointer

        i
          font-size: 20px
          margin-right: 8px

        span
          font-size: 14px

    >>> .header
      .content-wrapper
        padding-top: 68px

    .tab-wrapper
      position: fixed
      top: 180px
      left: 0
      right: 0
      bottom: 0
</style>
