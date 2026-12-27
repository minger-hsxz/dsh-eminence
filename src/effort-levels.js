  // The host reports a zero-based index for discrete models, 0..100 for Auto.
  const effortPowers=new Map([
    ['minimal',1],['low',1],['低',1],['medium',2],['中',2],['high',3],['高',3],
    ['xhigh',3.5],['extrahigh',3.5],['极高',3.5],['超高',3.5],
    ['max',4],['maximum',4],['最大',4],['最高',4]
  ]);
  function effortPower(track){
    const name=(track.getAttribute('aria-valuetext')||'').toLowerCase().replace(/[\s_-]/g,'');
    if(!name)return null;
    const steps=Number(track.getAttribute('aria-valuemax'));
    if(steps===100||/^(auto|off|none|disabled|自动|关闭|无)$/.test(name))return 0;
    const index=Number(track.getAttribute('aria-valuenow')??NaN);
    const manual=steps>0&&steps<100&&index>=0&&index<=steps;
    const known=effortPowers.get(name);
    if(known===3.5&&manual&&index===steps)return 4;
    if(known!==undefined)return known;
    if(!manual)return 0;
    if(index===steps)return 4;
    return index===0?1:index/steps<.5?2:index/steps<.75?3:3.5;
  }
  function watchDetents(track,knob,reduced,update){
    const readPower=()=>effortPower(track);
    const motion=track.querySelector('.ces-knob-motion');
    let flash,power=readPower();
    let landed=power,direction=0;
    track.setAttribute('data-eminence-power',power??0);

    function impact(direction){
      const enterMax=power===4;
      const peak=enterMax?'brightness(1.4) drop-shadow(0 0 5px #fffc)'
        :'brightness(1.22) drop-shadow(0 0 3px #fff9)';
      // Hold against the stop for one beat. Keep the face and traces rigid.
      const contact=`translateX(${direction}px)`;
      flash=knob.animate?.([
        {filter:'none',transform:'translateX(0)'},
        {filter:peak,transform:contact,offset:.18},
        {transform:contact,offset:.29},
        {filter:'brightness(1.08)',transform:'translateX(0)',offset:.47},
        {filter:'none',transform:'translateX(0)',offset:.73},
        {filter:'none',transform:'translateX(0)'}
      ],{duration:enterMax?260:180,easing:'linear'});
    }

    function sync(){
      const next=readPower();
      const steps=Number(track.getAttribute('aria-valuemax'));
      const target=Number(track.getAttribute('aria-valuenow'));
      // Auto uses a continuous 0–100 range. Never write to the host's
      // transform or change which level a pointer release will commit.
      const manual=steps>0&&steps<100&&target>=0&&target<=steps;
      const enabled=!reduced.matches&&!document.hidden&&track.isConnected;
      const position=motion?.style.transform?.match(/^translateX\(([\d.e+-]+)%\)$/);
      const pct=position?Math.min(1,Math.max(0,Number(position[1])/100)):0;
      let travel=null,pull=0;
      if(enabled&&manual&&position){
        travel=pct*steps;
        // A periodic potential well: slow at the marks, fast between them.
        // The slope stays positive, with zero offset at every half step.
        const angle=2*Math.PI*travel;
        pull=-.88*Math.sin(angle)/(2*Math.PI*Math.max(3,steps));
      }
      if(Math.abs(pull)>1e-7)track.style.setProperty('--eminence-pull',String(pull));
      else track.style.removeProperty('--eminence-pull');

      const changed=next!==power;
      if(changed){
        // The label is a preview. Wait for the actual knob, including on
        // long jumps, and discard a preview reversed before contact.
        direction=0;
        if(power!==null&&next!==null&&next!==landed){
          direction=Math.sign(target-(travel??target))||Math.sign(next-landed);
        }
        power=next;
        if(!direction)landed=power;
        track.setAttribute('data-eminence-power',power??0);
        flash?.cancel();
        flash=null;
      }
      if(!enabled&&flash){
        flash.cancel();
        flash=null;
      }
      const arrived=!!direction&&enabled&&(manual||!!power)
        &&(travel===null||Math.abs(travel-target)<=.24);
      if(arrived)impact(direction);
      if(direction&&(arrived||!enabled||(!manual&&!power))){
        direction=0;
        landed=power;
      }
      update({power,changed,arrived,enabled,position:pct+pull,steps});
    }
    const levels=new MutationObserver(sync);
    levels.observe(track,{attributeFilter:['aria-valuetext','aria-valuemax','aria-valuenow']});
    if(motion)levels.observe(motion,{attributeFilter:['style']});
    sync();
    return {sync,dispose(){
      levels.disconnect();
      flash?.cancel();
      track.removeAttribute('data-eminence-power');
      track.style.removeProperty('--eminence-pull');
    }};
  }

