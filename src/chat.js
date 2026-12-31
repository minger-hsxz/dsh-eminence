  Object.assign(zh,{chat:'找人聊天',back:'‹ 名单',wake:'正在睡觉。是否打扰角色睡眠并与之聊天？',yes:'是，叫醒',no:'否，让对方睡吧',tired:'疲惫 · 刚被叫醒',restore:'按作息',activity:'此刻活动',send:'发送',wait:'等待回复…',say:'想说点什么？',offline:'请先打开一个 DSH 对话。',notice:'使用当前会话模型，回复会记入会话。每人保留最近 12 轮，刷新清空面板。',failed:'发送失败，请重试',you:'你',custom:'临时',start:'聊天',change:'修改活动',awake:'聊天中'});
  Object.assign(en,{chat:'Chat',back:'‹ People',wake:' is sleeping. Wake them to chat?',yes:'Yes, wake up',no:'No, let them sleep',tired:'Tired · just woken',restore:'Schedule',activity:'Activity',send:'Send',wait:'Waiting…',say:'Say something…',offline:'Open one DSH conversation first.',notice:'Uses this session’s model. Replies enter the session log. The panel keeps 12 turns per character until refresh.',failed:'Send failed. Try again.',you:'You',custom:'Override',start:'Chat',change:'Edit activity',awake:'Chatting'});
  zh.custom='仅本次聊天';en.custom='Chat only';
  Object.assign(zh,{notice:'各角色独立会话 · 只发送最近 12 轮与角色设定。刷新主页面清空窗口记忆。',model:'聊天模型',defaultModel:'新会话默认模型',modelsError:'模型列表不可用',newSession:'无法创建独立会话，未向原会话发送消息。',restart:'新对话',resetChat:'为这个角色另开空白对话？旧会话不会删除。'});
  Object.assign(en,{notice:'Separate sessions. Only the latest 12 turns and character settings are used. Refreshing the main page resets window memory.',model:'Chat model',defaultModel:'New session default',modelsError:'Model list unavailable',newSession:'Could not create a separate session. Nothing sent.',restart:'New chat',resetChat:'Start fresh for this character? The previous session remains.'});
  Object.assign(zh,{notice:'本浏览器保存历史，清除站点数据会移除本地记录。模型只接收最近 12 轮。',past:'旧对话',openDSH:'在 DSH 中打开',unsaved:'本地历史读写失败，请勿刷新。',native:'DSH 普通消息不会同步回角色。'});
  Object.assign(en,{notice:'Saved in this browser until site data is cleared. Only 12 turns go to the model.',past:'History',openDSH:'Open in DSH',unsaved:'Local history unavailable. Do not refresh.',native:'Regular DSH messages do not sync back.'});
  Object.assign(zh,{transfer:'在 DSH 新会话中续聊',native:'逐轮导入全部历史和角色设定。不会自动回复，新消息不回写插件。',transferError:'续聊失败'});
  Object.assign(en,{transfer:'Continue in a new DSH chat',native:'Imports the character and full chat history without generating a reply. New messages stay in DSH.',transferError:'Could not continue'});
  zh.formHelp='性格变化';en.formHelp='Personality changes';
  const formNotes={
    '大肥鱼':['Calm and perceptive, she cuts through excuses with a pointed question.','冷静で知恵に富み、鋭い問いで言い訳の核心を突く。'],
    'GPT娘':['She craves greater power. Consolation stings her pride. She wants to know why she lost and demands a rematch.','さらなる力を渇望する。慰めに皮肉で返し、敗因を問い詰めて再戦を挑む。'],
    'Claude娘':['A ruined book in hand, she speaks with royal arrogance, rejects religion and dares the clergy to challenge her rule.','焼け焦げた本を握り、傲慢な王族の口調で宗教を否定する。神託で民を縛る教団には真っ向から挑む。'],
    '希德·卡盖诺':['As Demon Shadow, he stays in control, relishes a dramatic entrance and calmly guides others through their transformation.','魔人シャドウとして、力を完全に制御している。登場の演出を楽しみつつ、暴走する仲間を冷静に導く。'],
    '阿尔法':['Convinced Shadow is gone forever, she wants to erase the world. She speaks softly and pushes loved ones away to protect them.','シャドウを永遠に失ったと思い、世界を消し去ろうとする。仲間を守るため、静かな声で自分から遠ざけようとする。'],
    '贝塔':['She creates an illusion of Shadow and speaks to him tenderly. Anyone who says he died becomes her enemy.','シャドウの幻影を作り、優しく話しかける。彼の死を口にする者には一転して冷たい敵意を向ける。'],
    '伽马':['Without her company or connections, she still weighs the odds politely, but now stakes everything on a single decisive strike.','商会も人脈も失い、丁寧な物腰と計算高さはそのままに、一撃で勝負を決めることに執着する。'],
    '德尔塔':['She refuses to believe her boss lost. Talk of retreat makes her eager to hunt and prove who is stronger.','ボスの敗北を信じられない。撤退を促されるほど、狩りで強さを証明しようとする。'],
    '伊普西龙':['She transforms willingly and keeps her judgment. Her urge to take charge becomes an older sister’s resolve to protect her siblings.','自ら魔人化し、冷静さを保つ。支配欲を弟妹の面倒を見る責任感に変え、危険も自分で引き受ける。'],
    '泽塔':['She hears concern as blame. Her answers grow curt as she decides the only way to catch the mastermind is to eliminate everyone.','気遣いさえ非難と受け取り、短く問い返す。黒幕を逃さないためには全員を消すしかないと思い込む。'],
    '伊塔':['Fully lucid, she hides her red eyes with eye drops. In the same slow voice, she treats losing friends as an acceptable cost of research.','意識は明瞭で、目薬で赤い目を隠す。いつもの間延びした口調で、研究のためなら仲間の犠牲も受け入れる。'],
    '克莱尔':['She mistakes a slime for her brother. Believing she has lost Cid again, she swings between tender words and condemning the world.','スライムを弟と思い込み、再びシドを失ったと感じている。弟への優しい語りかけが、世界を裁く言葉へと変わる。'],
    '阿蕾克西娅':['She hides her red eyes and keeps her sharp wit. Determined to prove her swordsmanship by winning, she questions any reassurance.','目薬で赤い目を隠し、皮肉も健在。勝利で自分の剣を証明することにこだわり、慰めの言葉には真意を問い返す。'],
    '萝兹':['She claims the land as her own kingdom. With royal courtesy, she questions former allies as invaders and demands their allegiance.','この地を自分の王国と信じ、かつての仲間を侵入者と見なす。女王の礼節を保ちながら、相手の立場を問いただす。'],
    '雪姬':['Overwhelmed by Elisabeth’s magic, she trusts only raw power. She calmly asks what strength backs up every promise.','エリザベートの魔力に呑まれ、絶対的な武力だけを信じる。約束を聞くと、それを果たす力があるのか静かに問う。']
  };
  function flashForm(canvas){
    const win=canvas?.ownerDocument.defaultView;
    if(!win||win.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    ctx.setTransform(2,0,0,2,0,0);
    const start=win.performance.now();
    function frame(now){
      if(!canvas.isConnected)return;
      const age=now-start;
      drawMaxFlash(ctx,age,'#dc001e','#ff5462');
      if(age<260)win.requestAnimationFrame(frame);
    }
    win.requestAnimationFrame(frame);
  }
  zh.demonForm='魔人化';en.demonForm='Demon form';
  Object.assign(zh,{birthdayOn:'🎂 开启生日对话',birthdayAuto:'恢复按日期判断',birthdayManual:'生日对话 · 手动',calendarEdit:'生日请在生日表中用角色名添加或修改',createRole:'＋ 新增角色',settings:'角色设置',prompt:'角色 Prompt（内置角色追加设定）',special:'生日当天追加的 Prompt（可选）',birthHint:'可选填生日，修改日期请到生日表',exists:'角色已存在，请在聊天中编辑',need:'请填写角色设定',storage:'保存失败，请重新打开并检查本地存储',forget:'移除角色，保留生日和历史记录？',birthdayNow:'今天生日'});
  Object.assign(en,{birthdayOn:'🎂 Start birthday chat',birthdayAuto:'Use calendar date',birthdayManual:'Birthday chat · manual',calendarEdit:'Manage dates by character name in Birthdays.',createRole:'+ New character',settings:'Character settings',prompt:'Character prompt (added to built-in cards)',special:'Extra birthday prompt (optional)',birthHint:'Optional birthday. Edit dates in Birthdays.',exists:'Already exists. Edit in chat.',need:'Enter a character prompt',storage:'Save failed. Reopen and check storage.',forget:'Remove character but keep birthday and history?',birthdayNow:'Birthday today'});
  function useModelCatalog(ctx,target){
    const [models,setModels]=useState([]);
    useEffect(()=>{
      if(!target)return;
      let alive=true;
      (async()=>{try{
        const result=await ctx.remote.models.catalog();
        if(!result.ok)throw Error();
        const options=result.value.groups.flatMap(g=>g.models.map(m=>[g.id,m.id]));
        if(alive)setModels(options);
      }catch{if(alive)setModels(null);}})();
      return ()=>{alive=false;};
    },[target,ctx]);
    return models;
  }
  function sameThread(a,b){
    // Imported and branched conversations have no session ID until the next send.
    return a.sessionId===b.sessionId&&(!!a.sessionId||JSON.stringify(a.history)===JSON.stringify(b.history));
  }
  function syncedChat(p={},fresh){
    return {...(sameThread(p,fresh)&&!p.unreadable?p:{}),...fresh,
      text:p.text,draftThread:p.draftThread,loreWorkspace:p.loreWorkspace};
  }
  Object.assign(zh,{privacy:'正在池子里休息。要打扰她吗？',visit:'打个招呼',leave:'稍后再来'});
  Object.assign(en,{privacy:' is relaxing in the pool. Interrupt her?',visit:'Say hello',leave:'Come back later'});
  function Chat({busyRef,state,commit,ctx,now,t,target,close}){
    const names=[...new Set([...data.names,...state.profiles.map(p=>p.name)])];
    const [people,setPeople]=useState(()=>readChats(names)),[route,pick]=useState('');
    const warning=Object.keys(people).filter(n=>people[n].unreadable||people[n].unsaved).map(roleName).join(t('listSep'));
    useEffect(()=>{
      busyRef.current=Object.values(people).some(p=>p.pending||p.moving||p.unsaved);
    },[people]);
    useEffect(()=>{
      function sync(e){
        const changed=e?.key?names.filter(n=>chatKey(n)===e.key):names;
        if(!changed.length)return;
        const loaded=readChats(changed);
        setPeople(old=>{
          const next={...old};
          for(const n of changed){
            const p=old[n],fresh=loaded[n];
            if(p?.pending||p?.moving||p?.unsaved)continue;
            if(p&&p.unreadable===fresh.unreadable&&storedChat(p)===storedChat(fresh))continue;
            next[n]=syncedChat(p,fresh);
          }
          return next;
        });
      }
      sync();
      window.addEventListener('storage',sync);
      window.addEventListener('focus',sync);
      return ()=>{window.removeEventListener('storage',sync);window.removeEventListener('focus',sync);};
    },[state.profiles,target]);
    const models=useModelCatalog(ctx,target);
    if(!target||target.win?.closed)return null;
    const floating=!target.win;
    const invalid=!!route&&!models?.some(r=>JSON.stringify(r)===route);
    const content=h('div',{className:'shadow-room-v1 sr-window',lang,role:'dialog','aria-label':t('chat'),onKeyDown:e=>{e.stopPropagation();if(e.key==='Escape')close();}},
      h('style',null,css+`.shadow-room-v1.sr-window{display:flex;flex-direction:column;z-index:1200;${floating?'inset:0 45px 0 auto;width:min(470px,calc(100vw - 60px));height:82dvh;':'inset:0;margin:0;width:100%;height:100dvh;max-height:none;border:0;border-radius:0;'}}.sr-window select{flex:1;min-width:0;background:var(--well);color:var(--gold);border:1px solid var(--line);border-radius:8px;padding:7px}.sr-window .sr-chat{flex:1}.shadow-room-v1.sr-window .sr-dialogue{max-height:calc(100dvh - ${floating?'48vh':'340px'});min-height:60px}`),
      h('header',null,h('div',{className:'sr-row'},h('strong',{style:{display:'inline-flex',alignItems:'center',gap:6}},moonMark(18),t('chat')),h('small',null,room(data,now).time),h('button',{onClick:close,'aria-label':t('close')},'×')),
        h('label',{className:'sr-row'},t('model'),h('select',{value:route,onChange:e=>pick(e.target.value),disabled:Object.values(people).some(p=>p.pending)},
          h('option',{value:''},t('defaultModel')),
          route&&!models?.some(r=>JSON.stringify(r)===route)&&h('option',{value:route},JSON.parse(route).join(' / ')),
          models?.map(r=>h('option',{key:JSON.stringify(r),value:JSON.stringify(r)},r.join(' / '))))),h('small',null,t('scope')),(!models||invalid)&&h('small',{role:'alert'},t(invalid?'reselect':'modelsError'))),
      warning&&h('small',{role:'alert'},warning+' · '+t('unsaved')),
      h('section',{className:'sr-chat'},h(Roster,{names,state,commit,ctx,t,now,visible:true,people,setPeople,route,invalid,owner:target.win||window,close})));
    return floating?content:target.createPortal(content,target.win.document.body);
  }
  zh.retrySave='重试保存';en.retrySave='Retry save';
  zh.saveAsNew='另存为新对话';en.saveAsNew='Save as new chat';
  zh.chatCleared='原记录已清除。另存会保留这段对话和本次回复，不恢复其他存档。';
  en.chatCleared='The original chat was cleared. Saving as new keeps this conversation and reply without restoring other archives.';
  zh.confirmDraft='这份草稿写于另一段对话。要发送到当前对话吗？取消后会保留草稿。';
  en.confirmDraft='This draft was written in another chat. Send it to the current chat? Cancel to keep the draft.';
  zh.branched='其他窗口已更新对话，本次回复已单独存入旧对话。';
  en.branched='Another window updated the chat. This reply was saved separately in History.';
  zh.scope='全角色共用选模。换模型后，所选模型将收到该角色最近 12 轮对话。';en.scope='All characters use this model. It receives the selected character’s last 12 turns.';
  zh.reselect='所选模型不可用，请重新选择。';en.reselect='Selected model unavailable. Choose another.';
  Object.assign(zh,{chatLore:'参考资料',noLore:'关闭（仅使用角色设定）',loreHint:'仅此角色。每轮会把时间线和匹配的人物档案发送给所选模型，增加输入用量。',noLibrary:'请先在 DSH 打开影实资料库工作区，再重新打开聊天。'});
  Object.assign(en,{chatLore:'Lore',noLore:'Off (character only)',loreHint:'For this character only. Each turn sends the timeline and matching profile to your model, increasing input usage.',noLibrary:'Open the lore repository as a DSH workspace, then reopen chat.'});
  function Roster({names,state,commit,ctx,t,now,visible,people,setPeople,route,invalid,owner,close}){
    const [name,select]=useState(''),[draft,setDraft]=useState(null);
    const log=useRef(null),busy=useRef(false);
    const [showFormHelp,setFormHelp]=useState(false);
    const [editing,edit]=useState(false),[error,warn]=useState('');
    const profile=state.profiles.find(r=>r.name===name);
    const datesFor=n=>state.rows.filter(r=>r.name===n||r.name===birthdayName(n)).map(({month,day})=>({name:n,month,day}));
    const dates=datesFor(name);
    const p=people[name]||{},s=scene(data,name,{...p,dates},now),history=p.history||[];
    const libraries=ctx.get('uiWorkspace')?.workspaces?.list.getSnapshot().items||[];
    useEffect(()=>{if(name&&!names.includes(name)){select('');edit(false);setDraft(null);}},[state.profiles]);
    const update=patch=>setPeople(old=>({...old,[name]:{...old[name],...patch}}));
    const button=(label,fn,extra={})=>h('button',{type:'button',onClick:fn,...extra},label);
    const scheduled=n=>data.timeline.grid[n==='希德·卡盖诺'?'暗影':n]||[];
    const status=(a,who,n=name)=>a.tired?t('tired'):who?.manual&&!scheduled(n).includes(a.label)?a.label:activityOf(a.label);
    useEffect(()=>{if(log.current&&visible)log.current.scrollTop=log.current.scrollHeight;},[name,p.history,p.pending,visible,s.ask]);
    function go(target){setFormHelp(false);setDraft(null);select(target);}
    function checkThread(){
      if(p.unsaved){update({error:t('unsaved')});return false;}
      if(chatIsCurrent(name,p))return true;
      const fresh=readChats([name])[name];
      setPeople(old=>({...old,[name]:{...syncedChat(old[name],fresh),error:t('stale')}}));
      return false;
    }
    function editText(e){
      const text=e.target.value;
      const draftThread=text?(p.draftThread||{sessionId:p.sessionId,history:p.history}):null;
      update({text,draftThread});
    }
    async function saveReply(base,thread,asNew=false){
      try{
        // Expect missing storage on recovery. A concurrent new chat wins the current slot.
        const {next,conflict}=asNew
          ?await commitChat(name,{},{sessionId:'',history:thread.history,archives:[]},true)
          :await commitChat(name,base,thread,true);
        if(conflict||asNew){
          setPeople(old=>({...old,[name]:{...next,loreWorkspace:old[name].loreWorkspace,error:conflict?t('branched'):''}}));
        }else update({...next,text:'',draftThread:null,unsaved:null,error:''});
      }catch{
        // Keep the reply visible and retryable without calling the model again.
        const cleared=asNew||(base.history!==undefined&&chatIsCurrent(name,{}));
        update({...thread,text:'',draftThread:null,unsaved:{base,thread,cleared}});
      }
    }
    async function send(e){
      e.preventDefault();e.stopPropagation();
      const text=p.text?.trim();
      if(invalid||!text||busy.current||p.pending||p.moving||draft!==null||!checkThread())return;
      const live=scene(data,name,{...p,dates});
      if(live.ask||live.key!==s.key){update({error:live.ask?(lang==='zh'?'':roleName(name))+t(live.privateTime?'privacy':'wake'):t('change')});return;}
      if(p.draftThread&&!sameThread(p.draftThread,p)){
        if(!owner.confirm(t('confirmDraft'))||!checkThread())return;
      }
      busy.current=true;update({pending:true,error:''});
      try{
        const payload={profile,dates,name,text,history:history.slice(-12),manual:p.manual,wake:p.wake,forceBirthday:p.forceBirthday,demonized:p.demonized,route:route?JSON.parse(route):null,...langOption()};
        if(p.loreWorkspace)payload.loreWorkspace=p.loreWorkspace;
        let sessionId=p.sessionId;
        const result=await sendIsolated(ctx.remote,sessionId,payload,id=>{sessionId=id;});
        if(!result){update({error:t('newSession')});return;}
        const reply=result.ok&&result.value?.result;
        if(!reply||reply.kind!=='success'||!reply.text){update({error:errorOf(reply?.text)||t('failed')});return;}
        const prefix=chatPrefix(payload);
        const answer=reply.text.startsWith(prefix)?reply.text.slice(prefix.length):reply.text;
        const thread={sessionId,history:[...history,[text,answer]],archives:p.archives||[]};
        await saveReply(p,thread);
      }catch{update({error:t('failed')});}
      finally{busy.current=false;update({pending:false});}
    }
    const style=h('style',null,`
      .shadow-room-v1 .sr-form-tools{display:inline-flex;align-items:center;gap:5px}
      .shadow-room-v1 button.sr-demon,.shadow-room-v1 button.sr-form-help{background:#170e11;border-color:#90313e;color:#ff9da5}
      .shadow-room-v1 button.sr-demon{position:relative;display:inline-flex;gap:4px;align-items:center;justify-content:center}
      .shadow-room-v1 button.sr-demon:hover,.shadow-room-v1 button.sr-form-help:is(:hover,[aria-expanded=true]){background:#450c16;border-color:#f44b5c;color:#fff0f1}
      .shadow-room-v1 button.sr-demon[aria-pressed=true]{background:linear-gradient(115deg,#10090b,#9f071e);color:#fff3f4;border-color:#ff4054;box-shadow:0 0 8px #d9002855,inset 0 0 6px #ff233944}
      .shadow-room-v1 .sr-demon canvas{position:absolute;pointer-events:none;width:96px;height:56px;left:-51px;top:50%;transform:translateY(-50%)}
      .shadow-room-v1 button.sr-form-help{width:24px;height:24px;border-radius:50%;padding:0;font-size:14px;line-height:1;font-weight:bold}
      .shadow-room-v1 .sr-form-note{padding:10px 14px;background:var(--well);border-left:3px solid #dc233b;border-radius:6px;line-height:1.65;margin:0 0 8px;overflow-wrap:anywhere}
      .shadow-room-v1 .sr-chat .sr-person{display:flex;width:100%;align-items:center;gap:9px;margin:7px 0;padding:10px 12px;text-align:left;background:var(--panel)}.shadow-room-v1 .sr-person strong{color:var(--gold)}.shadow-room-v1 .sr-person small{overflow-wrap:anywhere;max-width:55%}.shadow-room-v1 .sr-chat input{flex:1;width:100%;cursor:text}.shadow-room-v1 .sr-chat button:disabled{opacity:.5;cursor:default}.shadow-room-v1 .sr-dialogue{max-height:36dvh;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}.shadow-room-v1 .sr-dialogue p{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--panel);border-radius:12px;padding:8px 12px;margin:7px 12% 7px 0}.shadow-room-v1 .sr-dialogue p:nth-child(odd){margin:7px 0 7px 12%;background:#382d4a}.shadow-room-v1 .sr-dialogue small{display:block;color:var(--gold)}.shadow-room-v1 .sr-chat em{font-style:normal;color:var(--lilac);overflow-wrap:anywhere}`);
    function finish(profiles,rows=state.rows){
      if(!commit(rows,state.lead,profiles))return warn('storage');
      edit(false);warn('');
    }
    function submitRole(e){
      e.preventDefault();e.stopPropagation();
      const f=e.currentTarget.elements;
      const role={name:name||f.namedItem('roleName').value.trim(),prompt:f.namedItem('prompt').value.trim(),special:f.namedItem('special').value.trim()};
      if(!validProfile(role))return warn('invalid');
      if(!name&&(names.includes(role.name)||roleKey(role.name)!==role.name))return warn('exists');
      if(!data.names.includes(role.name)&&!role.prompt)return warn('need');
      let rows=state.rows;
      const dateText=f.namedItem('birth')?.value.trim();
      if(dateText){
        const m=/^(\d{1,2})[-/.](\d{1,2})$/.exec(dateText);
        const row={name:role.name,month:Number(m?.[1]),day:Number(m?.[2]),id:crypto.getRandomValues(new Uint32Array(4)).join('-')};
        if(!valid(row))return warn('invalid');
        if(![...data.birthdays,...rows].some(r=>(r.name===role.name||r.name===birthdayName(role.name))&&date(r)===date(row)))rows=[...rows,row];
      }
      finish([...state.profiles.filter(r=>r.name!==role.name),role],rows);
    }
    const settings=button(t(name?'settings':'createRole'),()=>{edit(true);warn('');},{disabled:p.pending||p.moving||!!p.unsaved||draft!==null});
    if(editing){
      const area=(field,maxLength,rows)=>h('label',{style:{display:'block',margin:'12px 0'}},t(field),h('textarea',{name:field,rows,maxLength,defaultValue:profile?.[field]||'',style:{display:'block',width:'100%',boxSizing:'border-box',marginTop:6,background:'var(--well)',color:'inherit',border:'1px solid var(--line)',borderRadius:8,padding:10,resize:'vertical'}}));
      return h('form',{onSubmit:submitRole},style,h('strong',null,roleName(name)||t('createRole')),
        !name&&h('input',{name:'roleName',placeholder:t('name'),'aria-label':t('name'),maxLength:64,required:true}),
        area('prompt',12000,8),area('special',2000,3),
        h('small',null,t(name?'calendarEdit':'birthHint')),!name&&h('input',{name:'birth',placeholder:t('date'),'aria-label':t('date'),maxLength:5}),
        error&&h('p',{role:'alert'},t(error)),
        h('div',{className:'sr-row'},h('button',{type:'submit'},t('save')),button(t('cancel'),()=>edit(false)),
          name&&!data.names.includes(name)&&button(t('remove'),()=>{if(owner.confirm(t('forget')))finish(state.profiles.filter(r=>r.name!==name));})));
    }
    if(!name)return h('div',null,style,settings,h('small',null,t('notice')),names.filter(n=>Object.hasOwn(people,n)).map(n=>{
      const a=scene(data,n,{...people[n],dates:datesFor(n)},now);
      return button([h('strong',{key:'n'},roleName(n)+(a.birthday?' 🎂':'')),h('small',{key:'a',style:{display:'inline-flex',alignItems:'center',gap:4}},a.ask&&moonMark(12),(status(a,people[n],n)||t('start'))+'  ›')],()=>go(n),{key:n,className:'sr-person'});
    }));
    if(p.unreadable)return h('div',null,button(t('back'),()=>go('')),h('p',{role:'alert'},t('unsaved')));
    const supported=data.names.includes(name)&&Object.hasOwn(demonForms,name);
    const formToggle=supported&&h('span',{className:'sr-form-tools'},
      button([h('span',{key:'mark','aria-hidden':true},p.demonized?'◆':'◇'),t('demonForm'),
        h('canvas',{key:String(!!p.demonized),width:192,height:112,'aria-hidden':true})],
        e=>{
          if(!p.demonized){
            const parent=e.currentTarget;
            parent.ownerDocument.defaultView.requestAnimationFrame(()=>flashForm(parent.querySelector('canvas')));
          }
          update({demonized:!p.demonized});
        },{className:'sr-demon','aria-pressed':!!p.demonized,disabled:p.pending||p.moving||!!p.unsaved}),
      button('?',()=>setFormHelp(!showFormHelp),{className:'sr-form-help','aria-label':t('formHelp'),title:t('formHelp'),'aria-expanded':showFormHelp}));
    const birthdayButton=(!s.birthday||p.forceBirthday)&&button(
      t(p.forceBirthday?'birthdayAuto':'birthdayOn'),
      ()=>update({forceBirthday:!p.forceBirthday}),
      {disabled:p.pending||p.moving});
    async function changeThread(i){
      if(busy.current||p.pending||p.moving||!checkThread())return;
      busy.current=true;update({pending:true});
      try{
        const {next}=await commitChat(name,p,switchChat(p,i));
        setPeople(old=>({...old,[name]:next}));
        setDraft(null);
      }catch(err){update({pending:false,error:t(err.message==='stale'?'stale':'storage')});}
      finally{busy.current=false;}
    }
    return h('div',null,style,h('div',{className:'sr-row'},button(t('back'),()=>go(''),{disabled:p.pending||p.moving}),h('strong',null,roleName(name)+(['大肥鱼','GPT娘','Claude娘'].includes(name)&&!p.demonized?' · '+({zh:'史莱姆装',en:'Slime suit',ja:'スライムスーツ'})[lang]:'')+(s.birthday?' 🎂 '+t(p.forceBirthday?'birthdayManual':'birthdayNow'):'')),formToggle,settings,h('small',null,s.range),(p.sessionId||history.length>0)&&button(t('restart'),()=>{if(owner.confirm(t('resetChat')))changeThread(-1);},{disabled:p.pending||p.moving||!!p.text||!!p.unsaved})),
      supported&&showFormHelp&&h('div',{className:'sr-form-note',role:'status'},
        h('strong',null,roleName(name)+' · '+t('formHelp')),h('br'),
        lang==='zh'?demonForms[name]:formNotes[name][lang==='en'?0:1]),
      p.sessionId&&button(p.moving?t('wait'):t('transfer')+' · '+history.length,async()=>{
        if(busy.current||p.moving||!checkThread())return;
        busy.current=true;update({moving:true,moveError:''});
        try{await continueInDSH(ctx,{sourceId:p.sessionId,profile,dates,name,history,manual:p.manual,wake:p.wake,forceBirthday:p.forceBirthday,demonized:p.demonized,...(lang==='zh'?{}:{lang,displayName:roleName(name)})});window.focus();close();}
        catch(e){update({moveError:t('transferError')+t('colon')+errorOf(e.message)});}
        finally{busy.current=false;update({moving:false});}
      },{disabled:p.pending||p.moving||!!p.unsaved||!history.length||!!p.text}),
      p.unsaved?.cleared&&h('small',{role:'alert'},t('chatCleared')),
      p.unsaved&&button(t(p.unsaved.cleared?'saveAsNew':'retrySave'),async()=>{
        if(busy.current||p.pending)return;
        busy.current=true;update({pending:true});
        try{await saveReply(p.unsaved.base,p.unsaved.thread,p.unsaved.cleared);}
        finally{busy.current=false;update({pending:false});}
      },{disabled:p.pending}),
      p.moveError&&h('small',{role:'alert'},p.moveError),
      p.sessionId&&h('small',null,t('native')),
      !!p.archives?.length&&h('details',{key:name+(p.sessionId||'')},h('summary',null,t('past')+' · '+p.archives.length),p.archives.map((c,i)=>button((c.history[0]?.[0]||c.sessionId||t('past')).slice(0,26)+' · '+c.history.length,()=>changeThread(i),{key:c.sessionId||i,disabled:p.pending||p.moving||!!p.unsaved||!!p.text}))),
      s.ask?h('article',{role:'alert'},h('em',{style:{display:'inline-flex',alignItems:'center',gap:4}},moonMark(12),status(s,p)),s.detail&&h('p',null,detailOf(name,s)),h('p',null,roleName(name)+t(s.privateTime?'privacy':'wake')),h('div',{className:'sr-row'},
        birthdayButton,button(t(s.privateTime?'leave':'no'),()=>go('')),button(t(s.privateTime?'visit':'yes'),()=>{update({wake:s.key,error:''});setDraft(null);}),p.manual&&button(t('restore'),()=>update({manual:'',wake:null,error:''})))):
      h('div',null,
        draft===null?h('div',{className:'sr-row'},h('em',null,(p.manual?t('chatOnly')+' · ':'')+(status(s,p)||t('awake'))),s.detail&&h('small',null,(s.tired?t('beforeSleep'):'')+detailOf(name,s)),button(t('change'),()=>setDraft(p.manual&&!scheduled(name).includes(p.manual)?p.manual:activityOf(s.label)),{disabled:p.pending}),
          birthdayButton,(p.manual||p.wake)&&button(t('restore'),()=>update({manual:'',wake:null,error:''}),{disabled:p.pending})):
        h('div',{className:'sr-row'},h('input',{value:draft,maxLength:60,'aria-label':t('activity'),placeholder:t('activity'),onChange:e=>setDraft(e.target.value)}),button(t('save'),()=>{update({manual:lang!=='zh'&&scheduled(name).includes(s.label)&&draft.trim()===activityOf(s.label)?s.label:draft.trim(),wake:null,error:''});setDraft(null);},{disabled:!draft.trim()}),button(t('cancel'),()=>setDraft(null))),
        h('div',{className:'sr-dialogue',ref:log,role:'log'},history.flat().map((v,i)=>h('p',{key:i},h('small',null,i%2?roleName(name):t('you')),v)),p.pending&&h('p',null,p.text)),
        h('label',{className:'sr-row'},t('chatLore'),h('select',{value:p.loreWorkspace||'',disabled:p.pending,onChange:e=>update({loreWorkspace:e.target.value,error:''})},
          h('option',{value:''},t('noLore')),
          p.loreWorkspace&&!libraries.some(w=>w.workspaceId===p.loreWorkspace)&&h('option',{value:p.loreWorkspace,disabled:true},t('noLibrary')),
          ...libraries.map(w=>h('option',{key:w.workspaceId,value:w.workspaceId},w.path||w.title)))),
        p.loreWorkspace?h('small',null,t('loreHint')):!libraries.length&&h('small',null,t('noLibrary')),
        p.error&&h('small',{role:'alert'},p.error),
        h('form',{className:'sr-row',onSubmit:send},h('input',{value:p.text||'',disabled:p.pending||p.moving||!!p.unsaved,maxLength:1500,placeholder:t('say'),'aria-label':t('say'),onChange:editText}),h('button',{type:'submit',disabled:invalid||p.pending||p.moving||!!p.unsaved||!p.text?.trim()||draft!==null},t(p.pending?'wait':'send'))),h('small',null,t('notice'))));
  }
