  function interfaceChecks(ctx){
    const ui=()=>ctx.get('uiWorkspace');
    const type=v=>Array.isArray(v)?'array':v===null?'null':typeof v;
    function expect(v,path,want){
      if(type(v)!==want||(want==='string'&&!v.trim()))
        throw Error(path+' 应为 '+want+'，实际为 '+(v===''?'空字符串':type(v)));
      return v;
    }
    const methods=['remote.session.create','remote.session.selectModel','remote.session.prompt',
      'remote.commands.execute','uiWorkspace.sessions.refresh','uiWorkspace.openSession'];
    return [
      ['只读','remote.models.catalog',async()=>{
        const models=ctx.remote?.models;
        expect(models?.catalog,'remote.models.catalog','function');
        const r=await models.catalog();
        if(!expect(r?.ok,'ok','boolean'))throw Error('ok=false，宿主拒绝请求，请检查服务状态');
        const groups=expect(r.value?.groups,'value.groups','array');
        let count=0;
        groups.forEach((g,i)=>{
          const path='value.groups['+i+']';
          expect(g?.id,path+'.id','string');
          expect(g.models,path+'.models','array').forEach((m,j)=>{
            expect(m?.id,path+'.models['+j+'].id','string');
            count++;
          });
        });
        return groups.length+' 组 · '+count+' 个模型'+(count?'':'（无模型样本）');
      }],
      ['只读','uiWorkspace.workspaces.list.getSnapshot',()=>{
        const list=ui()?.workspaces?.list;
        expect(list?.getSnapshot,'list.getSnapshot','function');
        const items=expect(list.getSnapshot()?.items,'items','array');
        items.forEach((w,i)=>{
          expect(w?.workspaceId,'items['+i+'].workspaceId','string');
          if(w.sessionIds!=null)expect(w.sessionIds,'items['+i+'].sessionIds','array');
        });
        return items.length+' 个工作区'+(items.length?'':'（无工作区样本）');
      }],
      ['只读','uiWorkspace.selection.getSnapshot',()=>{
        const selection=ui()?.selection;
        expect(selection?.getSnapshot,'selection.getSnapshot','function');
        const s=selection.getSnapshot();
        if(s==null)return '当前无选中项';
        expect(s,'selection','object');
        for(const k of ['workspaceId','sessionId'])if(s[k]!=null)expect(s[k],k,'string');
        return s.workspaceId||s.sessionId?'选中项格式正常':'未返回工作区或会话 ID';
      }],
      ...methods.map(path=>['方法',path,()=>{
        const [root,...keys]=path.split('.');
        expect(keys.reduce((o,k)=>o?.[k],root==='remote'?ctx.remote:ui()),path,'function');
        return '方法存在，未调用';
      }]),
      ...['角色对话与会话复用','模拟失败与重试','资料库提问','历史导入与跳转'].map((name,i)=>
        ['模拟',name,()=>simulateInterface(i)])
    ];
  }

  async function simulateInterface(index){
    const log=[];
    function check(ok,message){if(!ok)throw Error(message);}
    const payload={name:'阿尔法',text:'ping',history:[]};
    if(index<2){
      let id;
      for(let i=0;i<2;i++){
        const fail=index===1&&!i;
        const remote=mockRemote(fail);
        const execute=remote.commands.execute;
        remote.commands.execute=(sessionId,line,args)=>{
          check(sessionId===id&&line==='/shadow-chat '+JSON.stringify(payload)&&Array.isArray(args)&&!args.length,
            'commands.execute 的会话、角色消息或附件参数变化');
          return execute(sessionId,line,args);
        };
        const r=await sendIsolated(remote,id,payload,next=>{
          check(!i&&next==='local-debug','session.create 返回异常或重复创建');
          id=next;
          log.push('session.create → '+id);
        });
        const result=r?.value?.result;
        check(r?.ok&&result?.kind===(fail?'error':'success'),'commands.execute → value.result.kind 不符');
        check(typeof result.text==='string'&&(fail||result.text===chatPrefix(payload)+'[模拟回复] 收到：'+payload.text),'value.result.text 不符');
        log.push('/shadow-chat → '+result.kind+' · '+result.text);
        if(!fail)payload.history.push([payload.text,result.text.slice(chatPrefix(payload).length)]);
      }
      return log.join('\n');
    }
    const workspaceId='demo',sourceId='local-debug';
    let target;
    const ui={
      workspaces:{list:{getSnapshot:()=>({items:[{workspaceId,sessionIds:[sourceId]}]})}},
      selection:{getSnapshot:()=>({sessionId:sourceId})},
      sessions:{async refresh(){log.push('sessions.refresh');}},
      openSession(id){check(id===target,'openSession 会话 ID 不符');log.push('openSession');}
    };
    const local={get:k=>k==='uiWorkspace'?ui:null,remote:{
      session:{
        async create(p){
          check(p.workspaceId===workspaceId&&p.sessionId?.startsWith('session-shadow-lore-'),'session.create 参数变化');
          target=p.sessionId;
          log.push('session.create');
          return {ok:true,value:{sessionId:target}};
        },
        async selectModel(p){
          check(p.sessionId===target&&p.provider==='local'&&p.model==='echo','selectModel 参数变化');
          log.push('session.selectModel');
          return {ok:true};
        },
        async prompt(p,signal){
          check(p.sessionId===target&&p.requestId&&signal&&p.mode==='queue'&&p.content?.[0]?.type==='text'&&p.content[0].text==='ping','prompt 参数变化');
          log.push('session.prompt');
          return {ok:true,value:{accepted:true}};
        }
      },
      commands:{async execute(id,line,args){
        const prefix='/shadow-import-history ';
        check(id===sourceId&&line.startsWith(prefix)&&Array.isArray(args),'commands.execute 参数变化');
        const input=JSON.parse(line.slice(prefix.length));
        check(input.workspaceId===workspaceId&&input.name===payload.name&&input.history?.[0]?.[1]==='pong','导入参数变化');
        log.push('/shadow-import-history');
        target='demo-import';
        return {ok:true,value:{result:{kind:'success',text:target}}};
      }}
    }};
    const lore=index===2;
    const id=lore?await searchLore(local,workspaceId,'ping',['local','echo']):
      await continueInDSH(local,{sourceId,name:payload.name,history:[['ping','pong']]});
    const expected=lore?'session.create → session.selectModel → session.prompt':'/shadow-import-history';
    check(id===target&&log.join(' → ')===expected+' → sessions.refresh → openSession','调用顺序异常：'+log.join(' → '));
    return log.join(' → ');
  }

  async function runInterfaceCheck([mode,name,run]){
    let timer;
    try{
      const detail=await Promise.race([Promise.resolve().then(run),new Promise((_,reject)=>{
        timer=setTimeout(()=>reject(Error('等待超过 5 秒')),5000);
      })]);
      return {ok:true,detail};
    }catch(e){
      return {ok:false,detail:String(e?.message||'调用异常').slice(0,240)};
    }finally{clearTimeout(timer);}
  }

  function InterfaceLab({ctx}){
    const checks=interfaceChecks(ctx);
    const [results,setResults]=useState({});
    const running=Object.values(results).includes(null);
    function start(list){
      setResults(old=>({...old,...Object.fromEntries(list.map(([,name])=>[name,null]))}));
      for(const item of list)runInterfaceCheck(item).then(result=>setResults(old=>({...old,[item[1]]:result})));
    }
    const count=ok=>Object.values(results).filter(r=>r?.ok===ok).length;
    return h('article',null,
      h('div',{className:'sr-row'},h('strong',{'aria-live':'polite'},'通过 '+count(true)+' · 异常 '+count(false)+' · 共 '+checks.length+' 项'),
        h('button',{type:'button',disabled:running,onClick:()=>start(checks)},running?'检查中…':'全部测试')),
      h('p',null,h('small',null,'只读检查会读取 DSH 模型目录和工作区。写入接口仅检查方法是否存在，调用流程在本地模拟。')),
      ...checks.map(item=>{
        const [mode,name]=item,r=results[name];
        return h('div',{key:name,className:'sr-row',style:{borderTop:'1px solid var(--line)',padding:'9px 0'}},
          h('small',null,mode),
          h('div',{style:{flex:1,minWidth:100,overflowWrap:'anywhere'}},name,
            r&&h('div',{style:{whiteSpace:'pre-wrap',fontSize:12,color:r.ok?'var(--muted)':'#ffa9a9'}},r.detail)),
          h('small',{style:{color:r?.ok?'#8bdab7':r?.ok===false?'#ffa9a9':'var(--muted)'}},r===null?'检查中':!r?'待测':r.ok?'通过':'异常'),
          h('button',{type:'button',disabled:running,onClick:()=>start([item]),'aria-label':'测试 '+name},r?'重测':'测试'));
      }));
  }
