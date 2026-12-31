  // Interface language. Chinese stays the internal key for names, schedules and storage.
  const langKey='dsh-eminence.lang.v1';
  const langChoices=['auto','zh','en','ja'];
  const langListeners=new Set();
  let hostLang='zh',lang='zh';

  Object.assign(zh,{language:'语言',langAuto:'跟随 DSH',chatOnly:'仅本次聊天',beforeSleep:'入睡时：',colon:'：',listSep:'、'});
  Object.assign(en,{language:'Language',langAuto:'Follow DSH',chatOnly:'Chat only',beforeSleep:'While asleep: ',colon:': ',listSep:', ',oneDay:'1 day away'});

  const ja={
    title:'陰実',calendar:'誕生日',now:'個室',today:'今日が誕生日',soon:'明日が誕生日',days:'日後',empty:'記録なし',
    close:'閉じる',add:'追加',edit:'編集',remove:'削除',cancel:'キャンセル',save:'保存',name:'キャラ名',date:'月-日',
    clock:'北京時間',local:'このブラウザにのみ保存 · 日付は 01-10 の形式',lead:'前日にも通知する',
    invalid:'キャラ名と日付（MM-DD）を確認してください',duplicate:'同じ名前・日付のキャラが登録済みです',
    error:'ローカルデータを読み書きできません。元の記録は上書きしていません',confirm:'削除しますか？',
    stale:'記録が変更されました。もう一度編集してください',ack:'わかった',wish:'誕生日おめでとう',
    next:'次の誕生日',track:'一日の予定 · 北京時間',todayShort:'今日',manage:'キャラを追加',hint:'今の予定と誕生日を見る',

    chat:'おしゃべり',back:'‹ 一覧',wake:'は眠っています。起こして話しかけますか？',yes:'起こす',no:'寝かせておく',
    tired:'眠そう · 起きたばかり',restore:'予定どおりに戻す',activity:'今していること',send:'送信',wait:'返事を待っています…',
    say:'何か話しかける',offline:'先に DSH の会話を開いてください。',
    notice:'履歴はこのブラウザに保存され、サイトデータを消すと削除されます。モデルに送るのは直近 12 往復のみです。',
    failed:'送信できませんでした。もう一度お試しください',you:'あなた',start:'話す',change:'予定を変更',awake:'おしゃべり中',
    model:'使用モデル',defaultModel:'新しい会話の既定モデル',modelsError:'モデル一覧を取得できません',
    newSession:'専用の会話を作成できませんでした。メッセージは送信していません。',restart:'新しい会話',
    resetChat:'このキャラと新しい会話を始めますか？以前の会話は削除されません。',past:'過去の会話',openDSH:'DSH で開く',
    unsaved:'ローカル履歴を読み書きできません。再読み込みしないでください。',
    native:'全履歴とキャラ設定を取り込みます。自動では返信せず、以後のメッセージはプラグインに戻りません。',
    transfer:'DSH の新しい会話で続ける',transferError:'会話を引き継げませんでした',
    formHelp:'性格の変化',demonForm:'魔人化',birthdayOn:'🎂 誕生日会話を開始',birthdayAuto:'日付どおりに戻す',birthdayManual:'誕生日会話 · 手動',
    calendarEdit:'誕生日は「誕生日」タブでキャラ名を使って追加・変更してください',createRole:'＋ キャラを追加',
    prompt:'キャラ設定プロンプト（既存キャラには追記）',special:'誕生日当日に追加するプロンプト（任意）',
    birthHint:'誕生日は任意です。変更は「誕生日」タブから',exists:'このキャラは登録済みです。会話画面から編集してください',
    need:'キャラ設定を入力してください',storage:'保存できませんでした。開き直してローカルストレージを確認してください',
    forget:'キャラを削除しますか？誕生日と履歴は残ります。',birthdayNow:'今日が誕生日',
    privacy:'はプールでくつろいでいます。声をかけますか？',visit:'声をかける',leave:'また今度',
    retrySave:'保存を再試行',saveAsNew:'新しい会話として保存',
    chatCleared:'元の記録が消去されました。新しく保存すると、この会話と今回の返事が残ります。ほかの履歴は復元されません。',
    confirmDraft:'この下書きは別の会話で書かれたものです。今の会話に送信しますか？キャンセルすると下書きは残ります。',
    branched:'別のウィンドウで会話が更新されたため、今回の返事は「過去の会話」に保存しました。',
    scope:'モデルは全キャラ共通です。選んだモデルには、そのキャラとの直近 12 往復が送られます。',
    reselect:'選んだモデルは使えません。選び直してください。',chatLore:'参考資料',noLore:'オフ（キャラ設定のみ）',
    loreHint:'このキャラのみ有効です。毎回、年表と該当キャラの資料をモデルに送るため、入力トークンが増えます。',
    noLibrary:'先に DSH で陰実資料庫をワークスペースとして開き、会話画面を開き直してください。',

    lore:'資料検索',library:'資料のワークスペースを選択',
    guide:'初めて使うときは資料庫をダウンロードして展開し、ルートフォルダ全体を DSH のワークスペースとして開いてください。',
    loreDownload:'陰実資料庫 ↗',askLore:'陰実についての質問を入力',findLore:'新しい会話で検索',finding:'送信中…',
    loreNotice:'選んだワークスペース全体が検索対象です。フォルダ名や関連する抜粋がモデルに送られることがあります。',
    failedLore:'検索を開始できません。ワークスペースと DSH の会話の状態を確認してください。',
    loreModelError:'モデルを切り替えられず、質問は送信していません。モデルを選び直してください。',

    migration:'データ移行',
    privateHint:'誕生日、キャラ設定、各種設定を暗号化せず JSON に保存します。大切に保管し、信頼できるファイルだけを読み込んでください。',
    withChats:'キャラとの会話と過去の履歴も含める',download:'バックアップを書き出す',upload:'バックアップを読み込む',
    importHint:'以下のデータを統合しますか？同名キャラの設定はこの端末のものを残し、追加の会話は履歴に入ります。誕生日通知と背景の設定はバックアップの内容に戻ります。',
    counts:'追加する誕生日 / キャラ設定 / 会話 / 重複スキップ',doneImport:'移行が完了しました',
    badBackup:'バックアップを処理できません。形式、バージョン、空き容量を確認してください。',
    closeChat:'返事を待ってから、会話ウィンドウを閉じてください。',

    appearance:'外観',wallpaper:'背景',effort:'推論スライダー',fish:'残高ウィジェット',auto:'システムに合わせる',
    light:'ライト背景',dark:'ダーク背景',plain:'画像なし',silk:'魔力の糸 · 基本',classic:'魔力回路 · 基本',
    resonance:'魔力の糸 · 共鳴',overdrive:'魔力回路 · オーバードライブ',stock:'プラグイン標準',custom:'カスタム画像',
    slime:'ライト · スライム',demon:'ダーク · 魔人',chooseImage:'画像を選ぶ',clearImage:'画像を削除',
    skinHelp:'画像はこのブラウザにのみ保存されます。スライダーには横長の画像がおすすめです。',
    skinError:'保存できません。空き容量を確認するか、別の PNG・JPEG・WebP 画像をお試しください。',
    settings:'設定',intro:'起動時に魔力回路を再生',effects:'背景エフェクト',homeWhale:'DSH ホームのドット絵クジラを表示',
    moonHint:'オフのとき、ダークのホーム画面の余白をクリックすると赤い月が現れます。',
    language:'言語',langAuto:'DSH に合わせる',chatOnly:'この会話のみ',beforeSleep:'眠っていたとき：',colon:'：',listSep:'、'
  };
  const dicts={zh,en,ja};

  const themeText={
    zh:{lurk:'潜伏于影',welcome:'欢迎来到暗影庭院',hunt:'狩猎阴影',garden:'暗影庭院',wordmark:'影之实力者',funds:'庭院经费',magic:'魔力等级'},
    en:{lurk:'Lurk in the shadows',welcome:'Welcome to Shadow Garden',hunt:'Hunt the shadows',garden:'Shadow Garden',wordmark:'Eminence',funds:'Garden Funds',magic:'Magic Level'},
    ja:{lurk:'陰に潜む',welcome:'シャドウガーデンへようこそ',hunt:'陰を狩る',garden:'シャドウガーデン',wordmark:'陰の実力者',funds:'ガーデンの資金',magic:'魔力レベル'}
  };

  // Same order as shortLines and lines in panel.js. null keeps the shared rice line.
  const fishLines={
    en:{
      short:['V!','Lurk in the shadows...','The moon is so red...','Out of tokens...','Just as Lord Shadow foresaw!','Woof!'],
      long:[
        'Research funds... I could use a bit more...',null,'The rampage is about to begin...',
        'We lurk in the shadows and hunt the shadows...','Run... if you value your life.',
        'Wait... the Cult is actually real?','That line was cool, right? I practiced for three days.',
        'Normie Technique No. 48... Pretend I didn’t see the bill!','Gamma, handle the expense report.',
        'Alpha banned the experiment... I’ll just rename it.','Five more minutes... the experiment is still running...',
        'Boss! Delta brought back the prey!','Beta, don’t write that one down!',
        'Slime conducts 99% of magic, you know.','Tonight’s moon... calls for the Moonlight Sonata.',
        'John Smith? Never heard of him.'
      ]
    },
    ja:{
      short:['V！','陰に潜む...','月が赤い...','トークンがない...','さすがシャドウ様！','ワン！'],
      long:[
        '研究費...もっと欲しい...',null,'暴走が始まる...',
        '陰に潜み、陰を狩る者...','逃げた方がいい...命が惜しければ',
        'この世界...本当に教団なんてあるの？','今のセリフ、かっこよかったでしょ？三日練習したんだ',
        'モブ式奥義四十八番...請求書を見なかったことにする！','ガンマ、経費精算は任せた',
        'アルファに禁止された実験...名前を変えればいい','あと五分...実験はまだ動いてる...',
        'ボス！デルタ、獲物を取ってきたのだ！','ベータ、今のは記録しなくていい！',
        'スライムの魔力伝導率は99%なんだよ','今夜の月...『月光』を弾きたくなるね',
        'ジョン・スミス？知らない名前だね'
      ]
    }
  };

  // [English, Japanese]
  const nameText={
    '大肥鱼':['Big Fish','大肥魚'],'GPT娘':['GPT-chan','GPTちゃん'],'Claude娘':['Claude-chan','Claudeちゃん'],
    '暗影':['Shadow','シャドウ'],'希德·卡盖诺':['Cid Kagenou','シド・カゲノー'],
    '阿尔法':['Alpha','アルファ'],'阿尔法/奥莉薇':['Alpha / Olivier','アルファ／オリヴィエ'],
    '贝塔':['Beta','ベータ'],'伽马':['Gamma','ガンマ'],'德尔塔':['Delta','デルタ'],
    '伊普西龙':['Epsilon','イプシロン'],'泽塔':['Zeta','ゼータ'],'伊塔':['Eta','イータ'],
    '伊奥塔':['Iota','イオタ'],'凯':['Chi','カイ'],'拉姆达':['Lambda','ラムダ'],'纽':['Nu','ニュー'],'欧米伽':['Omega','オメガ'],
    '克莱尔':['Claire','クレア'],'姐姐':['Claire','クレア'],
    '阿蕾克西娅':['Alexia','アレクシア'],'二公主':['Alexia','アレクシア'],
    '爱丽丝':['Iris','アイリス'],'萝兹':['Rose','ローズ'],'萝兹（666）':['Rose (666)','ローズ（666）'],
    '雪莉':['Sherry','シェリー'],'奥罗拉':['Aurora','アウロラ'],'雪姬':['Yukime','ユキメ'],
    '贝阿特丽克斯':['Beatrix','ベアトリクス'],'姨妈':['Beatrix','ベアトリクス'],
    '不败金龙':['Goldy (Victorious Golden Dragon)','ゴルドー（常勝金龍）'],
    '香奈（黑发雪姬亲信）':['Kana (Yukime’s aide)','カナ（ユキメの側近）'],
    '奈津（棕发雪姬亲信）':['Natsu (Yukime’s aide)','ナツ（ユキメの側近）'],
    '尤洛（黄毛损友）':['Skel Etal','ヒョロ・ガリ'],'贾卡（土豆损友）':['Po Tato','ジャガ・イモ'],
    '梅莉':['Mary','メアリー'],'吉米那（本尊）':['Mundane Mann (the real one)','ジミナ・セーネン（本人）'],
    '玛格丽特（女仆）':['Margaret (maid)','マーガレット（メイド）'],'伊丽莎白':['Elisabeth','エリザベート'],
    '安妮罗洁':['Annerose','アンネローゼ'],'玛丽（店老板）':['Marie (tavern owner)','マリー（酒場の店主）'],
    '芙蕾雅':['Freya','フレイヤ'],'西野茜':['Akane Nishino','西野アカネ'],'莉莉':['Lily','リリ'],
    '奎因顿（独眼龙）':['Quinton (one-eyed)','クイントン（隻眼）']
  };

  const activityText={
    'ATOMIC':['ATOMIC','ATOMIC'],'shadow time':['Shadow Time','Shadow Time'],
    '特训':['Special Training','特訓'],'睡觉并锻炼':['Sleep & Workout','睡眠しながら鍛錬'],
    '妄想':['Daydreaming','妄想'],'回顾':['Reflection','振り返り'],
    '早餐':['Breakfast','朝食'],'午餐':['Lunch','昼食'],'晚餐':['Dinner','夕食'],'用餐':['Meal','食事'],
    '吃饭':['Eating','ご飯'],'宵夜':['Late-night Snack','夜食'],
    '办公':['Paperwork','執務'],'睡眠':['Sleep','睡眠'],'睡觉':['Sleep','睡眠'],'午睡':['Nap','昼寝'],
    '训练':['Training','訓練'],'阅读':['Reading','読書'],'制作点心':['Baking','お菓子作り'],'编织':['Knitting','編み物'],
    '任务':['Mission','任務'],'减肥':['Diet','ダイエット'],'赶稿':['Deadline Rush','原稿修羅場'],
    '料理':['Cooking','料理'],'烹饪':['Cooking','調理'],
    '反省':['Time-out','反省'],'玩耍':['Play','遊び'],'艺术':['Art','芸術'],'学习':['Study','勉強'],
    '刷毛':['Grooming','ブラッシング'],'礼物':['Gift Prep','プレゼント'],'空闲时间':['Free Time','自由時間'],
    '休息':['Rest','休憩'],'休息（泡池）':['Rest (Pool)','休憩（プール）'],'休息（被炉）':['Rest (Kotatsu)','休憩（こたつ）'],
    '实验':['Experiment','実験'],'观察':['Observation','観察'],'思考中':['Thinking','思考中']
  };

  const detailText={
    '暗影':{
      '特训②':['Practicing swordsmanship.','剣を手に剣術の稽古中。'],
      '睡觉并锻炼':['Lifting heavy dumbbells in his sleep. He stays alert even while asleep, so sneaking up on him is no easy task.','眠りながら重いダンベルを持ち上げている。寝ていても周囲の気配を察するので、不意打ちは難しい。'],
      '特训①':['Doing one-handed handstand push-ups on his fingertips.','逆立ちし、片手の指先だけで腕立て伏せをしている。'],
      '妄想②':['At his desk with pen and paper, working out the “lore” of the Cult of Diabolos.','机に向かい、紙とペンでディアボロス教団の「設定」を整理している。'],
      '午餐':['Meal 2: devouring a mountain of hamburgers, one after another.','食事②：山盛りのハンバーガーを次々と平らげている。'],
      '回顾':['Lying on the sofa, recalling recent events and how each of the Seven Shadows has grown and gets along.','ソファに寝転んで最近の出来事を思い返し、七陰それぞれの成長と関係を整理している。'],
      '晚餐':['Meal 1: enjoying steak and other Western dishes with knife and fork.','食事①：ナイフとフォークでステーキなどの洋食を楽しんでいる。'],
      '妄想①':['Dreaming up the “lore” of the Cult of Diabolos over a glass of red wine.','赤ワインのグラスを片手に、ディアボロス教団の「設定」を練っている。'],
      'ATOMIC':['Practicing ATOMIC.','ATOMIC の練習中。']
    },
    '贝塔':{
      '宵夜':['Reading while eating macarons. That explains the diet time on her schedule.','本を読みながらマカロンを食べている。予定表にダイエットがあるのも納得だ。'],
      '睡觉':['Fell asleep at her desk with the manuscript still unfinished.','原稿が終わらないまま、机に突っ伏して眠っている。'],
      '午餐':['A salad for lunch.','昼食はサラダ。'],
      '妄想':['Imagining herself close to Shadow.','シャドウと仲良く過ごす場面を想像している。'],
      '料理':['Baking sweets in the kitchen.','キッチンでお菓子を作っている。'],
      '任务①':['Going through documents and organizing her findings.','資料を調べ、調査結果をまとめている。'],
      '任务②':['Trying on disguises for undercover work, including a bunny suit for infiltrating a casino.','潜入調査用の衣装を試着中。カジノ潜入用のバニーガール衣装もある。']
    },
    '伊塔':{
      '吃饭':['Eating a hamburger.','ハンバーガーを食べている。'],
      '实验①':['Gently swirling flasks of colorful liquids, then mixing them to watch what happens.','色とりどりの溶液が入った瓶を軽く揺らし、混ぜ合わせて変化を観察している。'],
      '思考中':['Hugging her knees on a swivel chair, spinning while she ponders an experiment.','回転椅子の上で膝を抱え、くるくる回りながら実験について考えている。'],
      '实验②':['Assembling and tuning all sorts of machines.','さまざまな機械装置を組み立て、調整している。'],
      '实验③':['Studying something gem-like in a large culture dish. It could be artifact research, or a biology experiment.','大きな培養槽の中の宝石のようなものを見つめている。アーティファクトの研究か、生物実験かもしれない。'],
      '睡觉':['Collapsed face down before reaching the bed, one arm stretched forward, as if to say “Don’t stop now.”','疲れ果ててベッドの手前でうつ伏せに眠っている。前に伸ばした片手は、どこか「止まるんじゃねぇぞ」の構え。'],
      '休息②':['Lying in bed with her hands behind her head, drinks and snacks within reach.','頭の後ろで手を組んでベッドに寝転んでいる。飲み物とお菓子は手の届くところに。'],
      '观察':['Checking on her potted carnivorous plants and watering them with an arm made of slime.','食虫植物などの鉢植えの育ち具合を見て、スライムで作った腕で水をやっている。'],
      '休息①':['Wearing an eye mask and enjoying a massage chair.','アイマスクをつけ、マッサージチェアでくつろいでいる。']
    },
    '德尔塔':{
      '吃饭':['Wolfing down an astonishing amount of meat.','驚くほどの量の肉にかぶりついている。'],
      '玩耍':['Pouncing on a big bone-shaped punching bag to practice every hunting move she knows.','骨でできた大きなサンドバッグに飛びかかり、狩りの技を一通り試している。'],
      '艺术':['Swinging a calligraphy brush. In the game’s story, someone actually admires her freewheeling strokes.','筆をふるって書道中。ゲームの物語では、その型破りな筆致を気に入る人もいる。'],
      '学习':['A book lies open, but her mind has wandered. There’s a doodle of Shadow on the page.','本を開いているが心ここにあらず。ページにはシャドウの落書きが。'],
      '礼物':['Preparing a gift for someone: her favorite meat.','誰かへのプレゼントを用意中。選んだのは自分の大好きな肉。'],
      '空闲时间':['Sprawled on the floor, bored, occasionally tapping the drum beside her.','退屈そうに床に寝転び、ときどき横の太鼓を叩いている。'],
      '反省':['Kneeling in time-out after a scolding from Alpha. She soon gets restless, remembers Alpha, and kneels back down.','アルファに叱られて正座で反省中。すぐ落ち着かなくなるが、アルファを思い出しておとなしく座り直す。']
    },
    '泽塔':{
      'shadow time①':['Copying Shadow’s pose with a raised glass, thinking of him. The pale yellow drink might be alcohol.','シャドウがグラスを掲げる仕草をまねて、彼を想っている。中の淡い黄色の液体はお酒かもしれない。'],
      '早餐':['Eating a tuna sandwich.','ツナサンドを食べている。'],
      '训练①':['Practicing with her weapons.','武器の扱いを練習している。'],
      '烹饪':['Frying food in the kitchen.','キッチンで揚げ物を作っている。'],
      '午睡':['Curled up like a cat, dozing.','猫のように丸まってうたた寝している。'],
      '训练②':['Practicing disguise, infiltration and assassination.','変装潜入と暗殺の練習中。'],
      '晚餐':['Dinner is the same as breakfast: another tuna sandwich.','夕食も朝食と同じツナサンド。'],
      'shadow time②':['Thinking of Shadow again between disguise drills.','着替え訓練の合間に、またシャドウを想っている。'],
      '休息（泡池）':['Soaking in the pool and playing with a toy fishing rod.','プールにつかり、おもちゃの釣り竿で遊んでいる。'],
      '休息（被炉）':['Resting face down in a toasty kotatsu.','暖かいこたつでうつ伏せになって休んでいる。']
    },
    '阿尔法':{
      '训练':['Practicing with her weapons.','武器の扱いを練習している。'],
      '用餐':['Eating a well-balanced breakfast.','栄養バランスのとれた朝食をとっている。'],
      '办公':['Working through a desk piled high with documents, one by one.','机に積まれた書類を一枚ずつ確認し、処理している。'],
      '阅读':['Reading comfortably on the sofa.','ソファでくつろぎながら読書中。'],
      '制作点心':['Making cakes and other sweets.','ケーキなどのお菓子を作っている。'],
      '编织':['Knitting sweaters and other clothes for Shadow and her friends in the Garden.','シャドウやガーデンの仲間のためにセーターなどを編んでいる。'],
      '任务②':['Practicing disguises for infiltration, trying on a school uniform to blend into an academy.','潜入任務に向けた変装の練習。学園に紛れ込むための女子高生の制服を試着している。'],
      '任务①':['Practicing skills useful undercover, such as dealing cards as a casino dealer.','カジノのディーラーに扮したときのカードの配り方など、潜入に役立つ技術を練習している。']
    }
  };

  // Errors raised by the host and core.js arrive in Chinese.
  const errorText={
    'DSH 会话导航不可用':['DSH session navigation is unavailable','DSH の会話移動機能を利用できません'],
    '请先在目标工作区打开一个 DSH 会话，再续聊。':['Open a DSH session in the target workspace first.','先に移動先のワークスペースで DSH の会話を開いてください。'],
    '找不到原角色会话':['Original character session not found','元のキャラ会話が見つかりません'],
    '历史导入失败，请重启 DSH 后重试':['History import failed. Restart DSH and try again.','履歴を取り込めませんでした。DSH を再起動してもう一度お試しください'],
    '模型不可用，请重新选择':['Model unavailable. Choose another.','このモデルは使えません。選び直してください'],
    '新会话没有默认模型，请在聊天窗口上方选择模型。':['No default model for new sessions. Choose one at the top of this window.','新しい会話の既定モデルがありません。画面上部でモデルを選んでください。'],
    '历史消息无效':['Invalid chat history','会話履歴が無効です'],
    '角色设定格式不正确':['Invalid character settings','キャラ設定の形式が正しくありません'],
    '角色资料读取失败。请选择含时间线和角色设定卡的资料库根目录，或关闭资料后重试。':['Could not read lore. Choose the library root containing the timeline and character profiles, or turn lore off.','資料を読み込めません。年表とキャラ資料を含むルートフォルダを選ぶか、参考資料をオフにしてください。'],
    '角色或消息格式不正确':['Invalid character or message','キャラまたはメッセージの形式が正しくありません'],
    '模型没有正常回复，请检查当前会话的模型设置后重试。':['The model gave no reply. Check the model settings and try again.','モデルから返事がありませんでした。モデル設定を確認してもう一度お試しください。'],
    '检查角色和历史':['Checking character and history','キャラと履歴の確認'],'定位工作区':['Finding workspace','ワークスペースの検索'],
    '写入历史':['Writing history','履歴の書き込み'],'加载历史':['Loading history','履歴の読み込み'],'添加到工作区':['Adding to workspace','ワークスペースへの追加']
  };

  const own=(table,k)=>table&&Object.hasOwn(table,k)?table[k]:undefined;
  const pickText=(pair,fallback)=>lang==='zh'||!pair?fallback:pair[lang==='en'?0:1];
  const tr=k=>own(dicts[lang],k)??own(zh,k)??k;
  const theme=k=>themeText[lang][k];
  const nameOf=n=>pickText(own(nameText,n),n);
  const roleName=n=>data.names.includes(n)?nameOf(n):n;
  const birthdayOf=r=>r.id?roleName(r.name):nameOf(r.name);
  // Let a birthday typed with a translated name still reach that character.
  function roleKey(n,profiles=[]){
    if(lang==='zh'||profiles.some(p=>p.name===n))return n;
    return data.names.find(k=>nameOf(k).toLowerCase()===n.toLowerCase())||n;
  }
  function activityOf(label){
    if(lang==='zh'||!label)return label;
    const [,base,mark]=/^(.*?)([①②③]?)$/.exec(label);
    const text=pickText(own(activityText,base),null);
    if(text===null)return label;
    return lang==='en'&&mark?text+' '+('①②③'.indexOf(mark)+1):text+mark;
  }
  const detailOf=(n,s)=>s.detail?pickText(own(own(detailText,n==='希德·卡盖诺'?'暗影':n),s.label),s.detail):'';
  const daysLeft=n=>lang==='en'&&n===1?tr('oneDay'):n+tr('days');
  const langOption=()=>lang==='zh'?{}:{lang};
  function errorOf(message){
    if(lang==='zh'||typeof message!=='string')return message;
    const known=own(errorText,message);
    if(known)return pickText(known);
    let m=/^模型请求未完成：([^。]*)。/.exec(message);
    if(m)return pickText(['Model request failed: '+m[1]+'. Check the model and provider settings.','モデルへのリクエストが完了しませんでした：'+m[1]+'。モデルとプロバイダーの設定を確認してください。']);
    m=/^角色请求异常（(.*)）/.exec(message);
    if(m)return pickText(['Chat request failed ('+m[1]+'). Note this code and the selected model.','会話リクエストでエラーが発生しました（'+m[1]+'）。エラーコードと選んだモデルを控えてください。']);
    m=/^(.+)失败（(.*)）$/.exec(message);
    if(m&&own(errorText,m[1]))return pickText([errorText[m[1]][0]+' failed ('+m[2]+')',errorText[m[1]][1]+'に失敗しました（'+m[2]+'）']);
    return message;
  }

  function readLangChoice(){
    try{const v=localStorage.getItem(langKey);return langChoices.includes(v)?v:'auto';}catch{return 'auto';}
  }
  function syncLang(){
    const choice=readLangChoice();
    lang=activeScript?'en':choice==='auto'?hostLang:choice;
    for(const fn of langListeners)fn(lang);
  }
  function watchLang(fn){
    langListeners.add(fn);
    fn(lang);
    return ()=>langListeners.delete(fn);
  }
  function useLang(){
    const [value,setValue]=useState(lang);
    useEffect(()=>watchLang(setValue),[]);
    return value;
  }
  function installLang(locale,hostT){
    function fromHost(){
      let active;
      try{active=(locale.getLocale?.()??locale.getSnapshot?.())?.active;}catch{}
      if(typeof active==='string'&&active){
        const base=active.toLowerCase().split(/[-_]/)[0];
        if(base==='zh'||base==='ja'||base==='en')return base;
      }
      // Language packs fall back to one of the dictionaries registered with the host.
      return hostT('calendar')===en.calendar?'en':'zh';
    }
    const dispose=[];
    const detach=typeof document!=='undefined'?attachScriptWindow(window):null;
    const current=()=>locale.getLocale?.()?.active??locale.getSnapshot?.()?.active;
    let previous=current()||'en',approved='',disposed=false;
    // Restoring a saved script at startup is not a new selection.
    const migrationKey=langKey+'.script-exit-fixed';
    try{
      // Old English recovery and a deliberate English override shared the same value.
      if(!localStorage.getItem(migrationKey)){
        if(/^zh(?:[-_]|$)/i.test(previous)&&readLangChoice()==='en')localStorage.setItem(langKey,'auto');
        localStorage.setItem(migrationKey,'1');
      }
    }catch{}
    if(locale.addLanguage&&locale.setLocale){
      for(const [id,label] of Object.entries(scripts)){
        dispose.push(locale.addLanguage({id,label,fallback:'en'}));
      }
    }
    function refresh(){
      const id=current();
      if(scripts[id]&&id!==activeScript&&id!==approved){
        if(!confirmScript(id)){
          // DSH persists its selection after notifying subscribers.
          const restore=previous;
          queueMicrotask(()=>{if(!disposed&&current()===id)locale.setLocale(restore);});
          return;
        }
      }
      previous=id||'en';
      setScript(scripts[id]?id:'');
      hostLang=fromHost();
      syncLang();
    }
    selectScript=id=>{
      if(scripts[id]){
        if(!confirmScript(id))return;
        approved=id;
        try{
          if(dispose.length)locale.setLocale(id);
          else{setScript(id);syncLang();}
        }finally{approved='';}
      }else{
        try{localStorage.setItem(langKey,id);}
        finally{
          if(activeScript){
            setScript('');
            locale.setLocale?.(id==='auto'?'en':id);
          }
          syncLang();
        }
      }
    };
    const onStorage=e=>{if(!e.key||e.key===langKey)syncLang();};
    approved=current();
    refresh();
    approved='';
    const off=locale.subscribe?.(refresh);
    window.addEventListener('storage',onStorage);
    return ()=>{
      disposed=true;
      if(typeof off==='function')off();
      detach?.();
      setScript('');
      for(const undo of dispose.reverse())undo?.();
      selectScript=null;
      window.removeEventListener('storage',onStorage);
      hostLang=lang='zh';
    };
  }
  function LangRow({t,onError}){
    const [choice,setChoice]=useState(()=>activeScript||readLangChoice());
    useEffect(()=>watchLang(()=>setChoice(activeScript||readLangChoice())),[]);
    function change(e){
      try{selectScript(e.target.value);onError(false);}
      catch{onError(true);}
    }
    const labels={...scripts,auto:t('langAuto'),zh:'中文',en:'English',ja:'日本語'};
    return h('article',null,h('label',{style:{margin:0,gap:12}},t('language'),
      h('select',{'data-sr-language':'',value:choice,onChange:change,style:{flex:1,minWidth:0,padding:7,color:'var(--gold)',background:'var(--well)',border:'1px solid var(--line)',borderRadius:8}},
        ...[...langChoices,...Object.keys(scripts)].map(v=>h('option',{key:v,value:v},labels[v])))));
  }
