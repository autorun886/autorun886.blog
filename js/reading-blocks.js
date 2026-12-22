(() => {
  const updateViewport = () => {
    document.documentElement.style.setProperty('--reading-viewport', `${document.documentElement.clientWidth}px`)
  }

  const initialize = () => {
    updateViewport()
    document.querySelectorAll('#article-container figure.highlight, #article-container .table-wrap').forEach(block => {
      if (block.parentElement.classList.contains('reading-block')) return
      const wrapper = document.createElement('div')
      const isCode = block.matches('figure.highlight')
      wrapper.className = `reading-block reading-block--${isCode ? 'code' : 'table'}`
      block.before(wrapper)
      wrapper.append(block)

      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'reading-block-toggle'
      button.textContent = '展开'
      button.setAttribute('aria-expanded', 'false')
      button.setAttribute('aria-label', `展开${isCode ? '代码块' : '表格'}`)
      const collapse = () => {
        wrapper.classList.remove('is-expanded')
        button.textContent = '展开'
        button.setAttribute('aria-expanded', 'false')
        button.setAttribute('aria-label', `展开${isCode ? '代码块' : '表格'}`)
      }
      button.addEventListener('click', () => {
        if (wrapper.classList.contains('is-expanded')) return collapse()
        updateViewport()
        wrapper.classList.add('is-expanded')
        button.textContent = '收起'
        button.setAttribute('aria-expanded', 'true')
        button.setAttribute('aria-label', `收起${isCode ? '代码块' : '表格'}`)
      })
      wrapper.addEventListener('keydown', event => {
        if (event.key === 'Escape' && wrapper.classList.contains('is-expanded')) {
          collapse()
          button.focus({ preventScroll: true })
        }
      })
      wrapper.prepend(button)
    })
  }

  window.addEventListener('resize', updateViewport, { passive: true })
  document.addEventListener('pjax:complete', initialize)
  if (document.readyState === 'complete') initialize()
  else window.addEventListener('load', initialize, { once: true })
})()
