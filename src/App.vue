<template>
  <div id="app">
    <home 
      v-if="currentPage === 'home'" 
      :currentUser="currentUser"
      @goToShop="handleGoToShop" 
      @goToTakeout="handleGoToTakeout" 
      @goToGroupbuy="handleGoToGroupbuy"
      @goToHotel="handleGoToHotel"
      @goToPharmacy="handleGoToPharmacy"
      @goToSupermarket="handleGoToSupermarket"
      @goToFresh="handleGoToFresh"
      @goToFlower="handleGoToFlower"
      @goToLogin="handleGoToLogin"
      @goToRegister="handleGoToRegister"
      @goToVoucher="handleGoToVoucher"
      @userLoggedOut="handleUserLoggedOut"
    ></home>
    <takeout v-else-if="currentPage === 'takeout'" @goBack="handleGoBackHome" @goToShop="handleGoToShop"></takeout>
    <groupbuy v-else-if="currentPage === 'groupbuy'" @goBack="handleGoBackHome"></groupbuy>
    <hotel v-else-if="currentPage === 'hotel'" @goBack="handleGoBackHome"></hotel>
    <pharmacy v-else-if="currentPage === 'pharmacy'" @goBack="handleGoBackHome"></pharmacy>
    <supermarket v-else-if="currentPage === 'supermarket'" @goBack="handleGoBackHome"></supermarket>
    <fresh v-else-if="currentPage === 'fresh'" @goBack="handleGoBackHome"></fresh>
    <flower v-else-if="currentPage === 'flower'" @goBack="handleGoBackHome"></flower>
    <login 
      v-else-if="currentPage === 'login'" 
      @goBack="handleGoBackHome" 
      @loginSuccess="handleLoginSuccess"
      @goToRegister="handleGoToRegister"
    ></login>
    <register 
      v-else-if="currentPage === 'register'" 
      @goBack="handleGoBackHome" 
      @registerSuccess="handleRegisterSuccess"
      @goToLogin="handleGoToLogin"
    ></register>
    <voucher 
      v-else-if="currentPage === 'voucher'" 
      @goBack="handleGoBackHome"
      @goToHome="handleGoToHome"
    ></voucher>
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
  import { loadUser } from 'common/js/user'
  import Home from 'components/home/home'
  import Takeout from 'components/takeout/takeout'
  import Groupbuy from 'components/groupbuy/groupbuy'
  import Hotel from 'components/hotel/hotel'
  import Pharmacy from 'components/pharmacy/pharmacy'
  import Supermarket from 'components/supermarket/supermarket'
  import Fresh from 'components/fresh/fresh'
  import Flower from 'components/flower/flower'
  import Login from 'components/login/login'
  import Register from 'components/register/register'
  import Voucher from 'components/voucher/voucher'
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
        currentUser: null,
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
      this._initUser()
    },
    methods: {
      _getSeller() {
        getSeller({
          id: this.seller.id
        }).then((seller) => {
          this.seller = Object.assign({}, this.seller, seller)
        })
      },
      _initUser() {
        this.currentUser = loadUser()
      },
      handleGoToTakeout() {
        this.currentPage = 'takeout'
      },
      handleGoToGroupbuy() {
        this.currentPage = 'groupbuy'
      },
      handleGoToHotel() {
        this.currentPage = 'hotel'
      },
      handleGoToPharmacy() {
        this.currentPage = 'pharmacy'
      },
      handleGoToSupermarket() {
        this.currentPage = 'supermarket'
      },
      handleGoToFresh() {
        this.currentPage = 'fresh'
      },
      handleGoToFlower() {
        this.currentPage = 'flower'
      },
      handleGoToLogin() {
        this.previousPage = this.currentPage
        this.currentPage = 'login'
      },
      handleGoToRegister() {
        this.previousPage = this.currentPage
        this.currentPage = 'register'
      },
      handleGoToVoucher() {
        if (!this.currentUser) {
          this.handleGoToLogin()
          return
        }
        this.previousPage = this.currentPage
        this.currentPage = 'voucher'
      },
      handleLoginSuccess(user) {
        this.currentUser = user
        this.currentPage = this.previousPage
      },
      handleRegisterSuccess(user) {
        this.currentUser = user
        this.currentPage = this.previousPage
      },
      handleUserLoggedOut() {
        this.currentUser = null
      },
      handleGoBackHome() {
        this.currentPage = 'home'
      },
      handleGoToHome() {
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
      Hotel,
      Pharmacy,
      Supermarket,
      Fresh,
      Flower,
      Login,
      Register,
      Voucher,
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
