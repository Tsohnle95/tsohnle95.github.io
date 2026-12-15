const screenshotDialog = document.querySelector('dialog')
if (screenshotDialog?.showModal) {
  for (const link of document.querySelectorAll('figure > a')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const source = link.querySelector('img')
      const image = screenshotDialog.querySelector('img')
      image.src = source.src
      image.alt = source.alt
      screenshotDialog.showModal()
    })
  }
  screenshotDialog.addEventListener('click', () => screenshotDialog.close())
}
