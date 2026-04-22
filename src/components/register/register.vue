<template>
  <div class="register-page">
    <div class="page-header">
      <div class="back-btn" @click="goBack">
        <i class="icon-arrow_back"></i>
        <span>返回</span>
      </div>
      <div class="page-title">注册</div>
      <div class="placeholder"></div>
    </div>

    <div class="register-content">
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
          <div class="form-label">验证码</div>
          <div class="code-input-wrapper">
            <input 
              type="text" 
              class="form-input code-input" 
              placeholder="请输入验证码" 
              v-model="verifyCode"
              maxlength="6"
            >
            <button 
              class="send-code-btn" 
              :disabled="countdown > 0"
              @click="sendVerifyCode"
            >
              {{ countdown > 0 ? countdown + 's' : '获取验证码' }}
            </button>
          </div>
        </div>

        <div class="form-item">
          <div class="form-label">设置密码</div>
          <input 
            type="password" 
            class="form-input" 
            placeholder="请设置6-16位密码" 
            v-model="password"
          >
          <div class="password-tip">密码由6-16位字母数字组合</div>
        </div>

        <div class="form-item">
          <div class="form-label">确认密码</div>
          <input 
            type="password" 
            class="form-input" 
            placeholder="请再次输入密码" 
            v-model="confirmPassword"
          >
        </div>

        <div class="agreement-section">
          <span class="checkbox" :class="{'checked': agreed}" @click="toggleAgreement">
            <span v-if="agreed" class="check-mark">✓</span>
          </span>
          <span class="agreement-text">
            我已阅读并同意
            <span class="agreement-link" @click.stop="viewAgreement">《用户服务协议》</span>
            和
            <span class="agreement-link" @click.stop="viewAgreement">《隐私政策》</span>
          </span>
        </div>

        <button class="register-btn" @click="handleRegister">注册</button>

        <div class="login-link">
          已有账号？
          <span class="login-text" @click="goToLogin">立即登录</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { saveUser } from 'common/js/user'

export default {
  name: 'RegisterPage',
  data() {
    return {
      phone: '',
      verifyCode: '',
      password: '',
      confirmPassword: '',
      agreed: false,
      countdown: 0
    }
  },
  methods: {
    goBack() {
      this.$emit('goBack')
    },
    toggleAgreement() {
      this.agreed = !this.agreed
    },
    viewAgreement() {
      this.$createToast({
        txt: '协议查看功能开发中...',
        time: 1500
      }).show()
    },
    sendVerifyCode() {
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

      this.$createToast({
        txt: '验证码已发送',
        time: 1500
      }).show()

      this.countdown = 60
      const timer = setInterval(() => {
        this.countdown--
        if (this.countdown <= 0) {
          clearInterval(timer)
        }
      }, 1000)
    },
    handleRegister() {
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

      if (!this.verifyCode) {
        this.$createToast({
          txt: '请输入验证码',
          time: 1500
        }).show()
        return
      }

      if (this.verifyCode.length !== 6) {
        this.$createToast({
          txt: '请输入6位验证码',
          time: 1500
        }).show()
        return
      }

      if (!this.password) {
        this.$createToast({
          txt: '请设置密码',
          time: 1500
        }).show()
        return
      }

      if (this.password.length < 6 || this.password.length > 16) {
        this.$createToast({
          txt: '密码长度为6-16位',
          time: 1500
        }).show()
        return
      }

      if (this.password !== this.confirmPassword) {
        this.$createToast({
          txt: '两次密码输入不一致',
          time: 1500
        }).show()
        return
      }

      if (!this.agreed) {
        this.$createToast({
          txt: '请先同意用户协议',
          time: 1500
        }).show()
        return
      }

      const user = {
        id: Date.now(),
        phone: this.phone,
        password: '',
        rememberMe: false,
        nickname: '用户' + this.phone.slice(-4),
        avatar: 'https://picsum.photos/100/100?random=' + Date.now(),
        createdAt: Date.now()
      }

      saveUser(user)

      this.$createToast({
        txt: '注册成功',
        time: 1500
      }).show()

      setTimeout(() => {
        this.$emit('registerSuccess', user)
      }, 500)
    },
    goToLogin() {
      this.$emit('goToLogin')
    }
  }
}
</script>

<style lang="stylus" scoped>
  @import "~common/stylus/mixin"
  @import "~common/stylus/variable"

  .register-page
    width: 100%
    min-height: 100vh
    background: linear-gradient(180deg, $color-blue 0%, $color-white 25%)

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

    .register-content
      padding: 20px 30px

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

          .code-input-wrapper
            display: flex
            gap: 12px

            .code-input
              flex: 1

            .send-code-btn
              width: 110px
              height: 48px
              background-color: $color-light-blue
              color: $color-blue
              border: none
              border-radius: 8px
              font-size: 13px
              font-weight: 500
              cursor: pointer
              flex-shrink: 0

              &:disabled
                opacity: 0.6
                cursor: not-allowed

          .password-tip
            font-size: 11px
            color: $color-light-grey
            margin-top: 6px

    .agreement-section
      display: flex
      align-items: flex-start
      margin-bottom: 24px

      .checkbox
        width: 18px
        height: 18px
        border: 1px solid $color-col-line
        border-radius: 4px
        display: flex
        align-items: center
        justify-content: center
        margin-right: 8px
        margin-top: 2px
        flex-shrink: 0
        cursor: pointer
        transition: all 0.3s

        &.checked
          background-color: $color-blue
          border-color: $color-blue

        .check-mark
          color: $color-white
          font-size: 12px
          font-weight: bold

      .agreement-text
        font-size: 12px
        color: $color-light-grey
        line-height: 1.6

        .agreement-link
          color: $color-blue
          cursor: pointer

    .register-btn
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

    .login-link
      text-align: center
      font-size: 14px
      color: $color-light-grey
      margin-top: 20px

      .login-text
        color: $color-blue
        cursor: pointer
        font-weight: 500
</style>
