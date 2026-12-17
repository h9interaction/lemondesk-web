// 앱(안드로이드) 화면의 레몬 공방: 데스크톱 관리 창 공방(ManageWindow.Lab·Easy)과 같은 흐름. 규칙·생성은 앱(C# LabRelay → LabClient·WorkshopCore)이 하고
// 여기서는 상태 labApp 을 그리고 lab_* 명령을 보낸다(계약 docs/research/android-1.0.md '### 계약' app-lab). 그림은 index.html 의 공방 엔진(workPic·sealPic) 그대로.
// 문구 열쇠는 데스크톱 한국어 원문, 번역은 맥 Localizable.xcstrings·윈도우 *-win.json 에서 옮긴 표(KO·TR).
window.ldAppLab = H => {
  const {T, LANG, V, $, el, keep, act, send, choose, sheet, closeSheet, toast, pic, panel, row, state, busy, later, calm, obj, openGuide, bridge, workPic, sealPic, sealOf, sealName} = H;
  const KO = ["레몬 공방","레몬 인장을 정하고 나만의 작품을 만들어 이웃과 나눠요.","만들기","둘러보기","순위·공모","창고 레벨 %lld부터 레몬 공방이 열려요.","무엇을 만들까요?","모양 고르기","색 고르기","나무","친구","소품","창고 옆 뜰에 심겨요","띠를 돌아다녀요","꾸미기 자리에 놓여요","내 작품 %lld / %lld","만들던 것","후보 %lld: %@","비슷한 것 더 보기","새로 섞기","주제","색 묶음 %lld: %@","이름","꾸밈말 바꾸기","뜰에 심기","띠에 풀어 주기","띠에 놓기","뜰에 심었어요.","띠에 풀어 줬어요.","띠에 놓았어요.","띠에 있어요","모두에게 보여 주기","친구에게 보내기…","내 작품 칸이 가득 찼어요. 하나를 바꿀까요?","고른 작품은 지워지고 그 자리에 지금 작품이 들어가요.","‘%@’ 대신 두기","이어 만들기","내 작품","공개 %lld / %lld","아직 내 작품이 없어요. 위에서 만들어 띠에 두면 여기에 모여요.","공개","이 작품을 지울까요?","지운 칸은 빈 칸이 되고, 공개했다면 둘러보기에서도 내려가요.","지우기…","지우기","모두에게 보여 줘요. 둘러보기에 나와요.","받은 작품","이웃이 작품을 보내 주면 여기에 놓여요.","내리기","%@ 을(를) 띠에서 내릴까요? 다시 받으려면 이웃이 또 보내야 해요.","차단…","이 과수원을 차단할까요?","이 과수원의 글·작품·진열이 서로 보이지 않아요. 설정에서 풀 수 있어요.","차단","차단했어요. 그 과수원에서 받은 작품도 띠에서 내려요.","교배","뜰의 나무 작품 둘이 %lld일 함께 있으면 교배 작품을 받을 수 있어요.","보관함 %lld/%lld · 확률 없이 두 부모로 정해져요.","받기","심기","교배 작품 · 보관함","%@ 작품을 받았어요. 보관함에서 심어 주세요.","%@ 을(를) 심었어요.","%@ 자리에 바꿔 심기","친구에게 보내기","이웃에게","오늘 %lld번 더","오늘은 다 보냈어요","보냈어요. 이웃이 다음에 맞출 때 띠에 놓여요.","아직 이웃이 없어요. 이웃이 아니어도 아래 링크로 보낼 수 있어요.","링크로 보내기","메신저에 붙여 넣으면 친구가 웹에서 작품을 보고, Lemon Desk에서 열면 바로 띠에 둘 수 있어요.","링크 복사","링크를 복사했어요. 메신저에 붙여 넣어 보내 주세요.","복사하지 못했어요.","그 이웃 띠는 이 작업대 작품 자리가 가득 찼어요.","먼저 레몬 인장을 정해요","인장은 이 과수원의 서명이에요. 보내는 작품에 찍혀서 누가 만들었는지 알려 줘요. 한 번만 정하면 돼요.","인장 만들기…","레몬 인장 만들기","내 서명이에요","이름 대신 내 과수원을 알려 주는 작은 레몬 단면 무늬예요.","곳곳에 보여요","띠의 깃발, 이웃에게 보낸 묘목, 설계도, 마을 순위와 게시판에 보여요.","바꿀 수 없어요","한 번 정하면 다시 고를 수 없어요. 천천히 골라 주세요.","남과 겹치지 않아요","이미 있는 인장과 너무 비슷하면 정할 수 없어요. 그때는 추천 인장을 보여 드려요.","띠 크기","아는 인장과 너무 비슷해요.","비슷한 인장이 있는지 알아보는 중…","쓸 수 있는 인장이에요.","비슷한 인장이 이미 있어요. 추천 인장을 골라 보세요.","서버에 닿지 못했어요. 정할 때 다시 알아봐요.","추천 인장","과육 칸(위에서 시계 방향)","비움","채움","점","줄무늬","%lld번 칸 %@","색","가운데 심","껍질 테두리","이 인장으로 정할게요","인장은 한 번 정하면 바꿀 수 없어요. %@ 인장으로 정할까요?","정말 이 인장으로 정할게요? 띠·묘목·설계도·순위에 계속 보여요.","%@ 인장을 정했어요.","내 레몬 인장","내 깃발·보낸 작품·순위에 보여요. 바꿀 수 없어요.","금빛 테두리","은빛 테두리","동빛 테두리","취소","널리 퍼진","새로 나온","사랑받는","이어 만든","%@ 공개 작품","심긴 과수원 %lld · 스탬프 %lld · 이어 만든 %lld","내 띠에 두기","내 띠에 두었어요. 받은 작품에서 볼 수 있어요.","스탬프","탐나요","예뻐요","웃겨요","대단해요","스탬프를 찍었어요.","신고","%@ 을(를) 신고할까요? 서로 다른 세 사람이 신고하면 숨겨져요.","신고했어요. 알려 줘서 고마워요.","아직 공개된 작품이 없어요.","한 작품에 하루 한 번 스탬프를 찍을 수 있어요.","더 보기","불러오는 중…","서버에 닿지 못했어요. 잠시 뒤에 다시 해 보세요.","%@ 더 보기","마을","나와 이웃이 이번 주 서로 심어 준 묘목","마을 목표를 이뤘어요. 띠에 마을 깃발이 섰어요.","목표를 이루면 모두의 띠에 마을 깃발이 서요.","받은 순위 깃발","이번 주 순위 %@","가장 널리 퍼진 작품","이번 주 첫 계보","가장 사랑받은 작품","좋은 이웃","아직 없어요","내 자리 %lld위","내 자리 —","이번 주 순위가 닫혔어요.","1위 작품은 다음 주에 구경 수레를 타고 모두의 띠를 지나가요.","주간 공모","이번 주 주제","새 열매 모양","새 띠 손님 동물","새 일꾼 옷","새 연출 성질","%@ · 스탬프 %lld · 심긴 과수원 %lld","공개한 작품이 있어야 응모할 수 있어요.","낼 작품","응모 종류","뽑히면 정식 그림으로 쓰는 데 동의해요(제안자 인장으로 알려요)","응모하기","응모했어요. 다시 내면 바뀌어요.","참여 약관","한 주에 하나 낼 수 있어요. 뽑힌 작품은 다음 판에 정식으로 들어가요.","새로 고침","레몬 공방 안내","먼저 레몬 인장을 정해 주세요.","이 작업대에 빈 칸이 없어요. 창고 레벨이 오르면 칸이 늘어요.","오늘은 이미 했어요. 내일 또 할 수 있어요.","공개 작품 칸이 가득 찼어요. 다른 작품을 비공개로 바꿔 주세요.","자리가 가득 찼어요.","아직 교배 작품을 받을 수 없어요.","그 작품을 찾지 못했어요.","창고 레벨 %lld부터 인장을 정할 수 있어요.","작품 값이 올바르지 않아요.","이 이웃은 이미 그 작품을 받았어요.","숨겨진 작품이에요.","내 작품이에요.","공개한 작품만 낼 수 있어요.","인터넷에 연결되어 있지 않아요.","내 과수원은 차단할 수 없어요.","찾지 못했어요. 목록을 새로 고쳐 주세요.","다음: 레몬 공방(창고 레벨 %lld)","작업대에서 나만의 나무·친구·소품을 만들어 띠에 둬요.","다른 과수원의 공개 작품을 보고 스탬프를 찍어요.","이번 주 마을 순위와 공모를 봐요.","닫기","품종대","친구대","소품대","아무거나","바닷가풍","겨울","로봇","과자","목장","노을","숲속"];
  const TR = {"en":["Lemon Workshop","Pick your lemon seal, make your own works, and share them with neighbors.","Make","Browse","Rankings & Contest","The Lemon Workshop opens at crate level %lld.","What Will You Make?","Pick a Shape","Pick Colors","Trees","Friends","Props","Planted in the garden by the crate","Wanders along the strip","Sits in a decor spot","My works %lld / %lld","Work in progress","Option %lld: %@","More like this","Shuffle again","Theme","Color set %lld: %@","Name","Change the Adjective","Plant in the Garden","Let It Roam the Strip","Place on strip","Planted in the garden.","It's roaming the strip now.","Placed on the strip.","On the strip","Show Everyone","Send to a Friend…","Your work spots are full. Replace one?","The one you pick is deleted and this work takes its place.","Replace ‘%@’","Remix","My Works","Public %lld / %lld","No works yet. Make one above and put it on your strip, and it gathers here.","Public","Delete this work?","The slot becomes empty, and if the work was public it leaves Browse too.","Delete…","Remove","Now shown to everyone. It appears in Browse.","Received works","Works your neighbors send will show up here.","Take Down","Take %@ off your strip? A neighbor would have to send it again.","Block…","Block this orchard?","You and this orchard won't see each other's posts, works or listings. You can unblock in Settings.","Block","Blocked. Works you received from that orchard come off your strip too.","Cross-breeding","When two tree works share your garden for %lld days, you get a cross.","Storage %lld/%lld · no luck involved: the two parents decide.","Take","Plant","Cross · in storage","You got %@. Plant it from storage.","Planted %@.","Replace %@","Send to a Friend","To a Neighbor","%lld more today","All sent for today","Sent. It'll show up on their strip the next time they sync.","No neighbors yet. You can still send it with the link below.","Send a Link","Paste it into a chat. Your friend sees the work on the web, and opening it in Lemon Desk puts it right on their strip.","Copy Link","Link copied. Paste it into a chat to send it.","Couldn't copy.","That neighbor's strip has no room left for works from this bench.","Choose your Lemon Seal first","A seal is this orchard's signature. It's stamped on works you send so friends know who made them. You only choose it once.","Make a Seal…","Make a Lemon Seal","It's your signature","A small lemon-slice pattern that stands for your orchard instead of a name.","It shows up everywhere","It appears on your strip flag, saplings you send, designs, village rankings and the board.","It can't be changed","Once chosen you can't pick again, so take your time.","No one else has it","If it's too close to an existing seal you can't use it, and we'll suggest others.","Strip size","Too close to a seal you know.","Checking for similar seals…","This seal is available.","A similar seal already exists. Try one of the suggested seals.","Couldn't reach the server. We'll check again when you confirm.","Suggested seals","Segments (clockwise from the top)","Empty","Filled","Dots","Stripes","Segment %lld: %@","Color","Center","Rim","Use This Seal","A seal can't be changed once chosen. Use %@?","Really use this seal? It will keep showing on your strip, saplings, designs and rankings.","Your seal is now %@.","My Lemon Seal","Shown on your flag, sent works and rankings. It can't be changed.","Gold rim","Silver rim","Bronze rim","Cancel","Most Spread","Newest","Most Loved","Remixed","Public %@ Works","In %lld orchards · %lld stamps · %lld remixes","Put on My Strip","It's on your strip. You'll find it under Received works.","Stamp","Want it","Pretty","Funny","Amazing","Stamped.","Report","Report %@? It's hidden once three different people report it.","Reported. Thanks for letting us know.","No public works yet.","You can stamp each work once a day.","Show More","Loading…","Couldn't reach the server. Try again in a moment.","More for %@","Town","Saplings you and your neighbors planted for each other this week","Village goal reached. A village flag now stands on your strip.","Reach the goal and everyone gets a village flag on their strip.","Ranking flags","This Week's Rankings %@","Most Spread Work","First New Line This Week","Most Loved Work","Good Neighbor","None yet","You: #%lld","You: —","This week's rankings are closed.","Next week the top work rides the Show Cart across everyone's strip.","Weekly Contest","This week's theme","New fruit shape","New strip visitor animal","New worker outfit","New effect trait","%@ · %lld stamps · planted in %lld orchards","You need a public work to enter.","Work to Enter","Entry type","If picked, I agree it can become official art (credited with my seal)","Enter","Entered. Entering again replaces it.","Entry terms","One entry per week. Picked works join the game in the next version.","Refresh","Lemon Workshop Guide","Choose your Lemon Seal first.","No free slots on this bench. More open as your crate levels up.","Already done today. You can do it again tomorrow.","Your public slots are full. Make another work private first.","There's no room left.","No cross is ready yet.","Couldn't find that work.","You can choose a seal from crate level %lld.","That work isn't valid.","This neighbor already has that work.","This work is hidden.","That's your own work.","Only public works can be entered.","You're not connected to the internet.","You can't block your own orchard.","Couldn't find it. Please refresh the list.","Next: Lemon Workshop at crate level %lld","Make your own trees, friends and trinkets at the benches and put them on your strip.","See other orchards' public works and stamp them.","See this week's village rankings and contest.","Close","Tree bench","Friend bench","Trinket bench","Anything","Seaside","Winter","Robot","Sweets","Ranch","Sunset","Woodland"],"ja":["レモン工房","レモンはんこを決めて自分だけの作品を作り、ご近所さんと分けあいます。","作る","見て回る","ランキング・コンテスト","倉庫レベル%lldからレモン工房が開きます。","何を作りますか?","形を選ぶ","色を選ぶ","木","なかま","小物","倉庫のそばの庭に植えられます","帯の上をうろうろします","デコの場所に置かれます","わたしの作品 %lld / %lld","作りかけ","候補 %lld: %@","似たものをもっと見る","新しく混ぜる","テーマ","カラーセット %lld: %@","名前","かざり言葉を変える","庭に植える","帯に放す","帯に置く","庭に植えました。","帯に放しました。","帯に置きました。","帯にいます","みんなに公開","友だちに送る…","作品の枠がいっぱいです。ひとつ入れ替えますか?","選んだ作品は消え、その場所にいまの作品が入ります。","「%@」の代わりに置く","アレンジ","わたしの作品","公開 %lld / %lld","まだ作品がありません。上で作って帯に置くと、ここに集まります。","公開","この作品を削除しますか?","削除した枠は空きになり、公開していたなら「見て回る」からも外れます。","削除…","削除","みんなに公開しました。「見て回る」に表示されます。","もらった作品","ご近所さんが作品を送ってくれると、ここに置かれます。","取り下げる","%@を帯から下ろしますか?もう一度もらうには、ご近所さんにまた送ってもらう必要があります。","ブロック…","この果樹園をブロックしますか?","この果樹園とは、投稿・作品・出品がおたがいに見えなくなります。設定で解除できます。","ブロック","ブロックしました。その果樹園からもらった作品も帯から下ろします。","かけ合わせ","庭の木の作品2つが%lld日一緒にいると、かけ合わせの作品を受け取れます。","保管箱 %lld/%lld · 確率なしで、2つの親で決まります。","受け取る","植える","かけ合わせの作品 · 保管箱","%@の作品を受け取りました。保管箱から植えてください。","%@を植えました。","%@の場所に植え替え","友だちに送る","ご近所さんへ","今日あと%lld回","今日はすべて送りました","送りました。ご近所さんが次に同期したとき帯に置かれます。","まだご近所さんがいません。ご近所さんでなくても、下のリンクで送れます。","リンクで送る","メッセンジャーに貼りつけると、友だちはWebで作品を見られ、Lemon Deskで開けばすぐ帯に置けます。","リンクをコピー","リンクをコピーしました。メッセンジャーに貼りつけて送ってください。","コピーできませんでした。","そのご近所さんの帯は、この作業台の作品を置く場所がいっぱいです。","先にレモンはんこを決めます","はんこはこの果樹園のサインです。送る作品に押されて、誰が作ったかを伝えます。決めるのは一度だけです。","はんこを作る…","レモンはんこを作る","あなたのサインです","名前の代わりに自分の果樹園を知らせる、小さなレモンの断面の模様です。","あちこちに表示されます","帯の旗、ご近所さんに送った苗木、設計図、村のランキングと掲示板に表示されます。","変えられません","一度決めると選び直せません。ゆっくり選んでください。","ほかの人とかぶりません","すでにあるはんことよく似すぎていると決められません。そのときはおすすめのはんこをお見せします。","帯の大きさ","知っているはんことよく似すぎています。","似たはんこがないか確認中…","使えるはんこです。","似たはんこがすでにあります。おすすめのはんこから選んでみてください。","サーバーにつながりませんでした。決めるときにもう一度確認します。","おすすめのはんこ","果肉マス(上から時計回り)","空","塗り","点","しま模様","%lld番のマス %@","色","中心","皮のふち","このはんこに決めます","はんこは一度決めると変えられません。%@に決めますか?","本当にこのはんこに決めますか?帯・苗木・設計図・ランキングにずっと表示されます。","はんこを%@に決めました。","わたしのレモンはんこ","自分の旗・送った作品・ランキングに表示されます。変えられません。","金色のふち","銀色のふち","銅色のふち","キャンセル","よく広まった","新着","愛される","アレンジ","%@の公開作品","植えられた果樹園 %lld · スタンプ %lld · アレンジ %lld","自分の帯に置く","自分の帯に置きました。もらった作品で見られます。","スタンプ","ほしい","かわいい","おもしろい","すごい","スタンプを押しました。","通報","%@を通報しますか?ちがう3人が通報すると非表示になります。","通報しました。お知らせありがとうございます。","公開された作品はまだありません。","1つの作品に1日1回スタンプを押せます。","もっと見る","読み込み中…","サーバーにつながりませんでした。しばらくしてからもう一度お試しください。","%@をもっと見る","村","今週あなたとご近所さんがおたがいに植えた苗木","村の目標を達成しました。帯に村の旗が立ちました。","目標を達成すると、みんなの帯に村の旗が立ちます。","もらったランキングの旗","今週のランキング %@","いちばん広まった作品","今週はじめての系統","いちばん愛された作品","よいご近所さん","まだありません","わたし %lld位","わたし —","今週のランキングは締め切りました。","1位の作品は、次の週に見物ワゴンに乗ってみんなの帯を通ります。","週間コンテスト","今週のテーマ","新しい実の形","新しい帯のお客さん動物","新しい働き手の服","新しい演出の性質","%@ · スタンプ %lld · 植えられた果樹園 %lld","応募するには公開した作品が必要です。","応募する作品","応募の種類","選ばれたら公式の絵として使うことに同意します(提案者のはんこでお知らせします)","応募する","応募しました。出し直すと入れ替わります。","参加規約","週にひとつ出せます。選ばれた作品は次の版で正式に入ります。","更新","レモン工房の案内","先にレモンはんこを決めてください。","この作業台に空き枠がありません。倉庫レベルが上がると枠が増えます。","今日はもうやりました。明日またできます。","公開作品の枠がいっぱいです。ほかの作品を非公開にしてください。","場所がいっぱいです。","かけ合わせの作品はまだ受け取れません。","その作品が見つかりませんでした。","倉庫レベル%lldからはんこを決められます。","作品の値が正しくありません。","このご近所さんはその作品をもう受け取っています。","非表示の作品です。","あなたの作品です。","公開した作品だけ出せます。","インターネットに接続されていません。","自分の果樹園はブロックできません。","見つかりませんでした。一覧を更新してください。","次: レモン工房: 倉庫レベル%lld","作業台で自分だけの木・なかま・小物を作って帯に置きます。","ほかの果樹園の公開作品を見て、スタンプを押します。","今週の村のランキングとコンテストを見ます。","閉じる","品種作業台","なかま作業台","小物作業台","なんでも","海辺ふう","冬","ロボット","お菓子","牧場","夕焼け","森の中"],"zh-Hans":["柠檬工坊","选定柠檬印章，做出你的专属作品，和邻居分享。","制作","逛逛","排行·评选","仓库等级%lld起开放柠檬工坊。","做点什么呢？","选形状","选颜色","树","朋友","小摆设","种在仓库旁的院子里","在长条上走来走去","放在装扮位置上","我的作品 %lld / %lld","做了一半的","选项 %lld：%@","更多类似的","重新打乱","主题","颜色组 %lld：%@","名字","换个形容词","种在院子里","放到长条上走走","放到长条上","种在院子里了。","它在长条上溜达了。","已放到长条上。","在长条上","给所有人看","发给朋友…","你的作品位置满了，要替换一个吗？","选中的作品会被删除，由当前作品取而代之。","替换‘%@’","接着做","我的作品","公开 %lld / %lld","还没有作品。在上面做好并放到长条上，就会收在这里。","公开","要删除这件作品吗？","删除的格子会变空，如果公开过，也会从“逛逛”中撤下。","删除…","删除","已经给所有人看了，会出现在“逛逛”里。","收到的作品","邻居送来的作品会放在这里。","撤下","要把%@从长条撤下吗？想再要的话，需要邻居重新送。","屏蔽…","要屏蔽这个果园吗？","你和这个果园将互相看不到帖子、作品和上架物品。可以在设置里解除。","屏蔽","已屏蔽。从那个果园收到的作品也会从长条撤下。","杂交","院子里两件树作品一起待%lld天，就能领到杂交作品。","保管箱 %lld/%lld · 没有随机，由两个亲本决定。","领取","种植","杂交作品 · 保管箱","收到了%@，请从保管箱种下。","种下了%@。","在%@的位置改种","发给朋友","送给邻居","今天还能%lld次","今天都送完了","已送出。邻居下次同步时会出现在他的长条上。","还没有邻居。不是邻居也可以用下面的链接发送。","用链接发送","粘贴到聊天里，朋友在网页上就能看到作品，用 Lemon Desk 打开就能直接放到长条上。","复制链接","链接已复制，粘贴到聊天里发出去吧。","没能复制。","那位邻居的长条上，这个工作台的作品位置已经满了。","先选定柠檬印章","印章是这个果园的签名，会盖在你送出的作品上，告诉大家是谁做的。只需要定一次。","制作印章…","制作柠檬印章","这是你的签名","代替名字代表你果园的小小柠檬切面花纹。","到处都能看到","会出现在长条上的旗子、送给邻居的树苗、设计图、村子排行和炫耀板上。","不能更改","一旦选定就不能再选了，请慢慢挑。","和别人不重样","和已有印章太像就不能用，那时会给你看推荐印章。","长条大小","和你认识的印章太像了。","正在检查有没有相似的印章…","这个印章可以用。","已经有相似的印章了，选一个推荐印章吧。","连不上服务器，确定时会再检查一次。","推荐印章","果肉格（从上方顺时针）","空","填满","圆点","条纹","%lld号格 %@","颜色","中间芯","果皮边框","就用这个印章","印章一旦选定就不能更改。要用%@印章吗？","真的要用这个印章吗？它会一直显示在长条、树苗、设计图和排行上。","印章已定为%@。","我的柠檬印章","会显示在你的旗子、送出的作品和排行上。不能更改。","金色边框","银色边框","铜色边框","取消","传得最广","最新","最受喜爱","接着做的","%@公开作品","在%lld个果园 · 印花%lld · 接着做%lld","放到我的长条上","已放到你的长条上，可以在收到的作品里找到。","印花","想要","好看","好笑","厉害","已盖印花。","举报","要举报%@吗？三个不同的人举报后就会隐藏。","已举报，谢谢你告诉我们。","还没有公开的作品。","每件作品每天可以盖一次印花。","查看更多","加载中…","连不上服务器，请稍后再试。","更多%@","村子","本周你和邻居互相种下的树苗","村子目标达成了，长条上立起了村旗。","达成目标后，大家的长条上都会立起村旗。","获得的排行旗","本周排行 %@","传得最广的作品","本周第一个新血统","最受喜爱的作品","好邻居","还没有","我：第%lld名","我：—","本周排行已结束。","第1名作品下周会坐着展示车经过所有人的长条。","每周评选","本周主题","新果实形状","新长条的来访动物","帮工新衣服","新特效特性","%@ · 印花%lld · 种在%lld个果园","需要有公开作品才能参赛。","参赛作品","参赛类型","如果入选，我同意它被用作正式图画（以提议者的印章署名）","参赛","已参赛。再次提交会替换。","参赛条款","每周可以提交一件。入选作品会在下个版本正式加入游戏。","刷新","柠檬工坊指南","请先选定柠檬印章。","这个工作台没有空格了。仓库等级提升后格子会增加。","今天已经做过了，明天还能再做。","公开名额满了，请先把别的作品改为不公开。","位置满了。","还不能领取杂交作品。","找不到那个作品。","仓库等级%lld起可以选定印章。","作品数据不正确。","这位邻居已经有那件作品了。","这件作品已被隐藏。","这是你自己的作品。","只有公开的作品才能提交。","没有连接网络。","不能屏蔽自己的果园。","没找到，请刷新列表。","下一步：柠檬工坊：仓库等级%lld","在工作台做出你的专属树、朋友和小摆设，放到长条上。","看看其他果园的公开作品，盖上印花。","看看本周的村子排行和评选。","关闭","品种工作台","朋友工作台","小摆设工作台","随便","海边风","冬","机器人","点心","牧场","晚霞","林间"],"zh-Hant":["檸檬工坊","選定檸檬印章，做出你的專屬作品，和鄰居分享。","製作","逛逛","排行·評選","倉庫等級%lld起開放檸檬工坊。","做點什麼呢？","選形狀","選顏色","樹","朋友","小擺設","種在倉庫旁的院子裡","在長條上走來走去","放在裝扮位置上","我的作品 %lld / %lld","做了一半的","選項 %lld：%@","更多類似的","重新打亂","主題","顏色組 %lld：%@","名字","換個形容詞","種在院子裡","放到長條上走走","放到長條上","種在院子裡了。","它在長條上溜達了。","已放到長條上。","在長條上","給所有人看","發給朋友…","你的作品位置滿了，要替換一個嗎？","選中的作品會被刪除，由當前作品取而代之。","替換「%@」","接著做","我的作品","公開 %lld / %lld","還沒有作品。在上面做好並放到長條上，就會收在這裡。","公開","要刪除這件作品嗎？","刪除的格子會變空，如果公開過，也會從「逛逛」中撤下。","刪除…","刪除","已經給所有人看了，會出現在「逛逛」裡。","收到的作品","鄰居送來的作品會放在這裡。","撤下","要把%@從長條撤下嗎？想再要的話，需要鄰居重新送。","封鎖…","要封鎖這個果園嗎？","你和這個果園將互相看不到貼文、作品和上架物品。可以在設定裡解除。","封鎖","已封鎖。從那個果園收到的作品也會從長條撤下。","雜交","院子裡兩件樹作品一起待%lld天，就能領到雜交作品。","保管箱 %lld/%lld · 沒有隨機，由兩個親本決定。","領取","種植","雜交作品 · 保管箱","收到了%@，請從保管箱種下。","種下了%@。","在%@的位置改種","發給朋友","送給鄰居","今天還能%lld次","今天都送完了","已送出。鄰居下次同步時會出現在他的長條上。","還沒有鄰居。不是鄰居也可以用下面的連結傳送。","用連結傳送","貼到通訊軟體裡，朋友在網頁上就能看到作品，用 Lemon Desk 開啟就能直接放到長條上。","複製連結","連結已複製，貼到通訊軟體裡傳出去吧。","沒能複製。","那位鄰居的長條上，這個工作台的作品位置已經滿了。","先選定檸檬印章","印章是這個果園的簽名，會蓋在你送出的作品上，告訴大家是誰做的。只需要定一次。","製作印章…","製作檸檬印章","這是你的簽名","代替名字代表你果園的小小檸檬切面花紋。","到處都能看到","會出現在長條上的旗子、送給鄰居的樹苗、設計圖、村子排行和炫耀看板上。","不能更改","一旦選定就不能再選了，請慢慢挑。","和別人不重樣","和已有印章太像就不能用，那時會給你看推薦印章。","長條大小","和你認識的印章太像了。","正在檢查有沒有相似的印章…","這個印章可以用。","已經有相似的印章了，選一個推薦印章吧。","連不上伺服器，確定時會再檢查一次。","推薦印章","果肉格（從上方順時針）","空","填滿","圓點","條紋","%lld號格 %@","顏色","中間芯","果皮邊框","就用這個印章","印章一旦選定就不能更改。要用%@印章嗎？","真的要用這個印章嗎？它會一直顯示在長條、樹苗、設計圖和排行上。","印章已定為%@。","我的檸檬印章","會顯示在你的旗子、送出的作品和排行上。不能更改。","金色邊框","銀色邊框","銅色邊框","取消","傳得最廣","最新","最受喜愛","接著做的","%@公開作品","在%lld個果園 · 戳章%lld · 接著做%lld","放到我的長條上","已放到你的長條上，可以在收到的作品裡找到。","戳章","想要","好看","好笑","厲害","已蓋戳章。","檢舉","要檢舉%@嗎？三個不同的人檢舉後就會隱藏。","已檢舉，謝謝你告訴我們。","還沒有公開的作品。","每件作品每天可以蓋一次戳章。","查看更多","載入中…","連不上伺服器，請稍後再試。","更多%@","村子","本週你和鄰居互相種下的樹苗","村子目標達成了，長條上立起了村旗。","達成目標後，大家的長條上都會立起村旗。","獲得的排行旗","本週排行 %@","傳得最廣的作品","本週第一個新血統","最受喜愛的作品","好鄰居","還沒有","我：第%lld名","我：—","本週排行已結束。","第1名作品下週會坐著展示車經過所有人的長條。","每週評選","本週主題","新果實形狀","新長條的來訪動物","幫工新衣服","新特效特性","%@ · 戳章%lld · 種在%lld個果園","需要有公開作品才能參賽。","參賽作品","參賽類型","如果入選，我同意它被用作正式圖畫（以提議者的印章署名）","參賽","已參賽。再次提交會替換。","參賽條款","每週可以提交一件。入選作品會在下個版本正式加入遊戲。","重新整理","檸檬工坊指南","請先選定檸檬印章。","這個工作台沒有空格了。倉庫等級提升後格子會增加。","今天已經做過了，明天還能再做。","公開名額滿了，請先把別的作品改為不公開。","位置滿了。","還不能領取雜交作品。","找不到那個作品。","倉庫等級%lld起可以選定印章。","作品資料不正確。","這位鄰居已經有那件作品了。","這件作品已被隱藏。","這是你自己的作品。","只有公開的作品才能提交。","沒有連上網路。","不能封鎖自己的果園。","沒找到，請重新整理清單。","下一步：檸檬工坊：倉庫等級%lld","在工作台做出你的專屬樹、朋友和小擺設，放到長條上。","看看其他果園的公開作品，蓋上戳章。","看看本週的村子排行和評選。","關閉","品種工作台","朋友工作台","小擺設工作台","隨便","海邊風","冬","機器人","點心","牧場","晚霞","林間"]};
  const I = Object.fromEntries(KO.map((k, i) => [k, i]));
  const num = v => typeof v === 'number' ? new Intl.NumberFormat(LANG).format(v) : String(v ?? '');
  /** 데스크톱과 같은 열쇠(한국어 원문, %lld·%@·%1$lld). 한국어의 '%@ 을(를)'은 받침에 맞춰 고른다 */
  function L(ko, ...a) {
    const t = LANG === 'ko' ? ko.replace(/%@ 을\(를\)/g, '%O') : TR[LANG]?.[I[ko]] ?? TR.en[I[ko]] ?? ko;
    let n = 0;
    return t.replace(/%(?:(\d+)\$)?(lld|ld|d|@|O)|%%/g, (m, p, k) => {
      if (m === '%%') return '%';
      const v = a[p ? p - 1 : n++];
      return k === 'O' ? obj(String(v ?? '')) : k === '@' ? String(v ?? '') : num(v);
    });
  }

  // 결과 알림: settle 이 lab_* 의 성공은 T.w.done, 실패 code 는 T.labWhy 에서 고른다(앱 언어)
  const PLACED = {tree: '뜰에 심었어요.', friend: '띠에 풀어 줬어요.', prop: '띠에 놓았어요.'};
  Object.assign(T.w.done, {
    lab_place: p => L(PLACED[p.what] || PLACED.tree), lab_send: () => L('보냈어요. 이웃이 다음에 맞출 때 띠에 놓여요.'),
    lab_cross: p => L('%@ 작품을 받았어요. 보관함에서 심어 주세요.', p.label), lab_cross_plant: p => L('%@ 을(를) 심었어요.', p.label),
    lab_plant: () => L('내 띠에 두었어요. 받은 작품에서 볼 수 있어요.'), lab_stamp: () => L('스탬프를 찍었어요.'), lab_report: () => L('신고했어요. 알려 줘서 고마워요.'),
    lab_block: () => L('차단했어요. 그 과수원에서 받은 작품도 띠에서 내려요.'), lab_propose: () => L('응모했어요. 다시 내면 바뀌어요.'), lab_seal: p => L('%@ 인장을 정했어요.', p.label),
  });
  const WHY = { // LabClient.Message·BlockMessage 와 같은 code → 문구
    no_seal: '먼저 레몬 인장을 정해 주세요.', no_slot: '이 작업대에 빈 칸이 없어요. 창고 레벨이 오르면 칸이 늘어요.', done_today: '오늘은 이미 했어요. 내일 또 할 수 있어요.',
    taken_today: '오늘은 이미 했어요. 내일 또 할 수 있어요.', public_full: '공개 작품 칸이 가득 찼어요. 다른 작품을 비공개로 바꿔 주세요.',
    over_limit: '공개 작품 칸이 가득 찼어요. 다른 작품을 비공개로 바꿔 주세요.', full: '자리가 가득 찼어요.', not_ready: '아직 교배 작품을 받을 수 없어요.',
    not_found: '그 작품을 찾지 못했어요.', taken: '비슷한 인장이 이미 있어요. 추천 인장을 골라 보세요.', close: '비슷한 인장이 이미 있어요. 추천 인장을 골라 보세요.',
    bad_args: '작품 값이 올바르지 않아요.', bad_work: '작품 값이 올바르지 않아요.', already: '이 이웃은 이미 그 작품을 받았어요.', hidden: '숨겨진 작품이에요.',
    self: '내 작품이에요.', not_public: '공개한 작품만 낼 수 있어요.', offline: '인터넷에 연결되어 있지 않아요.', no_farm: '서버에 닿지 못했어요. 잠시 뒤에 다시 해 보세요.',
    network: '서버에 닿지 못했어요. 잠시 뒤에 다시 해 보세요.', server: '서버에 닿지 못했어요. 잠시 뒤에 다시 해 보세요.',
  };
  for (const [k, v] of Object.entries(WHY)) T.labWhy[k] = L(v);
  T.labWhy.level = L('창고 레벨 %lld부터 인장을 정할 수 있어요.', 10);

  // 일·중 작품 이름: 맥 Workshop.nameOf(english, loc["words"]) 와 같은 짜임. 한·영은 엔진 nameOf 그대로
  const CJK = LANG === 'ja' || LANG === 'zh-Hans' || LANG === 'zh-Hant';
  let words = null;
  if (CJK) fetch(`ws-words/parts-${LANG}.json${V}`).then(r => r.json()).then(j => { words = j.words || {}; draw(); }).catch(() => {});
  function title(w) {
    const K = window.WorkshopCore;
    if (!K) return '…';
    if (!CJK || !words) return K.nameOf(w, LANG === 'ko' ? 'ko' : 'en');
    const n = Array.isArray(w.n) && w.n.length === 3 && w.n.every(x => x >= 0 && x <= 999) ? w.n : K.nameWords(w), tree = w.b === 'tree';
    const wd = (t, i) => t[i] ? words[t[i][0]] ?? t[i][1] : '';
    const adj = wd(K.NAME_ADJ, n[0]), color = wd(K.NAME_COLOR, n[1]), noun = wd(K.NAME_NOUN, n[2]), tail = wd([K.NAME_BENCH[w.b] || K.NAME_BENCH.prop], 0);
    if (LANG === 'ja') return adj + (color ? color + 'の' : '') + (tree ? (noun ? noun + 'の' + tail : tail) : noun || tail);
    return adj + color + (tree ? (noun.endsWith(tail) ? noun : noun + tail) : noun || tail);
  }

  // ── 작은 조각
  const BENCHES = ['tree', 'friend', 'prop'];
  const BENCH = {tree: '나무', friend: '친구', prop: '소품'}, WHERE = {tree: '창고 옆 뜰에 심겨요', friend: '띠를 돌아다녀요', prop: '꾸미기 자리에 놓여요'};
  const BENCH_DESK = {tree: '품종대', friend: '친구대', prop: '소품대'}; // 받은 작품의 작업대 이름(관리 창 BenchName)
  const PLACE = {tree: '뜰에 심기', friend: '띠에 풀어 주기', prop: '띠에 놓기'};
  const ICON = {tree: 'lab-crown-0-0', friend: 'dog-b-walk-0', prop: 'prop-bench-0'}; // 관리 창 BenchIcon
  const SWATCH = ['#f5d03a', '#ff9a2e', '#ffbe7a', '#ff7f66', '#dc3c55', '#ff8fa0', '#6fdcbc', '#a6dc48', '#4fae5a', '#6cc2f2', '#2a9bb0', '#e4c898']; // LabArt.Swatches
  const HOUSE = {cells: [1, 1, 1, 1, 1, 1, 1, 1], color: 0, core: 3, rim: 2}; // 인장이 없을 때 자리 그림(LabArt.House)
  const desk = n => `/Sprites/${n}@2x.png`; // 데스크톱 그림 그대로(앱이 내준다)
  const hold = (id, sig, build) => keep(id, [sig, words != null, tab], build);
  const btn = (label, f, {cls = 'btn px', off = false, aria} = {}) => { const b = el('button', cls, label); b.type = 'button'; b.disabled = off || busy(); if (aria) b.ariaLabel = aria; b.onclick = () => f(b); return b; };
  const quiet = (label, f, o = {}) => btn(label, f, {cls: 'btn px y', ...o});
  const note = (t, cls = 'note') => el('p', cls, t);
  const h2 = t => el('h2', 'sec px', t);
  /** 작품 그림: 나눔 코드 → 엔진 → 보이는 곳만(index.html workPic). box 안에 정수 배에 가깝게(최대 k 배) */
  function art(share, box, k = 2) {
    const i = el('img', 'lb-art'); i.alt = '';
    workPic(share).then(r => { i.onload = () => { const z = Math.min(k, box / i.naturalWidth, box / i.naturalHeight); i.style.width = Math.round(i.naturalWidth * z) + 'px'; }; i.src = r.url; i.alt = title(r.work); }, () => i.remove());
    return i;
  }
  const named = (share, tag = 'b', cls = 'px') => { const e = el(tag, cls, '…'); workPic(share).then(r => { e.textContent = title(r.work); }, () => { e.textContent = '?'; }); return e; };
  const titleOf = async share => { try { return title((await workPic(share)).work); } catch (e) { return '?'; } };
  /** 작품 그림 공유·저장(LemonApp.share): 픽셀 그대로 정수 배로 키워 밝은 바탕에(투명 바탕은 메신저에서 검게 보인다) */
  const shareWork = async share => { try {
    const r = await workPic(share), im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = r.url; });
    const k = Math.max(1, Math.floor(480 / Math.max(im.width, im.height))), pad = 32, c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = im.width * k + pad * 2; c.height = im.height * k + pad * 2; g.fillStyle = '#FFFBF0'; g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = false; g.drawImage(im, pad, pad, im.width * k, im.height * k);
    bridge('share', c.toDataURL('image/png'), title(r.work));
  } catch (e) {} };
  const sealImg = (q, px) => { const i = el('img', 'lb-seal'); i.alt = ''; i.style.width = i.style.height = px + 'px'; sealPic(q || HOUSE).then(u => { i.src = u; }, () => i.remove()); return i; };
  const sealLine = code => { const q = sealOf({code}); const r = el('span', 'lb-sl'); if (q) r.append(sealImg(q, 18), el('span', '', sealName(q))); return r; };
  /** 고르기·확인 시트(index.html sheet): 글 + 줄 단추들. 단추 [label, f, bad?] */
  function menu(title, lines, items) {
    sheet(title, () => [...[].concat(lines || []).map(t => note(t)), (() => {
      const list = el('div', 'seg list');
      for (const [label, f, bad] of items.filter(Boolean)) { const b = el('button', bad ? 'bad' : '', label); b.type = 'button'; b.onclick = () => { closeSheet(); f(); }; list.append(b); }
      return list;
    })()]);
  }
  /** 열린 시트를 다시 그릴 때는 보던 자리를 지킨다 */
  const resheet = (t, f) => { const y = $('plots').scrollTop; sheet(t, f); $('plots').scrollTop = y; };
  const confirmQ = (title, msg, ok, f) => menu(title, msg, [[ok, f, true]]);
  const blockQ = (what, id) => confirmQ(L('이 과수원을 차단할까요?'), L('이 과수원의 글·작품·진열이 서로 보이지 않아요. 설정에서 풀 수 있어요.'), L('차단'), () => send({action: 'lab_block', what, work: id}));
  /** 붙어 다니는 칸 단추(.aseg, 고른 칸 뒤 판이 미끄러진다) */
  function aseg(opts, cur, go, label) {
    const g = el('div', 'aseg lb-seg'); g.setAttribute('role', 'tablist'); g.ariaLabel = label;
    g.style.setProperty('--n', opts.length); g.style.setProperty('--i', Math.max(0, opts.findIndex(o => o[0] === cur)));
    g.append(el('i', 'thumb'), ...opts.map(([k, t]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === cur); b.onclick = () => go(k); return b; }));
    return g;
  }
  const chips = (opts, cur, go, label) => {
    const g = el('div', 'lb-chips'); g.setAttribute('role', 'group'); g.ariaLabel = label;
    g.append(...opts.map(([k, t]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', k === cur); b.disabled = busy(); b.onclick = () => go(k); return b; }));
    return g;
  };

  // ── 화면 상태(앱이 켜져 있는 동안)
  let sheetSig = '', tab = 'make', worldBench = 'tree', worldSort = 'spread', worldAsked = '', rankAsked = false, sealSheet = null, sendTo = null;
  try { tab = localStorage.getItem('ld-lab-tab') || 'make'; } catch (e) {}
  const A = () => state()?.labApp;
  let built = false;
  function shell() {
    if (built) return; built = true;
    const box = id => { const d = el('div'); d.id = id; return d; };
    $('lab').replaceChildren(box('lab-top'), box('lab-make'), box('lab-world'), box('lab-rank'));
    $('sheet').addEventListener('close', () => { if (!$('sheet').open) { sealSheet = null; sendTo = null; } });
    const st = el('style'); st.textContent = CSS; document.head.append(st);
  }
  const go = k => {
    const was = tab; tab = k; try { localStorage.setItem('ld-lab-tab', k); } catch (e) {}
    draw();
    const t = $('lab-' + k), order = ['make', 'world', 'rank'], dir = Math.sign(order.indexOf(k) - order.indexOf(was)) || 1;
    if (!calm && was !== k) t.animate([{opacity: 0, transform: `translateX(${dir * 28}px)`}, {opacity: 1, transform: 'none'}], {duration: 260, easing: 'cubic-bezier(.2, .8, .2, 1)'});
  };

  function draw() {
    const a = A(); shell();
    if (!a) { $('lab-top').replaceChildren(panel(note(L('불러오는 중…')))); return; }
    hold('lab-top', [a.seal, a.open, a.glow, a.level], () => top(a));
    for (const k of ['make', 'world', 'rank']) $('lab-' + k).hidden = !a.open || tab !== k;
    if (!a.open) return;
    if (tab === 'make') hold('lab-make', [a.easy, a.works, a.hosted, a.cross, a.slots, a.pub, a.pubMax, a.seal], () => make(a));
    if (tab === 'world') {
      const want = worldBench + '|' + worldSort;
      if (worldAsked !== want && !busy()) { worldAsked = want; later(0, () => send({action: 'lab_world', what: worldBench, sort: worldSort})); }
      hold('lab-world', [a.world, a.seal, want, a.hosted.map(h => h.id)], () => worldPage(a));
    }
    if (tab === 'rank') {
      if (!rankAsked && !busy()) { rankAsked = true; later(0, () => send({action: 'lab_rank'})); }
      hold('lab-rank', [a.rank, a.village, a.works.filter(w => w.pub).map(w => w.id), a.seal, propose], () => rankPage(a));
    }
    const sk = JSON.stringify([a.sealCheck, a.seal, a.sends, a.works, busy()]); // 열린 시트는 그 시트가 쓰는 값이 바뀔 때만 다시
    if (sk !== sheetSig) { sheetSig = sk; sealSheet?.(); sendTo?.(); }
  }

  // ── 머리: 내 인장(없으면 자리 그림) + 공방 이름·한 줄 + (?) · 칸 [만들기 | 둘러보기 | 순위·공모]
  function top(a) {
    const q = a.seal && sealOf(a.seal), who = el('div', 'lb-who');
    who.append(el('b', 'px', L('레몬 공방')), note(q ? sealName(q) : L('레몬 인장을 정하고 나만의 작품을 만들어 이웃과 나눠요.')));
    if (q && a.glow) who.append(el('span', 'tag', L({gold: '금빛 테두리', silver: '은빛 테두리'}[a.glow] || '동빛 테두리')));
    const g = el('button', 'q px', '?'); g.type = 'button'; g.ariaLabel = L('레몬 공방 안내'); g.onclick = () => openGuide('workshop');
    const head = el('div', 'lb-head'); head.append(sealImg(q, 44), who, g);
    if (!a.open) {
      const p = panel(head, el('p', 'lb-lock num', L('다음: 레몬 공방(창고 레벨 %lld)', a.level)), note(L('창고 레벨 %lld부터 레몬 공방이 열려요.', a.level)));
      const tiles = el('div', 'lb-benches lb-dim'); tiles.append(...BENCHES.map(b => { const t = el('div', 'lb-bench'); t.append(pic(desk(ICON[b]), 'lb-icon'), el('b', '', L(BENCH[b])), el('small', '', L(WHERE[b]))); return t; }));
      return [p, tiles];
    }
    const line = {make: '작업대에서 나만의 나무·친구·소품을 만들어 띠에 둬요.', world: '다른 과수원의 공개 작품을 보고 스탬프를 찍어요.', rank: '이번 주 마을 순위와 공모를 봐요.'}[tab];
    if (!q) head.querySelector('.note').textContent = L(line);
    return [head, aseg([['make', L('만들기')], ['world', L('둘러보기')], ['rank', L('순위·공모')]], tab, go, L('레몬 공방')), q ? note(L(line), 'note lb-line') : null];
  }

  // ── 만들기(쉬운 만들기, 관리 창 LabEasy): ① 만들 것 ② 모양 ③ 색·이름 → 띠에 두기 · 내 작품 · 받은 작품 · 교배
  const step = (n, t) => { const r = el('div', 'lb-step'); r.append(el('i', 'num', String(n)), el('h2', 'px', t)); return r; };
  function make(a) {
    const e = a.easy, b = e.bench, mine = a.works.filter(w => w.b === b), full = mine.length >= (a.slots[b] || 0);
    const out = [step(1, L('무엇을 만들까요?'))];
    const tiles = el('div', 'lb-benches');
    tiles.append(...BENCHES.map(k => {
      const t = el('button', 'lb-bench'); t.type = 'button'; t.setAttribute('aria-pressed', k === b); t.disabled = busy();
      t.append(pic(desk(ICON[k]), 'lb-icon'), el('b', '', L(BENCH[k])), el('small', '', L(WHERE[k])), el('small', 'num lb-n', L('내 작품 %lld / %lld', a.works.filter(w => w.b === k).length, a.slots[k] || 0)));
      t.onclick = () => { if (k !== b) send({action: 'lab_easy', op: 'bench', what: k}); };
      return t;
    }));
    out.push(tiles, step(2, L('모양 고르기')));
    out.push(chips(e.themes.map((t, i) => [i, L(t)]), e.theme, i => send({action: 'lab_easy', op: 'theme', i}), L('주제')));
    // 작업 매트(만들던 것) + 견본판(후보 여섯)
    const mat = el('div', 'lb-mat'), big = art(e.cur, 168, 2); mat.append(big);
    if (e.par) mat.append(el('span', 'tag lb-par', L('이어 만들기')));
    const cap = el('p', 'note lb-cap'); cap.append(named(e.cur, 'b', 'lb-curname'));
    const grid = el('div', 'lb-picks');
    grid.append(...e.picks.map((sh, i) => {
      const t = el('button', 'lb-pick'); t.type = 'button'; t.setAttribute('aria-pressed', i === e.pick); t.disabled = busy();
      t.append(art(sh, 92, 1)); titleOf(sh).then(n => { t.ariaLabel = L('후보 %lld: %@', i + 1, n); });
      t.onclick = () => { if (i !== e.pick) send({action: 'lab_easy', op: 'pick', i}); };
      return t;
    }));
    out.push(mat, cap, grid, row(quiet(L('비슷한 것 더 보기'), () => send({action: 'lab_easy', op: 'more'})), quiet(L('새로 섞기'), () => send({action: 'lab_easy', op: 'shuffle'}))));
    // ③ 색 묶음 여덟 · 이름(꾸밈말)
    out.push(step(3, L('색 고르기')));
    const dots = el('div', 'lb-dots'); dots.setAttribute('role', 'group'); dots.ariaLabel = L('색 고르기');
    dots.append(...e.colors.map((cs, k) => {
      const d = el('button', 'lb-dot'); d.type = 'button'; d.setAttribute('aria-pressed', e.color === k); d.disabled = busy(); d.ariaLabel = L('색 묶음 %lld: %@', k + 1, cs.join(', '));
      d.style.background = `linear-gradient(90deg, ${cs.map((c, j) => `${c} ${j / cs.length * 100}% ${(j + 1) / cs.length * 100}%`).join(', ')})`;
      d.onclick = () => send({action: 'lab_easy', op: 'color', i: k});
      return d;
    }));
    const nm = el('div', 'lb-name'); nm.append(el('span', 'note', L('이름')), named(e.cur), btn('✎', () => adjSheet(e), {cls: 'lb-pen', aria: L('꾸밈말 바꾸기')}));
    out.push(dots, nm);
    // 띠에 두기(+ 모두에게 보여 주기 · 친구에게 보내기)
    const fin = panel();
    const place = btn(L(PLACE[b]), () => placeNow(a, big), {cls: 'btn px lb-place', off: !!e.saved || !(a.slots[b] > 0)});
    const r1 = row(place); if (e.saved) r1.append(el('span', 'lb-ok', '✓ ' + L('띠에 있어요')));
    fin.append(r1, row(quiet(L('모두에게 보여 주기'), () => share(a, big, 'publish')), quiet(L('친구에게 보내기…'), () => share(a, big, 'send'))));
    if (!e.saved && full && a.slots[b] > 0) fin.append(note(L('내 작품 칸이 가득 찼어요. 하나를 바꿀까요?')));
    out.push(fin, ...myWorks(a), ...hostedSec(a), ...crossSec(a));
    return out;
  }
  function adjSheet(e) {
    const K = window.WorkshopCore; if (!K) return;
    choose(L('꾸밈말 바꾸기'), K.NAME_ADJ.map(([ko, enw], i) => ({label: LANG === 'ko' ? ko : CJK && words ? words[ko] ?? enw : enw, value: i})), i => send({action: 'lab_easy', op: 'adj', i}));
  }
  /** 저장 + 띠에 두기(관리 창 EasySave). 칸이 차면 바꿀 작품을 고른다. 성공하면 새 작품 id */
  function placeNow(a, img, then) {
    const b = a.easy.bench, mine = a.works.filter(w => w.b === b);
    const run = async replace => {
      const from = img?.getBoundingClientRect();
      await send({action: 'lab_place', what: b, work: replace});
      const id = A()?.easy.saved;
      if (id && from) fly(img, from);
      if (id && then) then(id);
    };
    if (mine.length < (a.slots[b] || 0)) return run();
    Promise.all(mine.map(w => titleOf(w.share))).then(names =>
      menu(L('내 작품 칸이 가득 찼어요. 하나를 바꿀까요?'), L('고른 작품은 지워지고 그 자리에 지금 작품이 들어가요.'), mine.map((w, i) => [L('‘%@’ 대신 두기', names[i]), () => run(w.id)])));
  }
  /** 띠에 뒀으면 작품이 위 장면(창)으로 날아 올라간다(무엇이 어디로 갔는지) */
  function fly(img, from) {
    const dock = $('dock'); if (calm || !dock || !img.src) return;
    const to = dock.getBoundingClientRect(), c = img.cloneNode(); c.className = 'lb-fly';
    Object.assign(c.style, {left: from.left + 'px', top: from.top + 'px', width: from.width + 'px'});
    document.body.append(c);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = Math.max(to.top, 0) + to.height * .7 - (from.top + from.height / 2);
    c.animate([{transform: 'none', opacity: 1}, {transform: `translate(${dx * .5}px, ${dy * .6 - 40}px) scale(.8)`, opacity: 1, offset: .55}, {transform: `translate(${dx}px, ${dy}px) scale(.35)`, opacity: 0}],
      {duration: 720, easing: 'cubic-bezier(.3, .7, .3, 1)'}).onfinish = () => c.remove();
  }
  /** 보여 주기·보내기(관리 창 EasyShare): 인장이 없으면 인장 안내, 저장 안 했으면 저장해서 띠에 둔 뒤 */
  function share(a, img, next) {
    if (!a.seal) return sealIntro(a, L(next === 'send' ? '친구에게 보내기' : '모두에게 보여 주기'));
    const then = id => next === 'send' ? sendSheet(id) : send({action: 'lab_public', work: id, on: true});
    if (a.easy.saved) return then(a.easy.saved);
    placeNow(a, img, then);
  }

  // 내 작품(작업대 셋 모두): 카드마다 [친구에게 보내기…] + '…'(모두에게 보여 주기 · 지우기…)
  function myWorks(a) {
    const head = el('div', 'lb-h'); head.append(h2(L('내 작품')), el('span', 'note num', L('공개 %lld / %lld', a.pub, a.pubMax)));
    if (!a.works.length) return [head, panel(note(L('아직 내 작품이 없어요. 위에서 만들어 띠에 두면 여기에 모여요.')))];
    const list = el('div', 'lb-cards');
    list.append(...a.works.map(w => {
      const c = el('div', 'lb-card'), p = el('div', 'lb-pic'); p.append(art(w.share, 84, 1));
      if (w.pub) p.append(el('span', 'tag lb-pub', L('공개')));
      c.append(p, named(w.share, 'b', 'lb-t'));
      const more = btn('⋯', async () => {
        const n = await titleOf(w.share);
        menu(n, null, [[(w.pub ? '✓ ' : '') + L('모두에게 보여 주기'), () => !w.pub && !a.seal ? sealIntro(a, L('모두에게 보여 주기')) : send({action: 'lab_public', work: w.id, on: !w.pub})],
          self.LemonApp?.share && [T.feat.shareImg, () => shareWork(w.share)],
          [L('지우기…'), () => confirmQ(L('이 작품을 지울까요?'), L('지운 칸은 빈 칸이 되고, 공개했다면 둘러보기에서도 내려가요.'), L('지우기'), () => send({action: 'lab_delete', work: w.id})), true]]);
      }, {cls: 'btn px y lb-more', aria: L('%@ 더 보기', '')});
      c.append(row(quiet(L('친구에게 보내기…'), () => a.seal ? sendSheet(w.id) : sealIntro(a)), more));
      return c;
    }));
    return [head, list];
  }
  // 받은 작품(이웃·링크·둘러보기에서): 이어 만들기 · 내리기 · 차단
  function hostedSec(a) {
    const head = el('div', 'lb-h wide'); head.append(h2(L('받은 작품')), el('span', 'note num', BENCHES.map(b => `${L(BENCH_DESK[b])} ${a.hosted.filter(h => h.b === b).length}/${a.hostedMax[b]}`).join(' · ')));
    if (!a.hosted.length) return [head, panel(note(L('이웃이 작품을 보내 주면 여기에 놓여요.')))];
    return [head, ...a.hosted.map(h => {
      const info = el('div', 'lb-info'); info.append(named(h.share), note(L(BENCH_DESK[h.b])), sealLine(h.seal));
      const r = el('div', 'lb-row'); r.append(el('div', 'lb-pic sm'), info); r.firstChild.append(art(h.share, 64, 1));
      return panel(r, row(quiet(L('이어 만들기'), () => remix(h.id)), quiet(L('내리기'), async () => {
        const n = await titleOf(h.share);
        confirmQ(L('내리기'), L('%@ 을(를) 띠에서 내릴까요? 다시 받으려면 이웃이 또 보내야 해요.', n), L('내리기'), () => send({action: 'lab_unhost', work: h.id}));
      }), btn('⋯', () => menu(L('받은 작품'), null, [[L('차단…'), () => blockQ('work', h.id), true]]), {cls: 'btn px y lb-more', aria: L('%@ 더 보기', '')})));
    })];
  }
  const remix = id => { send({action: 'lab_easy', op: 'remix', work: id}).then(() => { if (tab !== 'make') go('make'); $('lab').scrollIntoView({behavior: calm ? 'auto' : 'smooth'}); }); };
  // 교배(관리 창 자세히 다듬기의 교배 칸): 함께 지낸 나무 둘 → 받기 → 보관함 → 심기(칸이 차면 바꿔 심기)
  function crossSec(a) {
    const x = a.cross, head = el('div', 'lb-h wide'); head.append(h2(L('교배')), el('span', 'note num', L('보관함 %lld/%lld · 확률 없이 두 부모로 정해져요.', x.box.length, x.max)));
    const rows = [];
    for (const p of x.ready) {
      const pair = el('div', 'lb-pair'); pair.append(art(p.sa, 48, 1), el('span', '', '×'), art(p.sb, 48, 1));
      const t = el('b', 'px', '…'); Promise.all([titleOf(p.sa), titleOf(p.sb)]).then(([m, n]) => { t.textContent = L('%@ × %@', m, n); });
      rows.push(panel(pair, t, row(act(L('받기'), async () => send({action: 'lab_cross', work: p.a, target: p.b, label: (await titleOf(p.sa)) + ' × ' + (await titleOf(p.sb))})))));
    }
    for (const c of x.box) {
      const r = el('div', 'lb-row'), pp = el('div', 'lb-pic sm'); pp.append(art(c.share, 64, 1));
      const info = el('div', 'lb-info'); info.append(named(c.share), note(L('교배 작품 · 보관함')));
      r.append(pp, info);
      rows.push(panel(r, row(act(L('심기'), async () => {
        const label = await titleOf(c.share), trees = a.works.filter(w => w.b === 'tree');
        if (trees.length < (a.slots.tree || 0)) return send({action: 'lab_cross_plant', work: c.id, label});
        const names = await Promise.all(trees.map(w => titleOf(w.share)));
        menu(L('심기'), null, trees.map((w, i) => [L('%@ 자리에 바꿔 심기', names[i]), () => send({action: 'lab_cross_plant', work: c.id, target: w.id, label})]));
      }))));
    }
    if (!rows.length) rows.push(panel(note(L('뜰의 나무 작품 둘이 %lld일 함께 있으면 교배 작품을 받을 수 있어요.', x.days))));
    return [head, ...rows];
  }

  // ── 친구에게 보내기(관리 창 SendSheet): 이웃(누르면 바로, 오늘 n번 더) + 링크로 보내기
  function sendSheet(id) {
    const sent = new Set();
    const drawIt = () => {
      const a = A(), w = a?.works.find(x => x.id === id); if (!w) { closeSheet(); return []; }
      const nbs = state().neighbors || [], left = a.sends;
      const head = el('div', 'lb-row'), pp = el('div', 'lb-pic sm'); pp.append(art(w.share, 64, 1)); head.append(pp, named(w.share));
      const list = el('div', 'seg list');
      list.append(...nbs.map(n => {
        const done = sent.has(n.id), b = el('button', '', (done ? '✓ ' : '') + H.nameOf(n)); b.type = 'button'; b.disabled = done || left <= 0 || busy();
        b.onclick = async () => { await send({action: 'lab_send', work: id, target: n.id}); if (A()?.sends < left) sent.add(n.id); if (sendTo) sendTo(); };
        return b;
      }));
      const nh = el('div', 'lb-h'); nh.append(el('b', 'px', L('이웃에게')), el('span', 'note num', left > 0 ? L('오늘 %lld번 더', left) : L('오늘은 다 보냈어요')));
      const out = [head, nh, nbs.length ? list : note(L('아직 이웃이 없어요. 이웃이 아니어도 아래 링크로 보낼 수 있어요.')), el('b', 'px lb-sub', L('링크로 보내기')),
        note(L('메신저에 붙여 넣으면 친구가 웹에서 작품을 보고, Lemon Desk에서 열면 바로 띠에 둘 수 있어요.'))];
      if (w.link) out.push(row(quiet(L('링크 복사'), async () => {
        try { await navigator.clipboard.writeText(w.link); toast(L('링크를 복사했어요. 메신저에 붙여 넣어 보내 주세요.')); } catch (e) { toast(L('복사하지 못했어요.')); }
      })));
      return out;
    };
    sheet(L('친구에게 보내기'), drawIt);
    sendTo = () => resheet(L('친구에게 보내기'), drawIt);
  }
  // 인장이 없을 때 나누려 하면(관리 창 SealSheet)
  function sealIntro(a, title = L('친구에게 보내기')) {
    sheet(title, () => [el('b', 'px', L('먼저 레몬 인장을 정해요')),
      note(L('인장은 이 과수원의 서명이에요. 보내는 작품에 찍혀서 누가 만들었는지 알려 줘요. 한 번만 정하면 돼요.')),
      row(act(L('인장 만들기…'), () => sealEditor(), {off: !a.open, need: () => true}))]);
  }

  // ── 인장 만들기(관리 창 SealEditor): 설명 → 미리보기(카드·띠 크기) → 칸·색·심·테두리 → 확인 두 번. 바꿀 때마다 0.5초 뒤 앱이 서버에 묻는다
  function sealEditor() {
    let s = {cells: [1, 1, 2, 1, 1, 1, 2, 1], color: 0, core: 1, rim: 0}, stepN = 0, timer = 0, asked = '';
    const code = () => `${s.cells.join('')}.${s.color}.${s.core}.${s.rim}`;
    const check = () => { clearTimeout(timer); asked = ''; timer = setTimeout(() => { asked = code(); send({action: 'lab_seal_check', code: asked}); }, 500); };
    const set = o => { s = {...s, ...o}; check(); redraw(); };
    const PAT = ['비움', '채움', '점', '줄무늬'];
    const EXPLAIN = [['내 서명이에요', '이름 대신 내 과수원을 알려 주는 작은 레몬 단면 무늬예요.'], ['곳곳에 보여요', '띠의 깃발, 이웃에게 보낸 묘목, 설계도, 마을 순위와 게시판에 보여요.'],
      ['바꿀 수 없어요', '한 번 정하면 다시 고를 수 없어요. 천천히 골라 주세요.'], ['남과 겹치지 않아요', '이미 있는 인장과 너무 비슷하면 정할 수 없어요. 그때는 추천 인장을 보여 드려요.']];
    const ST = {near: '아는 인장과 너무 비슷해요.', wait: '비슷한 인장이 있는지 알아보는 중…', ok: '쓸 수 있는 인장이에요.', taken: '비슷한 인장이 이미 있어요. 추천 인장을 골라 보세요.', offline: '서버에 닿지 못했어요. 정할 때 다시 알아봐요.'};
    const pickRow = (items, cls) => { const g = el('div', 'lb-opts ' + (cls || '')); g.append(...items); return g; };
    const opt = (kids, on, f, aria) => { const b = el('button', 'lb-opt'); b.type = 'button'; b.setAttribute('aria-pressed', on); b.ariaLabel = aria; b.append(...kids); b.onclick = f; return b; };
    const body = () => {
      const a = A(), q = s, sc = a?.sealCheck, mine = sc && sc.code === code() && asked === code();
      if (stepN === 1) return [note(L('인장은 한 번 정하면 바꿀 수 없어요. %@ 인장으로 정할까요?', sealName(q))), row(quiet(L('취소'), () => { stepN = 0; redraw(); }), act(L('이 인장으로 정할게요'), () => { stepN = 2; redraw(); }, {need: () => true}))];
      if (stepN === 2) return [note(L('정말 이 인장으로 정할게요? 띠·묘목·설계도·순위에 계속 보여요.')), row(quiet(L('취소'), () => { stepN = 0; redraw(); }), act(L('이 인장으로 정할게요'), async () => {
        await send({action: 'lab_seal', code: code(), label: sealName(q)});
        if (A()?.seal) { closeSheet(); return; }
        stepN = 0; asked = code(); redraw(); // 실패: 상태 줄·추천은 앱이 sealCheck 에
      }))];
      const ex = el('div', 'lb-explain'); for (const [t, l] of EXPLAIN) ex.append(el('b', '', L(t)), el('span', 'note', L(l)));
      const pv = el('div', 'lb-sealpv'), sm = el('div'); sm.append(sealImg(q, 22), el('small', 'note', L('띠 크기'))); pv.append(sealImg(q, 114), sm);
      const out = [ex, pv, el('b', 'px lb-c', sealName(q)), note(L(ST[mine ? sc.st : 'wait'] || ST.wait), 'note lb-c' + (mine && sc.st !== 'ok' && sc.st !== 'wait' ? ' why' : ''))];
      if (mine && sc.suggest?.length) out.push(el('small', 'note lb-c', L('추천 인장')), pickRow(sc.suggest.map(x => { const o = sealOf(x); return opt([sealImg(o, 40)], false, () => set({...o}), sealName(o)); }), 'lb-c'));
      out.push(el('b', 'px lb-sub', L('과육 칸(위에서 시계 방향)')), pickRow(q.cells.map((c, k) => opt([el('small', 'num', String(k + 1)), el('span', '', L(PAT[c]))], c > 0,
        () => { const cells = [...q.cells]; cells[k] = (cells[k] + 1) % 4; set({cells}); }, L('%lld번 칸 %@', k + 1, L(PAT[c])))), 'lb-cells'));
      out.push(el('b', 'px lb-sub', L('색')), pickRow(SWATCH.map((hex, k) => { const d = el('i', 'lb-sw'); d.style.background = hex; return opt([d], q.color === k, () => set({color: k}), T.words.color[k]); })));
      out.push(el('b', 'px lb-sub', L('가운데 심')), pickRow(Array.from({length: 16}, (_, k) => opt([sealImg({...q, core: k}, 34)], q.core === k, () => set({core: k}), T.words.core[k]))));
      out.push(el('b', 'px lb-sub', L('껍질 테두리')), pickRow(Array.from({length: 4}, (_, k) => opt([sealImg({...q, rim: k}, 40), el('small', '', T.words.rim[k])], q.rim === k, () => set({rim: k}), T.words.rim[k]))));
      out.push(row(act(L('이 인장으로 정할게요'), () => { stepN = 1; redraw(); }, {need: () => true}))); // 닫기는 시트의 취소
      return out;
    };
    const redraw = () => resheet(L('레몬 인장 만들기'), body);
    sheet(L('레몬 인장 만들기'), body); check();
    sealSheet = redraw;
  }

  // ── 둘러보기(관리 창 LabWorld): 작업대·정렬 → 공개 작품(내 띠에 두기 · 스탬프 · '…' 이어 만들기·신고·차단)
  const SORTS = [['spread', '널리 퍼진'], ['new', '새로 나온'], ['loved', '사랑받는'], ['remix', '이어 만든']];
  const STAMPS = [['lemon', '탐나요'], ['flower', '예뻐요'], ['laugh', '웃겨요'], ['clap', '대단해요']];
  function worldPage(a) {
    const w = a.world, here = w && w.bench === worldBench && w.sort === worldSort;
    const out = [aseg(BENCHES.map(b => [b, L(BENCH_DESK[b])]), worldBench, b => { worldBench = b; draw(); }, L('둘러보기')),
      chips(SORTS.map(([k, t]) => [k, L(t)]), worldSort, k => { worldSort = k; draw(); }, L('둘러보기'))];
    out.push(h2(L('%@ 공개 작품', L(BENCH_DESK[worldBench]))));
    if (!here) return [...out, panel(note(L('불러오는 중…')))];
    if (!w.rows.length) return [...out, panel(note(w.failed ? L('서버에 닿지 못했어요. 잠시 뒤에 다시 해 보세요.') : L('아직 공개된 작품이 없어요.')))];
    for (const x of w.rows) {
      const r = el('div', 'lb-row'), pp = el('div', 'lb-pic sm'); pp.append(art(x.share, 64, 1));
      const info = el('div', 'lb-info'); info.append(named(x.share), sealLine(x.seal), note(L('심긴 과수원 %lld · 스탬프 %lld · 이어 만든 %lld', x.spread, x.stamps, x.remixes), 'note num'));
      r.append(pp, info);
      const plant = x.held ? el('span', 'lb-ok', '✓ ' + L('띠에 있어요')) : act(L('내 띠에 두기'), {action: 'lab_plant', work: x.id}, {off: x.mine});
      const stamp = quiet(L('스탬프'), () => menu(L('스탬프'), L('한 작품에 하루 한 번 스탬프를 찍을 수 있어요.'), STAMPS.map(([k, t]) => [L(t), () => send({action: 'lab_stamp', work: x.id, stamp: k})])), {off: x.mine});
      const more = x.mine ? null : btn('⋯', async () => {
        const n = await titleOf(x.share);
        menu(n, null, [[L('이어 만들기'), () => remix(x.id)],
          [L('신고'), () => confirmQ(L('신고'), L('%@ 을(를) 신고할까요? 서로 다른 세 사람이 신고하면 숨겨져요.', n), L('신고'), () => send({action: 'lab_report', work: x.id})), true],
          [L('차단…'), () => blockQ('work', x.id), true]]);
      }, {cls: 'btn px y lb-more', aria: L('%@ 더 보기', '')});
      out.push(panel(r, row(plant, stamp, more)));
    }
    if (w.more) out.push(row(quiet(L('더 보기'), () => send({action: 'lab_world', what: worldBench, sort: worldSort, page: 1}))));
    out.push(note(L('한 작품에 하루 한 번 스탬프를 찍을 수 있어요.')));
    return out;
  }

  // ── 순위·공모(관리 창 LabRank): 마을 목표·받은 깃발 · 이번 주 부문별 1위·내 자리 · 주간 공모(응모)
  const CATS = [['spread', '가장 널리 퍼진 작품'], ['newline', '이번 주 첫 계보'], ['loved', '가장 사랑받은 작품'], ['goodneighbor', '좋은 이웃']];
  const THEMES = ['새 열매 모양', '새 띠 손님 동물', '새 일꾼 옷', '새 연출 성질'];
  let propose = {work: null, kind: 0, agree: false};
  function rankPage(a) {
    const v = a.village, R = a.rank, my = a.seal?.code;
    const vb = el('div', 'bar'), vi = el('i'); vi.style.width = Math.min(100, 100 * (v.planted || 0) / Math.max(1, v.goal)) + '%'; vb.append(vi);
    const flags = el('div', 'lb-flags'); [['gold', 0], ['silver', 1], ['bronze', 2]].forEach(([k, i]) => { const f = el('div'); f.append(pic(desk(`prop-rankflag-${k}-0`)), el('small', 'num', `× ${v.flags[i] || 0}`)); flags.append(f); });
    const out = [h2(L('마을')), panel(note(L('나와 이웃이 이번 주 서로 심어 준 묘목')), el('b', 'num', `${num(v.planted)} / ${num(v.goal)}`), vb,
      v.done && (() => { const r = el('div', 'lb-row'); r.append(pic(desk('prop-villageflag-0')), el('span', '', L('마을 목표를 이뤘어요. 띠에 마을 깃발이 섰어요.'))); return r; })(),
      el('small', 'note', L('받은 순위 깃발')), flags, note(L('목표를 이루면 모두의 띠에 마을 깃발이 서요.')))];
    out.push(h2(L('이번 주 순위 %@', R?.week || '')));
    if (!R) out.push(panel(note(L('불러오는 중…'))));
    else if (!R.ok) out.push(panel(note(L('서버에 닿지 못했어요. 잠시 뒤에 다시 해 보세요.'))));
    else for (const [k, t] of CATS) {
      const c = R.cats[k], r = el('div', 'lb-row'), pp = el('div', 'lb-pic sm'), info = el('div', 'lb-info');
      pp.append(c?.share ? art(c.share, 56, 1) : sealImg(sealOf({code: c?.seal}), 40));
      info.append(el('b', 'px', L(t)));
      if (!c) info.append(note(L('아직 없어요')));
      else { if (c.share) info.append(named(c.share, 'span', '')); if (c.seal) info.append(sealLine(c.seal)); }
      info.append(note(R.mine?.[k] ? L('내 자리 %lld위', R.mine[k]) : L('내 자리 —'), 'note num'));
      r.append(pp, info);
      const id = c?.id || c?.seal;
      if (c && id && c.seal !== my) r.append(btn('⋯', () => menu(L(t), null, [[L('차단…'), () => blockQ(c.id ? 'work' : 'seal', id), true]]), {cls: 'btn px y lb-more', aria: L('%@ 더 보기', L(t))}));
      out.push(panel(r));
    }
    if (R?.ok) out.push(note(R.final ? L('이번 주 순위가 닫혔어요.') : L('1위 작품은 다음 주에 구경 수레를 타고 모두의 띠를 지나가요.')));
    // 주간 공모
    out.push(h2(L('주간 공모')));
    const C = R?.contest, cp = panel();
    if (!R) cp.append(note(L('불러오는 중…')));
    else if (!C) cp.append(note(L('서버에 닿지 못했어요. 잠시 뒤에 다시 해 보세요.')));
    else {
      cp.append(el('small', 'note', L('이번 주 주제')), el('b', 'px', L(THEMES[C.theme] || THEMES[0])));
      for (const e of C.entries) {
        const r = el('div', 'lb-row'), pp = el('div', 'lb-pic sm'), info = el('div', 'lb-info'); pp.append(art(e.share, 48, 1));
        info.append(named(e.share), sealLine(e.seal), note(L('%@ · 스탬프 %lld · 심긴 과수원 %lld', L(THEMES[e.kind] || THEMES[0]), e.stamps || 0, e.spread || 0), 'note num'));
        r.append(pp, info);
        if (e.seal !== my) r.append(btn('⋯', () => menu(L('주간 공모'), null, [[L('차단…'), () => blockQ('work', e.id), true]]), {cls: 'btn px y lb-more', aria: L('%@ 더 보기', '')}));
        cp.append(r);
      }
    }
    const pubs = a.works.filter(w => w.pub);
    if (!pubs.length) cp.append(note(L('공개한 작품이 있어야 응모할 수 있어요.')));
    else {
      if (!pubs.some(w => w.id === propose.work)) propose.work = pubs[0].id;
      const cur = pubs.find(w => w.id === propose.work);
      const pickW = quiet('', async () => { const names = await Promise.all(pubs.map(w => titleOf(w.share))); choose(L('낼 작품'), pubs.map((w, i) => ({label: names[i], value: w.id})), id => { propose.work = id; redrawRank(); }); });
      pickW.replaceChildren(el('small', 'note', L('낼 작품') + ' '), named(cur.share, 'span', ''));
      const pickK = quiet('', () => choose(L('응모 종류'), THEMES.map((t, i) => ({label: L(t), value: i})), k => { propose.kind = k; redrawRank(); }));
      pickK.replaceChildren(el('small', 'note', L('응모 종류') + ' '), el('span', '', L(THEMES[propose.kind])));
      const ag = el('label', 'lb-agree'), cb = el('input'); cb.type = 'checkbox'; cb.checked = propose.agree; cb.onchange = () => { propose.agree = cb.checked; redrawRank(); };
      ag.append(cb, el('span', '', L('뽑히면 정식 그림으로 쓰는 데 동의해요(제안자 인장으로 알려요)')));
      const terms = el('button', 'lb-link', L('참여 약관')); terms.type = 'button'; terms.onclick = () => bridge('openUrl', 'https://lemongrove.club/lemondesk/terms.html');
      cp.append(row(pickW), row(pickK), ag, terms, row(act(L('응모하기'), () => send({action: 'lab_propose', work: propose.work, n: propose.kind}).then(() => { propose.agree = false; }), {off: !propose.agree})));
    }
    out.push(cp, note(L('한 주에 하나 낼 수 있어요. 뽑힌 작품은 다음 판에 정식으로 들어가요.')), row(quiet(L('새로 고침'), () => send({action: 'lab_rank'}))));
    return out;
  }
  const redrawRank = () => draw();

  const CSS = `
.app #lab .lb-head { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; gap: 12px; align-items: center; margin: 14px 4px 2px; }
.app #lab .lb-head .lb-who > b { font-size: 19px; display: block; }
.app #lab .lb-head .note { margin: 2px 0 0; font-size: 13.5px; line-height: 1.35; }
.app #lab .lb-head .tag { display: inline-block; margin-top: 4px; font-size: 12px; }
.app #lab .lb-line { margin: 6px 4px 0; font-size: 13.5px; }
.app #lab .lb-seal, .app #lab .lb-art, .app #lab .lb-icon, .app dialog .lb-seal, .app dialog .lb-art, .app #lab .lb-flags img, .app #lab .lb-row > img { image-rendering: pixelated; }
.app #lab .lb-seg { margin-top: 12px; }
.app #lab .lb-lock { margin: 12px 0 2px; font-weight: 650; }
.app #lab > div > .note { margin: 10px 4px; }
.app #lab .lb-step { display: flex; align-items: center; gap: 10px; margin: 24px 4px 10px; }
.app #lab .lb-step i { flex: none; width: 26px; height: 26px; border-radius: 50%; background: var(--a-leaf); color: #fff; font: 700 14px/26px system-ui, sans-serif; text-align: center; font-style: normal; }
.app #lab .lb-step h2 { margin: 0; font-size: 18px; font-weight: 700; color: var(--a-ink); }
/* 견본 서랍: 만들 것 셋 */
.app #lab .lb-benches { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.app #lab .lb-bench { display: flex; flex-direction: column; align-items: center; gap: 3px; min-height: 132px; padding: 10px 6px 9px; border: 0; border-radius: 16px; background: var(--a-card);
  color: var(--a-ink); box-shadow: var(--a-shadow); font: inherit; text-align: center; cursor: pointer; touch-action: manipulation; transition: transform .14s var(--a-ease), box-shadow .18s var(--a-ease); }
.app #lab .lb-bench .lb-icon { height: 52px; width: auto; margin-bottom: 4px; transition: transform .26s var(--a-ease); }
.app #lab .lb-bench b { font-size: 15px; }
.app #lab .lb-bench small { font-size: 11.5px; line-height: 1.3; color: var(--a-soft); text-wrap: balance; }
.app #lab .lb-bench .lb-n { margin-top: auto; font-size: 11px; }
.app #lab .lb-bench[aria-pressed="true"] { box-shadow: inset 0 0 0 2px var(--a-leaf), var(--a-shadow); background: var(--a-tone); }
.app #lab .lb-bench[aria-pressed="true"] .lb-icon { transform: translateY(-3px); }
.app #lab .lb-bench:active:not(:disabled) { transform: scale(.97); }
.app #lab .lb-dim .lb-bench { opacity: .55; filter: saturate(.4); }
/* 주제 칩 */
.app #lab .lb-chips { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin: 0 -12px 10px; padding: 2px 12px; }
.app #lab .lb-chips::-webkit-scrollbar { display: none; }
.app #lab .lb-chips button { flex: none; min-height: 40px; padding: 4px 14px; border: 0; border-radius: 999px; background: var(--a-fill); color: var(--a-ink); font: 600 14px/1.2 system-ui, sans-serif; cursor: pointer;
  transition: background-color .18s var(--a-ease); }
.app #lab .lb-chips button[aria-pressed="true"] { background: var(--a-tone); color: var(--a-leaf-ink); box-shadow: inset 0 0 0 1.5px var(--a-leaf); }
/* 작업 매트: 지금 작품(체크무늬 판 = 투명) */
.app #lab .lb-mat { position: relative; display: grid; place-items: end center; height: 196px; padding-bottom: 14px; border-radius: 18px; box-shadow: var(--a-shadow);
  background: repeating-conic-gradient(var(--a-fill) 0 25%, transparent 0 50%) 0 0 / 16px 16px, var(--a-card); }
.app #lab .lb-mat .lb-art { animation: lb-in .28s var(--a-ease); }
.app #lab .lb-par { position: absolute; top: 10px; left: 10px; font-size: 12px; }
@keyframes lb-in { from { opacity: 0; transform: translateY(6px) scale(.94); } }
.app #lab .lb-cap { margin: 8px 4px 10px; text-align: center; }
.app #lab .lb-curname { font-size: 15px; color: var(--a-ink); }
/* 견본판: 후보 여섯 */
.app #lab .lb-picks { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-bottom: 8px; }
.app #lab .lb-pick { position: relative; display: grid; place-items: end center; height: 104px; padding: 6px 4px 8px; border: 0; border-radius: 14px; background: var(--a-card); box-shadow: var(--a-shadow);
  cursor: pointer; touch-action: manipulation; transition: transform .14s var(--a-ease); overflow: hidden; }
.app #lab .lb-pick:active:not(:disabled) { transform: scale(.95); }
.app #lab .lb-pick[aria-pressed="true"] { box-shadow: inset 0 0 0 2px var(--a-leaf), var(--a-shadow); background: var(--a-tone); }
.app #lab .lb-pick[aria-pressed="true"]::after { content: "✓"; position: absolute; top: 6px; right: 8px; width: 20px; height: 20px; border-radius: 50%; background: var(--a-leaf); color: #fff;
  font: 700 12px/20px system-ui, sans-serif; }
/* 물감 접시: 색 묶음 */
.app #lab .lb-dots { display: flex; flex-wrap: wrap; gap: 10px; margin: 0 2px 12px; }
.app #lab .lb-dot { width: 48px; height: 48px; padding: 0; border: 3px solid var(--a-card); border-radius: 50%; box-shadow: 0 0 0 1px var(--a-line); cursor: pointer; touch-action: manipulation;
  transition: transform .14s var(--a-ease), box-shadow .18s var(--a-ease); }
.app #lab .lb-dot[aria-pressed="true"] { box-shadow: 0 0 0 2.5px var(--a-ink); transform: scale(1.06); }
.app #lab .lb-dot:active:not(:disabled) { transform: scale(.92); }
.app #lab .lb-name { display: flex; align-items: center; gap: 8px; margin: 0 4px 12px; }
.app #lab .lb-name > b { font-size: 16px; }
.app #lab .lb-pen, .app #lab .lb-more { min-width: 44px; min-height: 44px; padding: 0 10px; border: 0; border-radius: 12px; background: var(--a-fill); color: var(--a-ink); font: 600 17px/1 system-ui, sans-serif; cursor: pointer; }
.app #lab .lb-place { flex: 1 1 auto; }
.app #lab .lb-ok { align-self: center; color: var(--a-leaf-ink); font-weight: 600; font-size: 14px; white-space: nowrap; }
/* 내 작품·받은 작품 */
.app #lab .lb-h { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 8px; }
.app #lab .lb-h .sec { white-space: nowrap; }
.app #lab .lb-h.wide { display: block; }
.app #lab .lb-h.wide > .note { margin-top: -4px; margin-bottom: 8px; text-align: left; }
.app #lab .lb-h .sec { margin-bottom: 8px; }
.app #lab .lb-h > .note { margin: 0 4px; font-size: 13px; text-align: right; }
.app #lab .lb-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.app #lab .lb-card { display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 16px; background: var(--a-card); box-shadow: var(--a-shadow); min-width: 0; }
.app #lab .lb-card .lb-t { font-size: 14px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.app #lab .lb-card .row { margin: 0; gap: 6px; flex-wrap: nowrap; }
.app #lab .lb-card .row .btn { flex: 1 1 auto; min-width: 0; font-size: 13px; padding: 4px 8px; }
.app #lab .lb-pic, .app dialog .lb-pic { position: relative; display: grid; place-items: end center; height: 96px; padding-bottom: 6px; border-radius: 12px; background: var(--a-fill); }
.app #lab .lb-pic.sm, .app dialog .lb-pic.sm { flex: none; width: 76px; height: 76px; }
.app #lab .lb-pub { position: absolute; top: 6px; right: 6px; font-size: 11px; }
.app #lab .lb-row, .app dialog .lb-row { display: flex; align-items: center; gap: 12px; }
.app #lab .lb-info { min-width: 0; flex: 1 1 auto; display: flex; flex-direction: column; gap: 2px; }
.app #lab .lb-info .note { margin: 0; font-size: 13px; }
.app #lab .lb-sl, .app dialog .lb-sl { display: inline-flex; align-items: center; gap: 4px; font-size: 13px; color: var(--a-soft); }
.app #lab .lb-pair { display: flex; align-items: flex-end; gap: 8px; }
.app #lab .lb-flags { display: flex; gap: 18px; margin: 4px 0 6px; }
.app #lab .lb-flags div { display: flex; flex-direction: column; align-items: center; }
.app #lab .lb-flags img { height: 40px; }
.app #lab .lb-agree { display: flex; gap: 10px; align-items: flex-start; margin: 8px 0 2px; font-size: 14px; }
.app #lab .lb-agree input { width: 22px; height: 22px; accent-color: var(--a-leaf); flex: none; }
.app #lab .lb-link { border: 0; background: none; padding: 6px 0 6px 32px; color: var(--a-leaf-ink); font: 600 14px system-ui, sans-serif; text-decoration: underline; }
.app #lab .row .btn small { font-weight: 500; }
/* 인장 만들기 시트 */
.app dialog .lb-explain { display: grid; grid-template-columns: auto 1fr; gap: 4px 10px; padding: 10px 12px; border-radius: 12px; background: var(--a-fill); font-size: 13px; }
.app dialog .lb-explain .note { margin: 0; }
.app dialog .lb-sealpv { display: flex; justify-content: center; align-items: flex-end; gap: 16px; margin: 14px 0 4px; }
.app dialog .lb-sealpv > div { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; }
.app dialog .lb-c { display: block; text-align: center; justify-content: center; margin: 2px 0; }
.app dialog .lb-sub { display: block; margin: 14px 0 6px; }
.app dialog .lb-opts { display: flex; flex-wrap: wrap; gap: 6px; }
.app dialog .lb-opts.lb-cells { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.app dialog .lb-opt { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-width: 44px; min-height: 44px; padding: 4px 6px; border: 0; border-radius: 12px;
  background: var(--a-fill); color: var(--a-ink); font: 500 13px/1.2 system-ui, sans-serif; cursor: pointer; transition: transform .12s var(--a-ease); }
.app dialog .lb-opt:active { transform: scale(.94); }
.app dialog .lb-opt[aria-pressed="true"] { background: var(--a-tone); box-shadow: inset 0 0 0 2px var(--a-leaf); color: var(--a-leaf-ink); }
.app dialog .lb-cells .lb-opt small { color: var(--a-soft); }
.app dialog .lb-sw { display: block; width: 26px; height: 26px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, .12); }
.lb-fly { position: fixed; z-index: 50; pointer-events: none; image-rendering: pixelated; }
@media (prefers-reduced-motion: reduce) { .app #lab .lb-mat .lb-art { animation: none; } }
`;

  return s => draw(s);
};
