// 全站深浅模式：默认跟随系统，localStorage 记忆（auto/light/dark 三态循环）
// 切换按钮为右上角单独小图标按钮（导航栏外固定），图标随状态变化：半圆=跟随系统，太阳=浅色，月亮=深色
// 全站风格切换：苹果/Linear/Stripe/二次元 四风格循环（data-style，与 data-theme 深浅共存）
// 依据 design-md library 对应 DESIGN.md（apple / linear.app / stripe），二次元为粉紫圆角星星主题
// 风格按钮在深浅按钮左侧，右上角小胶囊显示当前风格名，localStorage 记忆（earn-style）
(function(){
  var KEY="earn-theme";
  var STYLE_KEY="earn-style";
  var STYLES=["apple","linear","stripe","anime"];
  var STYLE_LABELS={apple:"苹果",linear:"Linear",stripe:"Stripe",anime:"二次元"};
  function stylePref(){
    try{var s=localStorage.getItem(STYLE_KEY);return STYLES.indexOf(s)>=0?s:"apple"}catch(e){return "apple"}
  }
  function applyStyle(){
    var s=stylePref();
    document.documentElement.setAttribute("data-style",s);
    var btn=document.getElementById("styleBtn");
    if(btn){
      btn.textContent=STYLE_LABELS[s];
      btn.setAttribute("aria-label","风格："+STYLE_LABELS[s]+"，点击切换");
      btn.title="风格："+STYLE_LABELS[s];
    }
  }
  window.__applyStyle=applyStyle;
  var mq=window.matchMedia("(prefers-color-scheme: dark)");
  var ICONS={
    auto:'<svg width="19" height="19" style="width:19px;height:19px;display:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none"/></svg>',
    light:'<svg width="19" height="19" style="width:19px;height:19px;display:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4L19 19M19 5l-1.6 1.6M6.6 17.4L5 19"/></svg>',
    dark:'<svg width="19" height="19" style="width:19px;height:19px;display:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>'
  };
  var LABELS={auto:"跟随系统",light:"浅色",dark:"深色"};
  function pref(){try{return localStorage.getItem(KEY)||"auto"}catch(e){return "auto"}}
  function apply(){
    var p=pref();
    var dark=p==="dark"||(p==="auto"&&mq.matches);
    document.documentElement.setAttribute("data-theme",dark?"dark":"light");
    var btn=document.getElementById("themeBtn");
    if(btn){
      btn.innerHTML=ICONS[p]||ICONS.auto;
      btn.setAttribute("aria-label","外观："+LABELS[p]+"，点击切换");
      btn.title="外观："+LABELS[p];
    }
  }
  window.__applyTheme=apply;
  document.addEventListener("DOMContentLoaded",function(){
    apply();
    applyStyle();
    var btn=document.getElementById("themeBtn");
    if(btn)btn.addEventListener("click",function(){
      var next={auto:"light",light:"dark",dark:"auto"}[pref()];
      try{localStorage.setItem(KEY,next)}catch(e){}
      apply();
    });
    var sbtn=document.getElementById("styleBtn");
    if(sbtn)sbtn.addEventListener("click",function(){
      var next=STYLES[(STYLES.indexOf(stylePref())+1)%STYLES.length];
      try{localStorage.setItem(STYLE_KEY,next)}catch(e){}
      applyStyle();
    });
  });
  if(mq.addEventListener)mq.addEventListener("change",apply);
  apply();
  applyStyle();
  // 页脚滚动动效可重复触发：滚入错落淡入上浮，滚出重置，再滚入重播
  // （reduced-motion 或无 IO 时直接显示）
  document.addEventListener("DOMContentLoaded",function(){
    var foot=document.querySelector("footer");
    if(!foot)return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window)){
      foot.classList.add("inview");return;
    }
    foot.classList.add("reveal");
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        foot.classList.toggle("inview",e.isIntersecting);
      });
    },{threshold:.18,rootMargin:"0px 0px -6% 0px"});
    io.observe(foot);
  });
})();
