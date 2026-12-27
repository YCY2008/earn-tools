// 全站深浅模式：默认跟随系统，localStorage 记忆（auto/light/dark 三态循环）
(function(){
  var KEY="earn-theme";
  var mq=window.matchMedia("(prefers-color-scheme: dark)");
  function pref(){try{return localStorage.getItem(KEY)||"auto"}catch(e){return "auto"}}
  function apply(){
    var p=pref();
    var dark=p==="dark"||(p==="auto"&&mq.matches);
    document.documentElement.setAttribute("data-theme",dark?"dark":"light");
    var btn=document.getElementById("themeBtn");
    if(btn){
      btn.textContent=p==="auto"?"跟随系统":p==="light"?"浅色":"深色";
      btn.setAttribute("aria-label","外观："+btn.textContent+"，点击切换");
      btn.title="外观："+btn.textContent;
    }
  }
  window.__applyTheme=apply;
  document.addEventListener("DOMContentLoaded",function(){
    apply();
    var btn=document.getElementById("themeBtn");
    if(btn)btn.addEventListener("click",function(){
      var next={auto:"light",light:"dark",dark:"auto"}[pref()];
      try{localStorage.setItem(KEY,next)}catch(e){}
      apply();
    });
  });
  if(mq.addEventListener)mq.addEventListener("change",apply);
  apply();
})();
