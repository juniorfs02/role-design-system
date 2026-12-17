import '@testing-library/jest-dom/vitest'

// O jsdom ainda não implementa showModal() e close() do <dialog>
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
  this.dispatchEvent(new Event('close'))
}
