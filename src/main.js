import './style.css'

document.querySelector('#app').innerHTML = `
  <main>
    <h1>CSS Transition Modal</h1>
    <p><code>@starting-style</code> と <code>transition-behavior: allow-discrete</code> のデモ</p>
    <button id="open" type="button" class="trigger">モーダルを開く</button>
  </main>

  <dialog id="modal">
    <h2>こんにちは</h2>
    <p>ネイティブ <code>&lt;dialog&gt;</code> 要素と新しい CSS トランジション機能で開閉アニメーションを付けています。</p>
    <button id="close" type="button" class="trigger">閉じる</button>
  </dialog>
`

const modal = document.querySelector('#modal')
const openBtn = document.querySelector('#open')
const closeBtn = document.querySelector('#close')

openBtn.addEventListener('click', () => modal.showModal())
closeBtn.addEventListener('click', () => modal.close())

// backdrop クリックで閉じる
modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close()
})
