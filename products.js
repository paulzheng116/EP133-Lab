// Product switcher shared by both pages. build.mjs embeds this file in PO.html.
const productList=[
  ['EP-133','K.O. II',location.protocol==='file:'?'EP133.html':'index.html'],
  ['PO-33','K.O!','PO.html#33'],['PO-12','rhythm','PO.html#12'],['PO-32','tonic','PO.html#32']
]
const productMenu=document.getElementById('products')
function showProduct(current,label){
  const text=([code,name])=>code+' <span>'+name+'</span>'
  const [toggle,list]=productMenu.children
  toggle.title=label
  toggle.innerHTML=text(productList.find(p=>p[0]===current))+'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
  list.innerHTML=productList.map(p=>'<a href="'+p[2]+'"'+(p[0]===current?' aria-current="page"':'')+'>'+text(p)+'</a>').join('')
}
// Let Space and Enter reach the menu instead of the instrument.
const usingProducts=e=>productMenu.contains(e.target)&&(productMenu.open||e.target.matches(':focus-visible'))
productMenu.addEventListener('click',e=>{
  const link=e.target.closest('a')
  if(!link)return
  if(link.matches('[aria-current]'))e.preventDefault()
  link.blur()
  productMenu.open=false
})
document.addEventListener('pointerdown',e=>{if(!productMenu.contains(e.target))productMenu.open=false})
productMenu.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||!productMenu.open)return
  e.stopPropagation()
  productMenu.open=false
  productMenu.firstElementChild.focus()
})
