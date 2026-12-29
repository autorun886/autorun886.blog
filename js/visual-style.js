(() => {
  const apply = () => {
    document.documentElement.dataset.visualStyle = 'paper'
    document.getElementById('visual-style-toggle')?.remove()
  }
  document.addEventListener('pjax:complete', apply)
  apply()
})()