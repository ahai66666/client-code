import { mountAutoReply } from './auto-reply.js'
import { state, toggleConversations } from './state.js'
import { card, settingRow } from './list-item.js'
import { renderHtmlComponent as render } from '@text-to-ui/components-html'
import { sidebarNavMarkup } from '../../../components/_runtime/packages/components-html/src/sidebar/index.js'
import { escape as esc } from './state.js'
import { createSettings, assistantAccounts } from '../../api/settings.js'

// Keep edits across modal openings for the current session.
const { tree, prefs } = createSettings()

function toggleRow(title, desc, key) {
  const template = document.createElement('template')
  template.innerHTML = render('switch', { checked: Boolean(prefs[key]), label: '', description: '' })
  const input = template.content.querySelector('input')
  input.dataset.setting = key
  input.setAttribute('aria-label', title)
  return settingRow(title, desc, template.innerHTML)
}

function infoRow(title, desc, value) {
  return settingRow(
    title,
    desc,
    '<span class="settings-item__value" data-typography-role="body-m">' + esc(value) + '</span>'
  )
}

function accountSelector(email) {
  return render('select', {
        size: 'standard',
        surface: 'gray',
        label: '',
        showLabel: false,
        value: email,
        items: assistantAccounts.map((a) => a.email)
      })
}

function detailMarkup(secId, account, replyAccount) {
  switch (secId) {
    case 'conversation':
      prefs.threaded = state.threaded
      return card(toggleRow('会话模式', '将同一主题的邮件归为一组', 'threaded'))
    case 'auto-reply':
      return card(settingRow('电子邮件账号', '', accountSelector(replyAccount))) +
        '<div id="wm-auto-panel"></div>'
    case 'email-account':
      return card(
        infoRow('当前邮箱账号', '用于收发邮件与同步日历日程', account),
        infoRow('显示名称', '收件人看到的默认发件人名称', '赵博海'),
        infoRow('运行模式', '当前为离线原型演示环境', '本地离线数据')
      )
    case 'signature':
      return card(
        infoRow('默认签名档', '新建邮件时自动附加的签名内容', prefs.signature),
        toggleRow('新建邮件自动附加签名', '仅影响后续新建邮件草稿', 'autoSaveDraft')
      )
    case 'archive':
      return card(
        infoRow('本地归档目录', '已归档邮件默认存放位置', '本地邮箱 / 归档'),
        infoRow('保留策略', '超出保留期的邮件可手动归档', '永久保留')
      )
    case 'auto-archive':
      return card(
        toggleRow('启用自动归档', '每月自动将超过 90 天的已读邮件移入归档', 'autoArchive'),
        infoRow('归档触发频率', '离线演示环境仅保存开关状态', '每月初')
      )
    case 'notify':
      return card(toggleRow('新邮件到达桌面时通知', '', 'desktopNotify'))
    case 'rtf':
      return card(toggleRow('本地的RTF解析器', '', 'rtfCleanPaste'))
    case 'send-receive':
      return card(
        toggleRow('切换邮件自动标为已读', '在阅读窗格打开未读邮件后立即更新状态', 'autoMarkRead'),
        toggleRow('显示正文摘要预览', '在邮件列表中展示单行正文摘要', 'showPreview')
      )
    case 'rules':
      return card(
        infoRow('周报自动归类', '主题包含「周报」时标记为已整理', '已启用（演示）'),
        infoRow('客户回访高优先级', '来自重点客户域名的邮件自动星标', '已启用（演示）')
      )
    case 'font':
      return card(
        infoRow('默认字体', '新建邮件正文初始字体', prefs.defaultFont),
        infoRow('默认字号', '新建邮件正文初始字号', prefs.defaultSize)
      )
    case 'assistant-account': {
      const current = assistantAccounts[prefs.assistantAccountIndex] || assistantAccounts[0]
      return card(
        infoRow('账号', '', current.employeeId),
        infoRow('邮箱', '', current.email),
        infoRow('摘要模型', '', '盘古大模型'),
        infoRow('状态', '', '离线演示')
      )
    }
    case 'assistant-archive':
      return card(
        toggleRow('自动存档', '', 'assistantAutoArchive'),
        infoRow('存档保留', '', '1 年'),
        infoRow('存档位置', '', '本地邮箱 / 小助手存档')
      )
    case 'assistant-digest': {
      const current = assistantAccounts[prefs.assistantAccountIndex] || assistantAccounts[0]
      return (
        card(settingRow('电子邮件账号', '', accountSelector(current.email))) +
        card(
          toggleRow('每日邮件摘要推送', '', 'assistantDigestDaily'),
          toggleRow('仅摘要重要联系人邮件', '', 'assistantDigestImportantOnly')
        )
      )
    }
    case 'assistant-rules':
      return card(
        toggleRow('VIP 邮件即时提醒', '', 'assistantRuleVip'),
        toggleRow('会议邀请自动识别', '', 'assistantRuleMeeting')
      )
    case 'client-account':
      return card(
        infoRow('登录账号', '提交问题反馈时默认附带的联系人', account),
        infoRow('诊断日志', '默认仅保留本地控制台记录', '仅本地')
      )
    case 'release-notes':
      return card(
        infoRow('当前版本', 'HarmonyOS PC Coremail 离线原型', 'v0.1.1'),
        infoRow('最近更新', '支持三栏设置中心、日程卡片与收起侧栏防遮挡', '2026-12')
      )
    case 'privacy':
      return card(
        infoRow('数据存储', '所有邮件、草稿与日程仅在本地内存中演示', '不会上传'),
        infoRow('网络访问', '离线 HTML 原型不发起外部网络请求', '零外联')
      )
    case 'inventory':
      return card(
        infoRow('组件库', '@text-to-ui/components-html', '鸿蒙 PC 组件库'),
        infoRow('运行方式', '双击离线 HTML 直接运行', '无需服务器')
      )
    default:
      return ''
  }
}

export function openSettingsModal(doc, account = 'zhaobohai@huawei.com') {
  doc.getElementById('settings-layer')?.closest('[data-overlay-id]')?.remove()
  const template = doc.createElement('template')
  template.innerHTML = render('semi-modal', {
    id: 'settings-overlay',
    title: '设置中心',
    size: 'xl',
    mode: 'modal',
    open: true
  })
  const layer = template.content.querySelector('[data-overlay-id]')
  const dialog = layer.querySelector('[role=dialog]')
  dialog.id = 'settings-layer'
  dialog.removeAttribute('onkeydown')
  dialog.removeAttribute('aria-describedby')
  dialog.removeAttribute('aria-labelledby')
  dialog.setAttribute('aria-label', '设置中心')
  const t1 = render('titlebar', {
    layout: 'three-column',
    segmentRole: 'primary-navigation',
    size: 'medium',
    label: '设置中心',
    showLogo: true,
    showWindowControls: false
  })
  let replyAccount = account
  const draw = () => {
    dialog.dispatchEvent(new Event('close'))
    const group = tree.find((g) => g.id === prefs.primary) || tree[0]
    const activeItem = group.items.find((it) => it.id === prefs.secondary) || group.items[0]
    prefs.secondary = activeItem.id
    const t2 = render('titlebar', {
      layout: 'three-column',
      segmentRole: 'secondary-pane',
      size: 'medium',
      paneTitle: group.label,
      showLogo: false,
      showWindowControls: false
    })
    const t3Dynamic = render('titlebar', {
      layout: 'two-column',
      segmentRole: 'final-pane',
      size: 'medium',
      paneTitle: activeItem.label,
      showLogo: false,
      showWindowControls: true
    })
    const primaryNav = sidebarNavMarkup({
      ariaLabel: '设置主分类',
      items: tree.map((g) => ({ label: g.label, icon: g.icon, selected: g.id === group.id }))
    })
    const secondaryNav = sidebarNavMarkup({
      ariaLabel: '设置二级分类',
      showIcon: false,
      items: group.items.map((it) => ({ label: it.label, selected: it.id === activeItem.id }))
    })
    const assistantPicker =
      group.id === 'assistant'
        ? (() => {
            const cur = assistantAccounts[prefs.assistantAccountIndex] || assistantAccounts[0]
            return `<div class="settings-assistant-picker">
              <button type="button" class="settings-assistant-trigger" data-assistant-toggle aria-haspopup="listbox" aria-expanded="false">
                <span class="settings-assistant-meta">
                  <strong data-typography-role="subtitle-m">${esc(cur.employeeId)}</strong>
                  <span data-typography-role="body-m">${esc(cur.email)}</span>
                </span>
                <svg class="settings-assistant-chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </button>
              <div class="settings-assistant-menu" role="listbox" hidden>
                ${assistantAccounts
                  .map(
                    (a, i) => `<button type="button" role="option" aria-selected="${i === prefs.assistantAccountIndex ? 'true' : 'false'}" class="settings-assistant-option${i === prefs.assistantAccountIndex ? ' is-selected' : ''}" data-assistant-index="${i}">
                      <strong data-typography-role="subtitle-m">${esc(a.employeeId)}</strong>
                      <span data-typography-role="body-m">${esc(a.email)}</span>
                    </button>`
                  )
                  .join('')}
              </div>
            </div>`
          })()
        : ''
    dialog.innerHTML = `<div class="settings-window">
   <header class="settings-window__titlebar">
    <div class="settings-tb-col settings-tb-col--1">${t1}</div>
    <div class="settings-tb-col settings-tb-col--2">${t2}</div>
    <div class="settings-tb-col settings-tb-col--3">${t3Dynamic}</div>
   </header>
   <div class="settings-window__body">
    <aside class="settings-col settings-col--primary" data-settings-primary>${primaryNav}</aside>
    <aside class="settings-col settings-col--secondary" data-settings-secondary>${assistantPicker}${secondaryNav}</aside>
    <section class="settings-col settings-col--detail">
     ${detailMarkup(activeItem.id, account, replyAccount)}
    </section>
   </div>
  </div>`
    if (activeItem.id === 'auto-reply') {
      mountAutoReply(dialog.querySelector('#wm-auto-panel'), dialog, replyAccount)
    }
    dialog.querySelectorAll('.settings-tb-col--1 [data-slot="logo"]').forEach((el) => {
      el.remove()
    })
  }
  const close = () => {
    doc.removeEventListener('keydown', onKey)
    dialog.dispatchEvent(new Event('close'))
    layer.remove()
  }
  const onKey = (e) => {
    if (e.key === 'Escape') close()
  }
  layer.addEventListener('click', (e) => {
    if (
      e.target === layer ||
      e.target.closest('[data-settings-close]') ||
      e.target.closest('[data-action="close"]') ||
      e.target.closest('button[aria-label="关闭"]')
    ) {
      close()
      return
    }
    const picker = dialog.querySelector('.settings-card .tui-select')
    if (picker) {
      const trigger = picker.querySelector('.tui-select__trigger')
      const menu = picker.querySelector('.tui-select__menu')
      const toggle = trigger.contains(e.target)
      menu.hidden = !(toggle && menu.hidden)
      trigger.setAttribute('aria-expanded', String(!menu.hidden))
      if (toggle) {
        e.stopPropagation()
        return
      }
    }
    const assistantToggle = e.target.closest('[data-assistant-toggle]')
    if (assistantToggle) {
      const menu = dialog.querySelector('.settings-assistant-menu')
      if (menu) {
        const nextHidden = !menu.hidden
        menu.hidden = nextHidden
        assistantToggle.setAttribute('aria-expanded', String(!nextHidden))
      }
      return
    }
    const assistantOption = e.target.closest('[data-assistant-index]')
    if (assistantOption) {
      prefs.assistantAccountIndex = Number(assistantOption.dataset.assistantIndex) || 0
      draw()
      return
    }
    const openMenu = dialog.querySelector('.settings-assistant-menu:not([hidden])')
    if (openMenu && !e.target.closest('.settings-assistant-picker')) {
      openMenu.hidden = true
      dialog.querySelector('[data-assistant-toggle]')?.setAttribute('aria-expanded', 'false')
    }
    const digestOption = e.target.closest('.settings-card [data-component="select"] [role="option"]')
    if (digestOption) {
      const val = digestOption.textContent.trim()
      const idx = assistantAccounts.findIndex((a) => a.email === val)
      if (idx >= 0) {
        if (prefs.secondary === 'auto-reply') replyAccount = val
        else prefs.assistantAccountIndex = idx
        setTimeout(draw, 0)
      }
      return
    }
    const pItem = e.target.closest('[data-settings-primary] .tui-sidebar-item')
    if (pItem) {
      const idx = [...dialog.querySelectorAll('[data-settings-primary] .tui-sidebar-item')].indexOf(
        pItem
      )
      if (tree[idx]) {
        prefs.primary = tree[idx].id
        prefs.secondary = prefs.primary === 'mail' ? 'conversation' : tree[idx].items[0].id
        draw()
      }
      return
    }
    const sItem = e.target.closest('[data-settings-secondary] .tui-sidebar-item')
    if (sItem) {
      const group = tree.find((g) => g.id === prefs.primary) || tree[0]
      const idx = [...dialog.querySelectorAll('[data-settings-secondary] .tui-sidebar-item')].indexOf(
        sItem
      )
      if (group.items[idx]) {
        prefs.secondary = group.items[idx].id
        draw()
      }
    }
  })
  layer.addEventListener('change', (e) => {
    const digestSel = e.target.closest('[data-digest-account]')
    if (digestSel) {
      prefs.assistantAccountIndex = Number(digestSel.value) || 0
      draw()
      return
    }
    const input = e.target.closest('input[data-setting]')
    if (input) prefs[input.dataset.setting] = Boolean(input.checked)
    if (input?.dataset.setting === 'threaded') toggleConversations(input.checked)
  })
  doc.addEventListener('keydown', onKey)
  draw()
  doc.body.append(layer)
}
