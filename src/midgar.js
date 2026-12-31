  const scriptFonts=/* MIDGAR FONTS */;
  const scripts={
    'en-x-midgar':'现文字 · Midgar Modern',
    'en-x-ancient1':'古文字Ⅰ · Midgar Ancient I',
    'en-x-ancient2':'古文字Ⅱ · Midgar Ancient II'
  };
  let activeScript='',selectScript;
  const scriptWindows=new Map();
  function attachScriptWindow(win){
    const doc=win.document;
    let style,button,observer;
    function clear(){
      observer?.disconnect();
      button?.remove();
      style?.remove();
    }
    function render(){
      clear();
      if(!activeScript)return;
      style=doc.createElement('style');
      style.textContent=`
        @font-face{font-family:ShadowRoomScript;src:url(data:font/woff2;base64,${scriptFonts[activeScript]}) format("woff2");
          unicode-range:U+0030-0039,U+0041-005A,U+0061-007A,U+2469-246B}
        html:root body,html:root body *:not(#sr-english):not([data-sr-language]):not(option){
          font-family:ShadowRoomScript,system-ui,sans-serif!important;
          font-feature-settings:"calt" 1!important;letter-spacing:normal!important}
        html:root body [data-sr-language],html:root body option{font-family:system-ui,sans-serif!important}
        #sr-english{all:initial!important;position:fixed!important;inset:max(5px,env(safe-area-inset-top)) auto auto 50%!important;
          transform:translateX(-50%)!important;z-index:2147483647!important;cursor:pointer!important;
          font:600 14px/1.4 system-ui,sans-serif!important;color:#171327!important;background:#ffe6a8!important;
          border:1px solid #976421!important;border-radius:24px!important;padding:6px 16px!important;
          box-shadow:0 2px 10px #0005!important;white-space:nowrap!important;-webkit-app-region:no-drag!important}
        #sr-english:focus-visible{outline:3px solid #65abff!important}`;
      button=doc.createElement('button');
      button.type='button';
      button.id='sr-english';
      button.textContent='↩ English · 切回英语';
      button.onclick=e=>{e.stopPropagation();selectScript('auto');};
      // A modal makes the rest of the document inert. Keep the exit inside it.
      function place(){
        const parent=doc.querySelectorAll('dialog:modal');
        const mount=parent[parent.length-1]||doc.body;
        if(button.parentNode!==mount){
          if(button.matches(':popover-open'))button.hidePopover();
          mount.append(button);
          button.showPopover?.();
        }
      }
      button.setAttribute('popover','manual');
      place();
      observer=new win.MutationObserver(place);
      observer.observe(doc.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
      doc.head.append(style);
    }
    scriptWindows.set(win,render);
    render();
    function detach(){
      scriptWindows.delete(win);
      win.removeEventListener('pagehide',detach);
      clear();
    }
    win.addEventListener('pagehide',detach);
    return detach;
  }
  function setScript(id){
    if(activeScript===id)return;
    activeScript=id;
    for(const render of scriptWindows.values())render();
  }
  function confirmScript(id){
    const warning=lang==='ja'?'英語表示に切り替え、入力欄を含む英字と数字を置き換えます。画面が全く読めなくなる可能性があります。上部の English で戻せます。続けますか？':
      lang==='en'?'This switches DSH to English and changes letters and digits everywhere, including input fields. The screen may become completely unreadable. Use English at the top to switch back. Continue?':
      '将以英语显示 DSH，并替换整个界面及输入框中的英文字母和数字。你可能完全看不懂界面，请谨慎选择。输入和发送的原文不变。可随时点击顶部中央的 English 切回英语。继续吗？';
    return window.confirm(scripts[id]+'\n\n'+warning);
  }
