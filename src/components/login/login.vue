<template>
  <div class="login-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">登录</div>
      <div class="placeholder"></div>
    </div>

    <div class="login-content">
      <div class="logo-section">
        <div class="logo-icon">🐦</div>
        <div class="logo-text">蜂鸟专送</div>
      </div>

      <div class="form-section">
        <div class="form-item">
          <div class="form-label">手机号</div>
          <input 
            type="tel" 
            class="form-input" 
            placeholder="请输入手机号" 
            v-model="phone"
            maxlength="11"
          >
        </div>

        <div class="form-item">
          <div class="form-label">密码</div>
          <input 
            type="password" 
            class="form-input" 
            placeholder="请输入密码" 
            v-model="password"
          >
        </div>

        <div class="form-options">
          <div class="remember-me" @click="toggleRemember">
            <span class="checkbox" :class="{'checked': rememberMe}">
              <span v-if="rememberMe" class="check-mark">✓</span>
            </span>
            <span class="remember-text">记住密码</span>
          </div>
          <div class="forgot-password" @click="handleForgotPassword">
            忘记密码？
          </div>
        </div>

        <button class="login-btn" @click="handleLogin">登录</button>

        <div class="other-login">
          <div class="divider-line"></div>
          <span class="divider-text">其他登录方式</span>
          <div class="divider-line"></div>
        </div>

        <div class="social-login">
          <div class="social-item" @click="handleSocialLogin('wechat')">
            <div class="social-icon wechat">微信</div>
            <span class="social-name">微信</span>
          </div>
          <div class="social-item" @click="handleSocialLogin('qq')">
            <div class="social-icon qq">QQ</div>
            <span class="social-name">QQ</span>
          </div>
          <div class="social-item" @click="handleSocialLogin('weibo')">
            <div class="social-icon weibo">微博</div>
            <span class="social-name">微博</span>
          </div>
        </div>

        <div class="register-link">
          还没有账号？
          <span class="register-text" @click="goToRegister">立即注册</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { saveUser, loadUser } from 'common/js/user'

export default {
  name: 'LoginPage',
  data() {
    return {
      phone: '',
      password: '',
      rememberMe: false
    }
  },
  created() {
    const savedUser = loadUser()
    if (savedUser && savedUser.rememberMe) {
      this.phone = savedUser.phone || ''
      this.password = savedUser.password || ''
      this.rememberMe = true
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    toggleRemember() {
      this.rememberMe = !this.rememberMe
    },
    handleForgotPassword() {
      this.$createToast({
        txt: '忘记密码功能开发中...',
        time: 1500
      }).show()
    },
    handleLogin() {
      if (!this.phone) {
        this.$createToast({
          txt: '请输入手机号',
          time: 1500
        }).show()
        return
      }

      if (!/^1[3-9]\d{9}$/.test(this.phone)) {
        this.$createToast({
          txt: '请输入正确的手机号',
          time: 1500
        }).show()
        return
      }

      if (!this.password) {
        this.$createToast({
          txt: '请输入密码',
          time: 1500
        }).show()
        return
      }

      if (this.password.length < 6) {
        this.$createToast({
          txt: '密码长度不能少于6位',
          time: 1500
        }).show()
        return
      }

      const user = {
        id: Date.now(),
        phone: this.phone,
        password: this.rememberMe ? this.password : '',
        rememberMe: this.rememberMe,
        nickname: '用户' + this.phone.slice(-4),
        avatar: 'https://picsum.photos/100/100?random=' + Date.now(),
        createdAt: Date.now()
      }

      saveUser(user)

      this.$createToast({
        txt: '登录成功',
        time: 1500
      }).show()

      setTimeout(() => {
        this.$emit('loginSuccess', user)
      }, 500)
    },
    handleSocialLogin(type) {
      const typeNames = {
        wechat: '微信',
        qq: 'QQ',
        weibo: '微博'
      }

      const user = {
        id: Date.now(),
        phone: '',
        password: '',
        rememberMe: true,
        nickname: typeNames[type] + '用户' + Date.now().toString().slice(-4),
        avatar: 'https://picsum.photos/100/100?random=' + Date.now(),
        loginType: type,
        createdAt: Date.now()
      }

      saveUser(user)

      this.$createToast({
        txt: typeNames[type] + '登录成功',
        time: 1500
      }).show()

      setTimeout(() => {
        this.$emit('loginSuccess', user)
      }, 500)
    },
    goToRegister() {
      this.$emit('goToRegister')
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .login-page
    width: 100%
    min-height: 100vh
    background: linear-gradient(180deg, $color-blue 0%, $color-white 30%)

    .page-header
      display: flex
      justify-content: space-between
      align-items: center
      padding: 12px 16px

      .back-btn
        display: flex
        align-items: center
        cursor: pointer
        color: $color-white
        font-size: 14px

        i
          font-size: 20px
          margin-right: 4px

      .page-title
        font-size: 16px
        font-weight: bold
        color: $color-white

      .placeholder
        width: 60px

    .login-content
      padding: 20px 30px

      .logo-section
        display: flex
        flex-direction: column
        align-items: center
        margin-bottom: 40px

        .logo-icon
          width: 80px
          height: 80px
          background-color: $color-white
          border-radius: 50%
          display: flex
          align-items: center
          justify-content: center
          font-size: 40px
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1)
          margin-bottom: 12px

        .logo-text
          font-size: 20px
          font-weight: bold
          color: $color-white

    .form-section
      background-color: $color-white
      border-radius: 16px
      padding: 24px
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08)

      .form-item
        margin-bottom: 20px

        .form-label
          font-size: 14px
          color: $color-background
          margin-bottom: 8px
          font-weight: 500

        .form-input
          width: 100%
          height: 48px
          padding: 0 16px
          border: 1px solid $color-col-line
          border-radius: 8px
          font-size: 15px
          color: $color-background
          outline: none
          transition: border-color 0.3s

          &:focus
            border-color: $color-blue

          &::placeholder
            color: rgba(7, 17, 27, 0.3)

      .form-options
        display: flex
        justify-content: space-between
        align-items: center
        margin-bottom: 24px

        .remember-me
          display: flex
          align-items: center
          cursor: pointer

          .checkbox
            width: 18px
            height: 18px
            border: 1px solid $color-col-line
            border-radius: 4px
            display: flex
            align-items: center
            justify-content: center
            margin-right: 6px
            transition: all 0.3s

            &.checked
              background-color: $color-blue
              border-color: $color-blue

            .check-mark
              color: $color-white
              font-size: 12px
              font-weight: bold

          .remember-text
            font-size: 13px
            color: $color-light-grey

        .forgot-password
          font-size: 13px
          color: $color-blue
          cursor: pointer

      .login-btn
        width: 100%
        height: 48px
        background: linear-gradient(135deg, $color-blue 0%, #0066cc 100%)
        color: $color-white
        border: none
        border-radius: 24px
        font-size: 16px
        font-weight: bold
        cursor: pointer
        transition: transform 0.2s, box-shadow 0.2s

        &:active
          transform: scale(0.98)
          box-shadow: 0 2px 8px rgba(0, 102, 204, 0.3)

      .other-login
        display: flex
        align-items: center
        margin: 30px 0 20px

        .divider-line
          flex: 1
          height: 1px
          background-color: $color-col-line

        .divider-text
          padding: 0 16px
          font-size: 12px
          color: $color-light-grey

      .social-login
        display: flex
        justify-content: center
        gap: 40px
        margin-bottom: 30px

        .social-item
          display: flex
          flex-direction: column
          align-items: center
          cursor: pointer

          .social-icon
            width: 50px
            height: 50px
            border-radius: 50%
            display: flex
            align-items: center
            justify-content: center
            font-size: 14px
            color: $color-white
            margin-bottom: 8px

            &.wechat
              background-color: #07c160

            &.qq
              background-color: #12b7f5

            &.weibo
              background-color: #ff6b6b

          .social-name
            font-size: 12px
            color: $color-light-grey

      .register-link
        text-align: center
        font-size: 14px
        color: $color-light-grey

        .register-text
          color: $color-blue
          cursor: pointer
          font-weight: 500
</style>
