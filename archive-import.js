/* Archive City: local migration of the artist's original portfolio. See art/imported/sources.json. */
(()=>{'use strict';
const L=(en,it,zh)=>({en,it,zh});
const lang=()=>document.documentElement.lang.startsWith('zh')?'zh':document.documentElement.lang==='it'?'it':'en';
const tr=v=>typeof v==='string'?v:(v[lang()]||v.en||v.it||v.zh);
const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=tr(text);return n};
const add=(el,tag,cls,text)=>{const n=make(tag,cls,text);el.append(n);return n};
const heading=(el,text)=>add(el,'h2','import-heading',text);
const paras=(el,text)=>tr(text).split('\n\n').forEach(p=>{if(p.trim())add(el,'p','import-copy',p)});
const note=(el,text)=>add(el,'p','import-note',text);
const ASSETS={"identity-overview-01": {"path": "art/illustration-2.png"}, "identity-overview-02": {"path": "art/imported/identity-overview-02.png"}, "identity-overview-03": {"path": "art/illustration-4.png"}, "identity-overview-04": {"path": "art/illustration-0.png"}, "identity-overview-05": {"path": "art/illustration-1.png"}, "identity-overview-06": {"path": "art/imported/identity-overview-06.gif"}, "identity-2024-01": {"path": "art/illustration-3.png"}, "identity-2024-02": {"path": "art/illustration-4.png"}, "identity-2024-03": {"path": "art/imported/identity-2024-03.png"}, "identity-2025-01": {"path": "art/illustration-0.png"}, "identity-2025-02": {"path": "art/illustration-1.png"}, "identity-2025-04": {"path": "art/imported/identity-2025-04.png"}, "identity-2025-05": {"path": "art/imported/identity-2025-05.png"}, "identity-2025-06": {"path": "art/imported/identity-2025-06.gif"}, "model-01": {"path": "art/model-0.png"}, "model-02": {"path": "art/imported/model-02.png"}, "supper-01": {"path": "art/imported/supper-01.jpg"}, "profile-01": {"path": "art/imported/profile-01.png"}, "software-01": {"path": "art/imported/software-01.png"}, "software-02": {"path": "art/imported/software-02.png"}, "software-03": {"path": "art/imported/software-03.png"}, "software-04": {"path": "art/imported/software-04.png"}, "software-05": {"path": "art/imported/software-05.png"}, "software-06": {"path": "art/imported/software-06.png"}, "software-07": {"path": "art/imported/software-07.png"}, "photo-01": {"path": "art/imported/photo-01.jpg"}, "photo-02": {"path": "art/imported/photo-02.jpg"}, "photo-03": {"path": "art/imported/photo-03.jpg"}, "photo-04": {"path": "art/imported/photo-04.jpg"}, "photo-05": {"path": "art/imported/photo-05.jpg"}, "photo-06": {"path": "art/imported/photo-06.jpg"}, "photo-07": {"path": "art/imported/photo-07.jpg"}, "photo-08": {"path": "art/imported/photo-08.jpg"}, "photo-09": {"path": "art/imported/photo-09.jpg"}, "photo-10": {"path": "art/imported/photo-10.jpg"}, "photo-11": {"path": "art/imported/photo-11.jpg"}, "photo-12": {"path": "art/imported/photo-12.jpg"}, "photo-13": {"path": "art/imported/photo-13.jpg"}, "photo-14": {"path": "art/imported/photo-14.jpg"}, "photo-15": {"path": "art/imported/photo-15.jpg"}, "photo-16": {"path": "art/imported/photo-16.jpg"}, "photo-17": {"path": "art/imported/photo-17.jpg"}, "photo-18": {"path": "art/imported/photo-18.jpg"}, "photo-19": {"path": "art/imported/photo-19.jpg"}, "photo-20": {"path": "art/imported/photo-20.jpg"}};
const REFS={"identity-overview": ["identity-overview-01", "identity-overview-02", "identity-overview-03", "identity-overview-04", "identity-overview-05", "identity-overview-06"], "identity-2024": ["identity-2024-01", "identity-2024-02", "identity-2024-03"], "identity-2025": ["identity-2025-01", "identity-2025-02", "identity-overview-01", "identity-2025-04", "identity-2025-05", "identity-2025-06"], "model": ["model-01", "model-02"], "supper": ["supper-01"], "profile": ["profile-01"], "software": ["software-01", "software-02", "software-03", "software-04", "software-05", "software-06", "software-07"], "photo": ["photo-01", "photo-02", "photo-03", "photo-04", "photo-05", "photo-06", "photo-07", "photo-08", "photo-09", "photo-10", "photo-11", "photo-12", "photo-13", "photo-14", "photo-15", "photo-16", "photo-17", "photo-18", "photo-19", "photo-20"]};
const NOTION=[
  {
    "type": "text",
    "text": "在我们的文化中，教堂是“圣言”（Logos/Word）的容器，是精神升华和肃穆静默的场所。在这里，身体通常被规训为沉默的、服从的客体。然而，我们的身体内部从未停止喧嚣——胃的蠕动、液体的排泄、沉重的呼吸，这些是生命的原始证明，却常被视为尴尬的、不洁的“噪音”。"
  },
  {
    "type": "text",
    "text": "Nella nostra cultura, la chiesa è un contenitore della “Parola” (Logos/Word): un luogo di elevazione spirituale e di solenne silenzio. Qui, il corpo viene spesso disciplinato fino a diventare un oggetto muto e obbediente. Eppure, all’interno del nostro corpo il frastuono non si è mai fermato: la peristalsi dello stomaco, l’espulsione dei liquidi, il respiro affannoso e pesante. Sono prove primordiali della vita, ma vengono spesso percepite come “rumori” imbarazzanti e impuri."
  },
  {
    "type": "text",
    "text": "《不洁的经文》直面一种文化上的二元对立：一方是教堂空间中被奉为圭臬的、作为规训载体的圣言；另一方则是被其压制与消音的、肉身内在的原始生命状态。然而，身体以其顽固的生理性，持续生产着无法被规训的“噪音”——肠胃的蠕动、吞咽与喘息、消化与排泄的隐秘声响。这些声音是生命自身的新陈代谢，是规训无法最终消化的剩余物。"
  },
  {
    "type": "text",
    "text": "“Scritture impure” affronta direttamente una dicotomia culturale: da un lato la Parola sacra, assunta come norma e come veicolo di disciplina nello spazio ecclesiale; dall’altro lo stato primitivo della vita interna del corpo, che viene represso e messo a tacere. Tuttavia, il corpo, con la sua ostinata fisiologia, continua a produrre un “rumore” che non può essere disciplinato: la peristalsi intestinale, la deglutizione e l’ansimare, i suoni segreti della digestione e dell’escrezione. Questi suoni sono il metabolismo della vita stessa, il residuo che la disciplina non può mai digerire fino in fondo."
  },
  {
    "type": "text",
    "text": "本作品《不洁的经文》试图在人念圣经的过程中放大身体中不受控制噪音以此来对抗规训。"
  },
  {
    "type": "text",
    "text": "L’opera “Scritture impure” tenta, durante la lettura ad alta voce della Bibbia, di amplificare i rumori corporei incontrollabili per opporsi alla disciplina."
  },
  {
    "type": "text",
    "text": "作品安置在一座教堂室内"
  },
  {
    "type": "text",
    "text": "L’opera è installata all’interno di una chiesa."
  },
  {
    "type": "image",
    "path": "art/imported/scritture-1.png"
  },
  {
    "type": "image",
    "path": "art/imported/scritture-2.png"
  },
  {
    "type": "heading",
    "text": "La Pressione dello Spazio: Acustica e Autodisciplina"
  },
  {
    "type": "text",
    "text": "从声学角度来看，传统的大教堂采用坚硬而密实的材料建造，比如石头和大理石。这些材料具有很强的反射性，不吸收声波，而是全部反射。空间的巨大也导致回声时间非常长。这意味着即使是吞咽声、脚步声或轻微的咳嗽声，也会在墙壁之间反弹，延长并放大，仿佛无限延续。在这样的空间里，我们失去了声学隐私。一旦发出身体的声音，就像警报一样在整个教堂中回荡，立刻吸引所有人的注意。由“害怕被看见、成为打破神圣秩序的罪人”的心理压力也变得非常巨大。"
  },
  {
    "type": "text",
    "text": "Dal punto di vista dell'acustica, le grandi chiese tradizionali sono costruite con materiali duri e densi come pietra e marmo. Questi materiali sono altamente riflettenti: non assorbono le onde sonore, ma le riflettono integralmente. L'ampiezza dello spazio genera inoltre tempi di riverbero molto lunghi. Ciò fa sì che persino il rumore di una deglutizione, uno spostamento di piedi o un piccolo colpo di tosse rimbalzi tra le pareti, venendo prolungato e amplificato all'infinito. In questo spazio, perdiamo la privacy acustica. Una volta emesso un rumore corporeo, questo risuona come un allarme nell'intera navata, attirando all'istante l'attenzione di tutti. La pressione psicologica generata dalla \"paura di essere guardati, di diventare il peccatore che infrange l'ordine sacro\" è immensa."
  },
  {
    "type": "text",
    "text": "为了避免变成那个“脏乱无序”的人，破坏神圣秩序，身处这种环境的人会本能地激活自律机制：屏住呼吸，放慢脚步，身体变得僵硬，强行抑制自己的动物本性。作品中使用一个屏幕和一个扬声器，放置在通常祭司所在的位置。通过字幕的形式，显示被身体噪音扰乱的秩序：当噪音出现时，字幕中会显示相应的拟声词。身体噪音根据在公共空间中的社会接受程度分为三类：呼吸声、咕噜声和放屁声。身体噪音与读圣经的声音交替出现。在朗读中包含纪律概念的部分，身体噪音会突然打断。利用“掩盖”效果（Masking）在频率和音量上的作用，表现身体对纪律的压制。当身体噪音盖过朗读时，会加入被水吞咽的声音。我的作品结合了圣经朗读和环境声，模拟教堂场景，并加入回响效果。"
  },
  {
    "type": "text",
    "text": "Per evitare di diventare quel \"sporco fuori posto\" che mina l'ordine sacro, chi si trova in tale ambiente attiva istintivamente un meccanismo di auto-disciplina (Self-discipline): trattiene il respiro, rallenta i passi, irrigidisce il corpo, reprimendo con forza la propria natura animale. L'opera utilizza uno schermo e un altoparlante posizionati nel punto in cui di solito si trova il celebrante. Attraverso la forma dei sottotitoli, si visualizza l'ordine perturbato dai rumori corporei: quando questi si manifestano, nei sottotitoli compaiono onomatopee corrispondenti. I rumori corporei sono selezionati in base al grado di accettazione sociale negli spazi pubblici e sono di tre tipi: respiro, gorgoglio e flatulenza. I rumori corporei e la lettura della Bibbia si susseguono. Durante i passi della lettura che contengono concetti di disciplina, irrompono i rumori corporei. Sfruttando l'effetto di \"mascheramento\" (Masking) in termini di frequenza e volume, si mostra la sopraffazione della disciplina da parte della fisicità. Quando la lettura è coperta dai rumori corporei, viene aggiunto il suono di qualcosa inghiottito dall'acqua. La mia opera combina la lettura della Bibbia con suoni ambientali, simulando la scena di una chiesa e aggiungendo riverbero."
  },
  {
    "type": "text",
    "text": "舞台的中心放置一个屏幕用来放字幕"
  },
  {
    "type": "text",
    "text": "Al centro della scena è collocato uno schermo per visualizzare i sottotitoli."
  },
  {
    "type": "image",
    "path": "art/imported/scritture-3.png"
  },
  {
    "type": "text",
    "text": "噪音出现时屏幕会出现类似（咕噜声），（呼吸声）等字眼用文字标注。"
  },
  {
    "type": "text",
    "text": "Quando compaiono i rumori, sullo schermo appaiono diciture testuali come (gorgoglio), (respiro) ecc., per indicare e “annotare” il rumore tramite parole."
  },
  {
    "type": "image",
    "path": "art/imported/scritture-4.png"
  },
  {
    "type": "image",
    "path": "art/imported/scritture-5.png"
  },
  {
    "type": "rule"
  },
  {
    "type": "text",
    "text": "一共有4种声音：圣经朗读声，咕噜声，排泄，喘气"
  },
  {
    "type": "heading",
    "text": "Tipologie sonore (4)"
  },
  {
    "type": "text",
    "text": "1. Lettura/recitazione della Bibbia"
  },
  {
    "type": "text",
    "text": "2. Gorgoglii / brontolii (stomaco)"
  },
  {
    "type": "text",
    "text": "3. Escrezione / suoni di espulsione"
  },
  {
    "type": "text",
    "text": "4. Ansimi / respiro affannoso"
  },
  {
    "type": "text",
    "text": "2.06"
  },
  {
    "type": "heading",
    "text": "圣经段落：规训身体的声音"
  },
  {
    "type": "heading",
    "text": "Passaggi biblici: la voce che disciplina il corpo"
  },
  {
    "type": "text",
    "text": "1. 哥林多前书 14:33-40 规训妇女嘴"
  },
  {
    "type": "reference",
    "text": "哥林多前书_14-1-12，14-33-40.pdf"
  },
  {
    "type": "text",
    "text": "1. 保罗在34节中提到的“妇女在教会中要闭口不言”以及对“不合体统的声音”的排斥"
  },
  {
    "type": "text",
    "text": "1. 1 Corinzi 14:33–40 — Disciplina la voce delle donne"
  },
  {
    "type": "text",
    "text": "- In particolare, al v. 34 Paolo menziona “le donne tacciano nelle assemblee” e il rifiuto di voci “non decorose”."
  },
  {
    "type": "text",
    "text": "1. 出埃及记 21:1-27 行为规训"
  },
  {
    "type": "reference",
    "text": "出埃及记_21-1-27.pdf"
  },
  {
    "type": "text",
    "text": "包含了大量的民事法律，关于奴仆、殴打和身体损伤的补偿规定 。这里没有精神性的升华，只有“以眼还眼，以牙还牙”的生物对等性 。"
  },
  {
    "type": "text",
    "text": "1. Esodo 21:1–27 — Disciplina del comportamento"
  },
  {
    "type": "text",
    "text": "- Contiene numerose leggi civili su servi, percosse e risarcimenti per danni fisici. Qui non c’è elevazione spirituale, ma solo l’equivalenza biologica del “occhio per occhio, dente per dente”."
  },
  {
    "type": "text",
    "text": "1. 罗马书 1:18-32 不信神的惩罚"
  },
  {
    "type": "reference",
    "text": "罗马书_1-18-32.pdf"
  },
  {
    "type": "text",
    "text": "1. 神让不信他的人堕落，放纵的声音"
  },
  {
    "type": "text",
    "text": "1. Romani 1:18–32 — Punizione per chi non crede"
  },
  {
    "type": "text",
    "text": "- Dio abbandona chi non crede alla degradazione; le voci della licenza e dell’abbandono."
  },
  {
    "type": "text",
    "text": "Audio lettura Bibbia (MP3):MP3 Downloads - Faith Comes By Hearing"
  },
  {
    "type": "text",
    "text": "书参考："
  },
  {
    "type": "text",
    "text": "- Russolo Luigi L Arte dei rumori"
  },
  {
    "type": "text",
    "text": "- Janet Cardiff and George Bures Miller Sounding Sacred Spaces"
  },
  {
    "type": "text",
    "text": "- Placing “Matter Out Of Place”: Purity and Danger as Evidence Architecture and Urbanism"
  },
  {
    "type": "text",
    "text": "- Powers of Horror: An Essay on Abjection"
  },
  {
    "type": "text",
    "text": "声音参考："
  },
  {
    "type": "text",
    "text": "- Luigi Russolo: Serenata per intonarumori e strumenti"
  },
  {
    "type": "text",
    "text": "- RED BIRD/ANTICREDOS/VOICEPRINTS, by Trevor Wishart"
  }
];
const identityText=L('Outside a real world enslaved by religious rules, 3D modelling is my perfect world that embraces everything. Through this artistic form I question the authority of faith and claim the right of lesbians and other minorities to speak and exist.','Al di fuori del mondo reale, schiavizzato dalle regole religiose, la modellazione 3D è il mio mondo perfetto che abbraccia tutto. Con questa forma d’arte metto in discussione l’autorità della fede e rivendico per le lesbiche e per le altre minoranze il diritto di parlare e di esistere.','在被教规奴役的现实世界之外，3D 建模是我包容一切的完美世界，我用这种艺术形式质疑信仰的权威，为女同性恋与其他少数群体争夺说话与存在的权利。');
const supperText=L('Animation and interactive video installation that explores how archives of human relationships shape, control and dissolve individual identity through the anthropomorphisation of food.\n\nJust as archival systems classify and standardise social ties to conform to a predetermined order, food too has been selected and optimised throughout history until it becomes what we now call tradition. Yet tradition is not fixed: it is constantly changing and being rewritten.\n\nDuring viewing, the spectator believes they are merely observing the archiving and manipulation of food. Without realising it, their thoughts are also shaped throughout the experience.','Animazione e installazione video interattiva che attraverso l’antropomorfizzazione del cibo vuole esplorare come gli archivi delle relazioni umane plasmino, controllino e dissolvano l’identità individuale.\n\nProprio come i sistemi di archiviazione classificano e standardizzano i legami sociali per conformarsi a un ordine prestabilito, anche il cibo, nel corso della storia, è stato selezionato e ottimizzato fino a diventare ciò che oggi consideriamo e definiamo "tradizione". Tuttavia, la tradizione non è fissa, ma è un costrutto in continuo mutamento e riscrittura.\n\nDurante la visione, lo spettatore crede di essere solo un osservatore del processo di archiviazione e manipolazione del cibo. Tuttavia, senza rendersene conto, anche il suo pensiero viene modellato nel corso dell’esperienza.','动画与交互视频装置，通过食物拟人化探索人际关系的档案如何塑造、控制和消解个人身份。\n\n正如档案系统分类并标准化社会关系，使其符合预设秩序，食物也在历史中经过筛选和优化，成为我们今天所称的传统。然而传统并不固定，而是不断变化和被改写的建构。\n\n观看时，观众以为自己仅仅观察食物的归档和操纵过程，却在不知不觉中也被这段体验塑造思想。');
const profileText=L('An independent creator without a company or team, focused on art that evokes powerful visual sensations, without being restricted to any form. My creative work revolves around sudden inspiration, not a single theme. I am also a painting content creator with over 15,000 followers (as stated on the original portfolio).','UN CREATORI INDIPENDENTE SENZA AZIENDA NÉ TEAM, CONCENTRATO SULLA CREAZIONE DI ARTE CHE ISPIRA SENSAZIONI VISIVE IMPATTANTI, SENZA LIMITARSI A NESSUNA FORMA.\n\nLA CREAZIONE È INCENTRATA ATTORNO ALL’ISPIRAZIONE IMPROVVISA, SENZA LIMITARSI AD UN SINGOLO TEMA. INOLTRE, SONO UN CREATORE NEL CAMPO DELLA PITTURA CON OLTRE 15.000 FOLLOWER.','独立创作者，没有公司或团队，专注于创作能够激发强烈视觉感受的艺术，不局限于任何形式。创作围绕突然的灵感展开，不限定于单一主题。此外，我也是绘画领域的内容创作者，原作品集注明拥有超过 15,000 名粉丝。');
const asset=(group,index)=>ASSETS[REFS[group]?.[index]]?.path||null;
const missing=L('This original file could not be recovered.','Non è stato possibile recuperare questo file originale.','该原始文件暂未找回。');
function figure(el,src,label,caption,tool){
  const f=add(el,'figure','import-figure');
  if(src){const i=add(f,'img','import-art');i.src=src;i.alt=tr(label||L('Original artist image','Immagine originale','原始作品图'));i.loading='lazy';i.decoding='async';i.addEventListener('error',()=>{i.remove();note(f,missing)},{once:true});}
  else note(f,missing);
  if(label)add(f,'figcaption','',label);
  if(tool)add(f,'small','import-tool',tool);
  if(caption)paras(f,caption);
  return f;
}
const D=id=>'https://drive.google.com/file/d/'+id+'/view';
const localMedia=(source)=>{
  const id=source.match(/drive\.google\.com\/file\/d\/([^/]+)/)?.[1];
  const m=window.ARCHIVE_MEDIA||{};
  return m[source]||(id&&m[id])||null;
};
function media(el,title,source){
  const box=add(el,'section','import-embed');add(box,'h3','',title);
  const m=localMedia(source);
  if(!m?.path || /^(https?:|\/\/|data:)/i.test(m.path)){note(box,missing);return box;}
  if((m.type||'').includes('pdf')||m.path.toLowerCase().endsWith('.pdf')){
    // Native PDF iframe viewers are blocked inside some embedded sites. Render original pages directly.
    const pages=(window.ARCHIVE_PDF_PAGES||{})[m.path];
    if(!pages?.length){note(box,missing);return box;}
    const pdf=add(box,'div','import-pdf-pages');
    pdf.tabIndex=0;pdf.setAttribute('role','region');pdf.setAttribute('aria-label',tr(title));
    pages.forEach((page,index)=>{
      const f=add(pdf,'figure','import-pdf-page');
      const i=add(f,'img','import-pdf-sheet');
      const label=tr(L('Page','Pagina','\u9875'))+' '+(index+1)+' / '+pages.length;
      i.alt=tr(title)+' - '+label;i.width=page.width;i.height=page.height;
      i.loading=index===0?'eager':'lazy';i.decoding='async';i.src=page.path;
      i.addEventListener('error',()=>{note(f,missing)},{once:true});
      add(f,'figcaption','import-pdf-caption',label);
    });
  }else if((m.type||'').includes('video')||/\.(mp4|webm|mov)$/i.test(m.path)){
    const video=add(box,'video','import-video');video.controls=true;video.preload='metadata';video.playsInline=true;video.src=m.path;video.setAttribute('aria-label',tr(title));video.addEventListener('error',()=>{note(box,missing)},{once:true});
  }else note(box,missing);
  return box;
}
const noProcess=L('The original archive records the finished work but contains no separate process document.','L’archivio originale presenta il lavoro finito, senza un documento separato sul processo.','原始档案展示了完成的作品，未收录单独的创作过程文档。');
const captions={
  lips:L('Apart from you I can see no other message.','A parte te non riesco a vedere nessun altro messaggio.','除了你我看不到别的信息'),
  love:L('Everyone has become blind; believers place their hopes in God, and lesbians can finally embrace.','Tutti sono diventati ciechi, i credenti ripongono le loro speranze in Dio e le lesbiche finalmente possono abbracciarsi','大家都失明了，信徒寄希望于上帝，女同性恋终于能拥抱了'),
  run:L('Where is the exit? The Pope tries to discern the contents of the Bible and seeks an exit within its pages.','Dov’è l’uscita?\n\nIl papa cerca di discernere il contenuto della Bibbia, alla ricerca di un’uscita tra le sue pagine.','出口在哪？\n\n教皇尝试辨别圣经里的内容，寻找圣经中的出口'),
  climax:L('Separated only by a wall, sacred hymns accompany a man who masturbates until orgasm.','Separati solo da un muro, i canti sacri fanno da accompagnamento all’uomo che si masturba fino all’arrivo dell’orgasmo.','一墙之隔，圣歌在伴奏撸管的男人直到高潮来临'),
  night:L('When the night longs for eternity, water becomes a secret fire…','Quando la notte desidera essere immortale, l’acqua diventa un fuoco segreto…','当黑夜渴望永恒，水化作隐秘的火…')
};
const identityOverview=[
 [0,'Your name lingers on my lips.',captions.lips,'Photoshop'],[1,'LOVE IS LOVE',captions.love,'Blender · DAZ 3D'],[2,'LOVE IS LOVE',null,'Blender · DAZ 3D'],[3,'Run',captions.run,'Blender'],[4,'Runx2.',null,'Blender'],[5,'Climax',captions.climax,null]
];
const identity2024=[
 [0,"Mom, don't hurt her",null,'Photoshop'],[1,'LOVE IS LOVE',captions.love,'Blender · DAZ 3D'],[2,'LOVE IS LOVE',null,'Blender · DAZ 3D']
];
const identity2025=[
 [0,'Run',captions.run,'Blender'],[1,'Runx2.',null,'Blender'],[2,'Your name lingers on my lips.',captions.lips,'Photoshop'],[3,"Shh—it won't get light again.",null,'Photoshop'],[4,'“El agua se convierte en fuego secreto,cuando la noche quiere ser inmortal...”',captions.night,null],[5,L('Untitled (original has no caption)','Senza titolo (nessuna didascalia originale)','未命名（原站无标题）'),null,null]
];
const modelNote=L('Selected for the 2024 Biennale dei Licei Artistici.','SELEZIONATA NEL 2024 biennale dei licei artistici','入选 2024 意大利艺术高中双年展。');
function showRecords(el,list,group){const grid=add(el,'div','import-grid');list.forEach(([i,title,caption,tool])=>figure(grid,asset(group,i),title,caption,tool));return grid;}
function showModel(el){const g=add(el,'div','import-grid');figure(g,asset('model',0),L('3D modelling','Modellazione 3D','三维建模'));figure(g,asset('model',1),L('Additional 3D work','Altra opera 3D','另一件三维作品'));}
function projectDocument(el,range,withImages=true){
  const blocks=range?NOTION.slice(...range):NOTION;
  for(const block of blocks){
    if(block.type==='image'){if(withImages)figure(el,block.path,L('Original installation study','Studio originale dell’installazione','原始装置设计图'));}
    else if(block.type==='heading')heading(el,block.text);
    else if(block.type==='rule')add(el,'hr','import-rule');
    else if(block.type==='reference')add(el,'p','import-reference',L('Reference: ','Riferimento: ','参考资料：')[lang()]+block.text);
    else if(block.text)paras(el,block.text);
  }
}
const scritture=L('The work “Scritture impure” attempts, while reading the Bible aloud, to amplify uncontrollable bodily noises in order to oppose discipline.','L’opera “Scritture impure” tenta, durante la lettura ad alta voce della Bibbia, di amplificare i rumori corporei incontrollabili per opporsi alla disciplina.','本作品《不洁的经文》试图在人念圣经的过程中放大身体中不受控制噪音以此来对抗规训。');
const sourceHeading=L('Artist statement','Testo originale dell’artista','原作品创作陈述');
function renderProject(v,id,tab){
 if(!['identity','model','supper','scritture','game','echoes','photo','video'].includes(id))return;
 v.replaceChildren();const wrap=add(v,'div','import-content');
 if(id==='identity'){
  if(tab==='overview'){heading(wrap,L('Searching for Identity','Alla ricerca dell’identità','寻找身份认同'));paras(wrap,identityText);showRecords(wrap,identityOverview,'identity-overview');}
  else if(tab==='visual'){
   heading(wrap,'2024');showRecords(wrap,identity2024,'identity-2024');
   heading(wrap,'2025');showRecords(wrap,identity2025,'identity-2025');
   heading(wrap,L('Additional work in the artist statement','Altri lavori nel testo dell’artista','创作陈述中的其他作品'));showRecords(wrap,[identityOverview[1],identityOverview[5]],'identity-overview');
  }else{
   heading(wrap,L('Creation tools documented in the original portfolio','Software documentato nel portfolio originale','原作品集中的创作工具'));
   for(const [year,records] of [['2024',identity2024],['2025',identity2025]]){
     heading(wrap,year);const list=add(wrap,'dl','import-tools-list');const seen=new Set();for(const [,title,,tool] of records){if(!tool||seen.has(tr(title)))continue;seen.add(tr(title));add(list,'dt','',title);add(list,'dd','',tool);}
   }note(wrap,L('The original galleries provide the artwork titles and tools listed above. They do not include a separate production diary.','Le gallerie originali riportano i titoli e gli strumenti qui elencati; non contengono un diario di produzione separato.','原站图廊提供如上作品名称、创作工具，未收录单独的制作日志。'));
  }
 }else if(id==='model'){
   heading(wrap,L('3D Modeling','Modellazione 3D','三维建模'));paras(wrap,modelNote);if(tab!=='process')showModel(wrap);else note(wrap,noProcess);
 }else if(id==='supper'){
   if(tab==='overview'){heading(wrap,sourceHeading);paras(wrap,supperText);figure(wrap,asset('supper',0),"L’Ultima Cena in Loop");}
   if(tab==='visual'){figure(wrap,asset('supper',0),"L’Ultima Cena in Loop");media(wrap,"L’Ultima Cena in Loop",D('1MwoRLTzviv61cuRMqMUjOSM61teUlfcV'));media(wrap,"L’Ultima Cena in Loop — PDF",D('1cRoRAkErH6qXD3m2IrUhbSOKby3CZ3GA'));}
   if(tab==='process'){heading(wrap,L('Project dossier and credits','Dossier e crediti','项目档案与创作人员'));paras(wrap,L('The original four-page document contains the concept, artistic intention, installation space, three-act synopsis, storyboard, moodboards and work in progress. Animation duration: 3 min 15 sec. Year: 2025.','Il PDF originale di quattro pagine contiene concept, intento, ambiente, sinossi in tre atti, storyboard, moodboard e work in progress. Durata animazione: 3 min 15 sec. Anno: 2025.','原始四页 PDF 包含概念、艺术意图、装置空间、三幕故事梗概、分镜、情绪板及创作过程。动画时长 3 分 15 秒，年份 2025。'));paras(wrap,'SCENEGGIATURA / CHARACTER DESIGNER 2D: ZHU XINXIN\n\nEDITING: JING XIAOXUAN, WANG YISONG\n\nANIMAZIONE 2D: ZHU XINXIN, POZZI GIADA, JING XIAOXUAN, WANG YISONG\n\nANIMAZIONE 3D: ZHU XINXIN, POZZI GIADA\n\nSOUND DESIGN: JING XIAOXUAN, WANG YISONG\n\nWEB DESIGN: FU XINGNING');media(wrap,"L’Ultima Cena in Loop — PDF",D('1cRoRAkErH6qXD3m2IrUhbSOKby3CZ3GA'));}
 }else if(id==='scritture'){
   heading(wrap,L('Scritture impure','Scritture impure','不洁的经文'));
   if(tab==='overview'){paras(wrap,scritture);heading(wrap,L('Concept — original bilingual project text','Concept — testo bilingue originale del progetto','概念：原始双语项目资料'));projectDocument(wrap,[0,8],true);}
   else if(tab==='visual'){media(wrap,L('Scritture impure','Scritture impure','不洁的经文'),'https://www.youtube.com/embed/rOZq7fDflCs');heading(wrap,L('Installation studies','Studi dell’installazione','装置研究图'));const grid=add(wrap,'div','import-grid');NOTION.filter(b=>b.type==='image').forEach(b=>figure(grid,b.path,L('Original installation study','Studio originale dell’installazione','装置研究原图')));}
   else {heading(wrap,L('Project documentation — original Chinese and Italian text','Documentazione — testo originale cinese e italiano','项目文档：原始中意双语资料'));projectDocument(wrap,null,true);}
 }else if(id==='game'){
   heading(wrap,'GAME SHOW');media(wrap,'GAME SHOW — PDF',D('1bTaW3WHDsszpxC6DOtXHRST57w2FK8FF'));
 }else if(id==='echoes'){
   heading(wrap,'Altered Echoes');if(tab==='process')note(wrap,noProcess);else media(wrap,'Altered Echoes',D('1H-4vE4kPixUm9DGl5hgG4rAGEHqUcCVN'));
 }else if(id==='photo'){
   heading(wrap,L('Photography — two galleries','Fotografia — due gallerie','摄影：景与人'));
   const photoGroups=[[L('Places','Luoghi','景'),0,8],[L('People','Persone','人'),8,20]];
   for(const [title,start,end] of photoGroups){heading(wrap,title);if(tab==='visual'||tab==='overview'){const g=add(wrap,'div','import-grid');for(let i=start;i<end;i++)figure(g,asset('photo',i),tr(title)+' / '+String(i-start+1).padStart(2,'0'));}else add(wrap,'p','import-copy',(end-start)+' '+tr(L('photographs','fotografie','张照片')));}
   if(tab==='process')note(wrap,noProcess);
 }else if(id==='video'){
   heading(wrap,L('Film studies','Studi video','影视实验'));for(const [title,file] of [['RIPETIZIONE','1MPDtXc48DBGO9rliyyv8FNhGF9xkDEAg'],['INFANZIA','1CWCIracDMluaE1ZvusrKKN0QfX9DVq7y'],['VIDEO FINALE 01','1O0VavcV7ZKu-tYJLUrI3QWQyz_J9McR4'],['VIDEO FINALE 02','1borD0RusG7d8K7nwWGULOBvKfWe0juG7']])media(wrap,title,D(file));
 }
}
function renderAbout(){
 const host=document.querySelector('#aboutPage .about-inner');if(!host)return;let old=host.querySelector('#imported-about');if(old?.dataset.lang===lang())return;old?.remove();const section=make('section','import-content');section.id='imported-about';section.dataset.lang=lang();const before=host.querySelector('[data-i="tool"]');if(before)before.before(section);else host.append(section);
 heading(section,'ZHU TINTIN (ZHU XINXIN)');figure(section,asset('profile',0),'ZHU TINTIN');paras(section,profileText);add(section,'p','import-copy','05.01.2005 RM');heading(section,'Curriculum');paras(section,L('2019–2024 · G.C. Argan Liceo Artistico · Figurative art\n\n2024–present · Accademia di Belle Arti di Brera · New Technologies of Art\n\n2024 · Content creator; ongoing study of 3D modelling, animation and filming\n\n2025 · Content creator / independent media blogger','2019–2024 · G.C. ARGAN LICEO ARTISTICO · FIGURATIVO\n\n2024–oggi · ACCADEMIA DI BELLE ARTI BRERA · NUOVA TECNOLOGIA DELL’ARTE\n\n2024 · CREATORE DI CONTENUTI · STUDIO CONTINUO DI MODELLAZIONE 3D, ANIMAZIONE E RIPRESE\n\n2025 · CREATORE DI CONTENUTI / BLOGGER DI MEDIA INDIPENDENTI','2019–2024 · G.C. Argan 艺术高中 · 具象艺术\n\n2024 至今 · 布雷拉美术学院 · 新艺术技术\n\n2024 · 内容创作者 · 持续学习三维建模、动画与拍摄\n\n2025 · 内容创作者 / 独立自媒体博主'));
 heading(section,L('Software skills','Competenze software','软件技能'));const icons=add(section,'div','import-software');const names=['Adobe InDesign','Adobe Photoshop','Adobe After Effects','Blender','ZBrush',L('Software 06','Software 06','软件 06'),'CapCut'];for(let i=0;i<7;i++){const f=figure(icons,asset('software',i),names[i]);f.classList.add('software-icon','software-icon-'+(i+1));}
 heading(section,L('Portfolio documents','Documenti portfolio','作品集文档'));const doc=D('19Az-HH0QBG0Rq3FzlJAnytAfWuFMN6i-');if(localMedia(doc))media(section,L('Portfolio PDF','Portfolio PDF','作品集 PDF'),doc);else note(section,L('2024 and 2025: the original site listed the same portfolio file. The file could not be recovered.','2024 e 2025: i due link del sito originale indicavano lo stesso file del portfolio. Il file non è stato recuperato.','2024、2025：原站两条作品集下载指向同一文件，该文件暂未找回。'));
 heading(section,'Blog');note(section,L('No posts were published on the original page.','Nessun articolo pubblicato nella pagina originale.','原网站 Blog 页面未发布文章。'));add(section,'p','import-copy','WeChat: xxinyysd');
}
let queued=false;function sync(){queued=false;const v=document.querySelector('#fileView'),folder=document.querySelector('.folder.active'),tab=document.querySelector('[data-tab][aria-pressed="true"]');if(v&&folder&&tab&&!v.dataset.imported){v.dataset.imported='1';renderProject(v,folder.dataset.folder,tab.dataset.tab)}renderAbout()}
function schedule(){if(!queued){queued=true;queueMicrotask(sync)}}
const paper=document.querySelector('#paper'),folders=document.querySelector('#folders');if(paper)new MutationObserver(schedule).observe(paper,{childList:true,subtree:true});if(folders)new MutationObserver(schedule).observe(folders,{attributes:true,subtree:true,attributeFilter:['class']});new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});schedule();
})();
