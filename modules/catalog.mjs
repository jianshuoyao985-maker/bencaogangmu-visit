export const bi = (zh, en) => ({ zh, en });
const option = (id, zh, en, image) => ({ id, label: bi(zh, en), image });
export const assetUrl = (name) => new URL('../assets/' + name, import.meta.url).pathname;
export const art = (id) => assetUrl(id + '.webp');

export const levels = [
  bi('初入本草', 'Trail Newcomer'),
  bi('食养探索者', 'Food Heritage Explorer'),
  bi('本草发现者', 'Herbarium Discoverer'),
  bi('养护体验者', 'Living Heritage Explorer'),
  bi('技艺探索者', 'Craft Heritage Explorer'),
  bi('本草共创大师', 'Herbal Co-creation Master'),
];

const wholeJujube = option('jujube', '标本 A', 'Specimen A', 'jujube');
const apple = option('apple', '标本 B', 'Specimen B', 'apple');
const millet = option('millet', '标本 C', 'Specimen C', 'millet');
const toolOptions = [
  option('roller', '药碾', 'Grinding trough', 'roller'),
  option('pestle', '药杵与药臼', 'Mortar and pestle', 'pestle'),
  option('scale', '戥秤', 'Steelyard', 'scale'),
  option('sieve', '药筛', 'Bamboo sieve', 'sieve'),
  option('pot', '煎药器具', 'Decoction pot', 'pot'),
];

export const stations = [
  {
    id: 'jujube', tone: 'red', latin: 'Ziziphus jujuba', image: 'jujube',
    name: bi('红枣', 'Jujube'), theme: bi('食养知味', 'Food as heritage'),
    card: bi('红枣素材卡', 'Jujube Material Card'),
    teaser: bi('从一颗红枣，读懂中国餐桌的食养智慧。', 'Meet a wrinkled red fruit with a place in everyday Chinese cooking.'),
    intro: bi('枣在中国有悠久的栽培历史。红枣是成熟枣的干制果实。它的天然甜味常用于粥、汤和节庆点心。传统食养讲究从日常餐桌出发，因时选择食材，也重视搭配与分寸。', 'Jujube has a long history of cultivation in China. Red jujubes are dried ripe fruit. Their natural sweetness appears in porridges, soups and festive snacks. Chinese food heritage pays attention to season, balance and how ingredients go together.'),
    insight: bi('看外皮的皱褶、切面浅色果肉与中央长核。小米和红枣是一种常见的粥品搭配。', 'Look for a wrinkled red skin, pale flesh and a long central pit. Millet with jujube is a familiar porridge pairing.'),
    specimens: bi('完整红枣、红枣切片、不同干湿程度的样本。', 'Whole jujubes, cut slices and samples at different stages of drying.'),
    observation: bi('比较完整果和切片。记下外皮、果肉颜色和果核三项中的两项。', 'Compare a whole fruit with the cut piece. Note at least two features: skin, flesh colour or pit.'),
    placeholder: bi('例如：外皮呈深红色，切面能看到浅色果肉和一枚长核。', 'For example: The skin is deep red and the cut side shows pale flesh around one long pit.'),
    sources: [{ label: 'Kew · Medicinal Plant Names Services', url: 'https://mpns.science.kew.org/mpns-portal/drugDetail?drugName=chinese+date' }],
    tasks: [
      { id: 'fruit', kind: 'choice', title: bi('哪份标本是红枣？', 'Which specimen is a red jujube?'), prompt: bi('找出深红皱皮与长核的组合。', 'Look for dark red wrinkles and a long pit.'), options: [apple, wholeJujube, millet] },
      { id: 'pairing', kind: 'pair', title: bi('复原一碗小米红枣粥', 'Build a millet and jujube pairing'), prompt: bi('选择两种食材，放进搭配盘。', 'Choose two ingredients for the pairing tray.'), options: [option('apple', '苹果干', 'Dried apple', 'apple'), option('millet', '小米', 'Millet', 'millet'), option('jujube', '红枣', 'Jujube', 'jujube')] },
    ],
  },
  {
    id: 'poria', tone: 'sand', latin: 'Wolfiporia cocos', image: 'poria', model: null,
    name: bi('茯苓', 'Poria'), theme: bi('本草探秘', 'Reading a specimen'),
    card: bi('茯苓素材卡', 'Poria Material Card'),
    teaser: bi('借一枚放大镜，发现菌核内外的反差。', 'Look closer at the difference between a fungal rind and its core.'),
    intro: bi('茯苓是真菌形成的菌核，常见于松根周围。《神农本草经》收录了茯苓。观察整块时，粗糙的褐色外皮与切开后近白的内部形成明显反差。', 'Poria is a fungal sclerotium, often found near pine roots. It is recorded in the Divine Farmer’s Classic of Materia Medica. A whole specimen has a rough brown rind, which contrasts with its pale interior.'),
    insight: bi('先看外，再看内。外层多呈深褐色并有裂纹，切面常呈白色或近白色。', 'Read the outside first, then the inside. The rind is usually dark brown and cracked. The cut interior is often white or off-white.'),
    specimens: bi('茯苓菌核、茯苓切片、展示盒与放大镜。', 'Poria sclerotium, cut slices, a display box and a magnifier.'),
    observation: bi('先观察完整样本，再用放大镜看切片。记下内外颜色或纹理的差异。', 'Look at the whole sample and a cut slice through the magnifier. Record a difference in colour or texture.'),
    placeholder: bi('例如：外皮比较粗糙，切片内部颜色更浅。', 'For example: The rind looks rough, while the inside of the slice is paler.'),
    sources: [{ label: 'Westlake University · Poria sclerotium', url: 'https://shennongalpha.westlake.edu.cn/knowledge/nmm-01ee' }],
    tasks: [
      { id: 'specimen', kind: 'detail', title: bi('放大寻找茯苓', 'Find poria with a closer look'), prompt: bi('放大对照三份标本，再选出带褐色外皮和浅色菌核的一份。', 'Zoom into the three samples, then select the one with a brown rind and a pale core.'), options: [option('a', '标本 A', 'Specimen A', 'apple'), option('b', '标本 B', 'Specimen B', 'poria-detail'), option('c', '标本 C', 'Specimen C', 'jujube')] },
      { id: 'layers', kind: 'match', title: bi('把观察线索归位', 'Match the two surfaces'), prompt: bi('先选线索，再点选对应位置。', 'Select a clue and tap the matching part.'), options: [option('white', '浅色断面', 'Pale cut surface'), option('brown', '褐色粗皮', 'Rough brown rind')], targets: [option('rind', '外层', 'Outside'), option('core', '内部', 'Inside')] },
    ],
  },
  {
    id: 'mugwort', tone: 'herb', latin: 'Artemisia argyi', image: 'mugwort',
    name: bi('艾草', 'Chinese Mugwort'), theme: bi('外治知源', 'A living tradition'),
    card: bi('艾草素材卡', 'Mugwort Material Card'),
    teaser: bi('追踪一片银背艾叶的三种形态。', 'Follow one silver-backed leaf through three forms.'),
    intro: bi('艾叶有裂片，叶背常见灰白色茸毛。干叶加工后可制成纤维状艾绒，也可包裹成艾条。针灸与艾灸属于传统医学文化的一部分，并被列入联合国教科文组织人类非物质文化遗产代表作名录。', 'Chinese mugwort has lobed leaves with a silvery underside. Dried leaves can be processed into fibrous moxa floss and wrapped into sticks. Acupuncture and moxibustion are part of traditional medical heritage and appear on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity.'),
    insight: bi('本活动只观察标本、艾绒、未点燃的艾条和展示器具。请保持展品原状。', 'This visit uses only specimens, floss, unlit sticks and display tools. Leave the exhibits as you find them.'),
    specimens: bi('新鲜艾草、干艾叶、艾绒、未点燃艾条与展示用艾灸盒。', 'Fresh mugwort, dried leaves, moxa floss, unlit sticks and a display-only moxa box.'),
    observation: bi('比较鲜叶、干叶、艾绒和艾条。选两种记录形态差异。', 'Compare fresh leaves, dried leaves, floss and sticks. Describe how two of them differ.'),
    placeholder: bi('例如：鲜叶有明显裂片，艾绒看起来轻而蓬松。', 'For example: The fresh leaf has distinct lobes. The floss looks light and fluffy.'),
    sources: [
      { label: 'Digital Flora of Shanghai · Artemisia argyi', url: 'https://shflora.ibiodiversity.net/pages/Artemisia_argyi.html' },
      { label: 'UNESCO Archives · Acupuncture and moxibustion', url: 'https://www.unesco.org/archives/multimedia/document-1667' },
    ],
    tasks: [
      { id: 'forms', kind: 'match', title: bi('叶、绒、条', 'Leaf, floss and stick'), prompt: bi('看过形态演示后，把名称放在对应照片下。', 'Explore the form sequence above, then match names to photos.'), options: [option('roll', '艾条', 'Moxa stick'), option('leaf', '鲜艾叶', 'Fresh mugwort'), option('floss', '艾绒', 'Moxa floss')], targets: [option('first', '标本 A', 'Specimen A', 'floss'), option('second', '标本 B', 'Specimen B', 'mugwort'), option('third', '标本 C', 'Specimen C', 'moxa-roll')] },
      { id: 'scene', kind: 'choice', title: bi('在展示台，你会怎么做？', 'What belongs at the exhibit?'), prompt: bi('选择适合游客自己完成的观察。', 'Pick an activity visitors can do on their own.'), options: [option('light', '点燃艾条', 'Light a moxa stick'), option('observe', '比较标本并阅读标签', 'Compare specimens and read the labels'), option('procedure', '在同伴身上实验', 'Try a procedure on a companion')] },
    ],
    forms: [
      { image: 'mugwort', label: bi('艾叶', 'Mugwort leaf'), clue: bi('沿叶缘找裂片，看看叶背。', 'Follow the lobed edge and look at the underside.') },
      { image: 'floss', label: bi('艾绒', 'Moxa floss'), clue: bi('观察加工后的纤维与蓬松形态。', 'Observe the loose fibres after processing.') },
      { image: 'moxa-roll', label: bi('艾条', 'Moxa stick'), clue: bi('留意纸包裹形成的长圆柱。展品保持未点燃。', 'Notice the paper-wrapped cylinder. Leave the exhibit unlit.') },
    ],
  },
  {
    id: 'tools', tone: 'bronze', latin: 'Materia medica tools', image: 'tools',
    name: bi('传统药具', 'Apothecary Tools'), theme: bi('制备有方', 'The craft of preparation'),
    card: bi('传统药具素材卡', 'Apothecary Tools Material Card'),
    teaser: bi('观察器具的结构，理解称、研、筛的手艺。', 'Explore the shapes behind weighing, grinding and sifting.'),
    intro: bi('传统药具的形状服务于不同工作。戥秤用秤杆和砝码称重，药碾靠滚轮在槽道内研磨，药杵与药臼用来捣碎，药筛用网孔分拣颗粒，传统煎药器具多有盖与壶嘴。', 'Traditional tools are shaped for different jobs. A steelyard balances a beam and a weight. A grinding trough uses a wheel. A pestle crushes in a mortar, a sieve sorts grains by size, and a decoction pot often has a lid and spout.'),
    insight: bi('以展台演示的干料处理为例，先拣选，再称量，随后研磨，最后过筛。', 'In the display’s dry-material workflow, the demonstrator sorts, weighs, grinds and then sifts.'),
    specimens: bi('药碾、药杵与药臼、戥秤、药筛以及有盖煎药器具或模型。', 'A grinding trough, mortar and pestle, steelyard, sieve and lidded decoction pot or models.'),
    observation: bi('选一件器具，描述它的一个关键部件，以及这个部件如何帮助工作。', 'Choose a tool and describe one key part and how it helps the tool do its job.'),
    placeholder: bi('例如：药筛的细网能将不同大小的颗粒分开。', 'For example: The fine mesh of the sieve separates grains of different sizes.'),
    parts: [
      bi('轮与槽道配合，滚动时把材料压碎。', 'The wheel rolls inside the trough to crush material.'),
      bi('握住杵柄，在臼的内凹处捣压。', 'A pestle works against the concave bowl of the mortar.'),
      bi('秤盘与可移动的秤砣在秤杆两侧形成平衡。', 'A hanging pan and a sliding counterweight balance on the beam.'),
      bi('编织筛面的细孔决定通过的颗粒大小。', 'The mesh openings determine which particles pass through.'),
      bi('盖子覆盖壶口，壶嘴便于从器具中倾倒液体。', 'The lid covers the vessel, while the spout guides the pour.'),
    ],
    tasks: [
      { id: 'uses', kind: 'match', title: bi('器具各有其用', 'Give each tool its job'), prompt: bi('将器具拖到对应功能，或先选器具再点功能。', 'Drag each tool to its job, or select a tool and tap a job.'), options: toolOptions, targets: [option('weigh', '平衡称重', 'Balance and weigh'), option('sift', '用网孔筛分', 'Separate with a mesh'), option('pour', '盛装并倾倒液体', 'Hold and pour liquid'), option('crush', '在臼中捣碎', 'Crush in a bowl'), option('grind', '沿槽滚动研磨', 'Grind along a trough')] },
      { id: 'order', kind: 'order', title: bi('排出制备顺序', 'Put preparation in order'), prompt: bi('依次点选步骤，复原展台的干料处理流程。', 'Tap the steps in the order used to prepare dry material at this exhibit.'), options: [option('sift', '过筛', 'Sift'), option('weigh', '称量', 'Weigh'), option('sort', '拣选', 'Sort'), option('grind', '研磨', 'Grind')] },
    ],
  },
];

const preference = (id, zh, en, choices) => ({ id, label: bi(zh, en), options: choices.map(([key, chinese, english]) => option(key, chinese, english)) });
export const routes = [
  { id: 'tea', tone: 'red', image: 'tea', name: bi('本草茶饮师', 'Herbal Tea Maker'), action: bi('搭配与冲泡', 'Pair and infuse'), outcome: bi('一杯专属茶饮', 'A signature infusion'),
    description: bi('用红枣和经过活动审核的食材设计一款茶饮，在呈现中融入四站文化。', 'Design an infusion with jujube and workshop food ingredients, then bring all four stations into the presentation.'),
    preferences: [
      preference('style', '饮品风格', 'Drink style', [['classic', '东方传统', 'Classic Chinese'], ['fresh', '自然清新', 'Garden fresh'], ['minimal', '现代简约', 'Modern minimal']]),
      preference('taste', '口味倾向', 'Taste', [['light', '清淡', 'Light'], ['sweet', '自然甜味', 'Naturally sweet'], ['fruit', '果香', 'Fruity']]),
      preference('priority', '创作偏好', 'Creative priority', [['easy', '简单易制作', 'Easy to make'], ['show', '创意展示', 'Creative presentation'], ['culture', '文化特色', 'Heritage details']]),
    ],
  },
  { id: 'porridge', tone: 'sand', image: 'porridge', name: bi('食养粥品设计师', 'Porridge Designer'), action: bi('组合与摆盘', 'Compose and plate'), outcome: bi('一碗跨文化粥品', 'A cross-cultural bowl'),
    description: bi('以中国粥品为底，借用自己熟悉的早餐记忆，设计一碗有故事的食养粥。', 'Start with a Chinese porridge and bring a memory from your own breakfast table into the bowl.'),
    preferences: [
      preference('base', '粥底', 'Base', [['millet', '小米', 'Millet'], ['rice', '白米', 'Rice']]),
      preference('plating', '摆盘方式', 'Plating', [['circle', '圆形聚拢', 'Circular cluster'], ['line', '留白线条', 'Spare linear arrangement'], ['layers', '分层对比', 'Contrast in layers']]),
      preference('memory', '文化切入点', 'Cultural reference', [['home', '家乡早餐', 'Breakfast at home'], ['festival', '节日餐桌', 'Festive table'], ['travel', '旅途见闻', 'Travel memory']]),
    ],
  },
  { id: 'sachet', tone: 'herb', image: 'sachet', name: bi('本草香囊匠人', 'Herbal Sachet Artisan'), action: bi('配色与手作', 'Assemble and decorate'), outcome: bi('一只手作香囊', 'A handmade sachet'),
    description: bi('从艾叶形态和传统纹样汲取灵感，为香囊选择形状、颜色和系带。', 'Take a cue from mugwort leaves and traditional forms, then choose a shape, palette and tie.'),
    preferences: [
      preference('shape', '外观形状', 'Shape', [['square', '方形', 'Square'], ['round', '圆形', 'Round'], ['leaf', '叶形', 'Leaf']]),
      preference('color', '颜色搭配', 'Palette', [['jade', '青绿与米白', 'Jade and ivory'], ['red', '枣红与浅杏', 'Jujube red and apricot'], ['bronze', '古铜与墨绿', 'Bronze and ink green']]),
      preference('decor', '装饰风格', 'Decoration', [['print', '叶纹印记', 'Leaf print'], ['knot', '传统结饰', 'Traditional knot'], ['label', '标本签', 'Specimen label']]),
      preference('difficulty', '制作难度', 'Difficulty', [['easy', '入门', 'Beginner'], ['guided', '带教进阶', 'Guided detail']]),
    ],
  },
  { id: 'design', tone: 'bronze', image: 'design', name: bi('本草文创设计师', 'Botanical Souvenir Designer'), action: bi('提取与设计', 'Collect and design'), outcome: bi('一件本草纸艺文创', 'A botanical paper collectible'),
    description: bi('把果实、菌核、艾叶和药具重新编排，做成可以随身带走的本草作品。', 'Reassemble fruit, fungus, leaf and craft motifs into a keepsake you can take home.'),
    preferences: [
      preference('format', '作品形式', 'Format', [['bookmark', '书签', 'Bookmark'], ['postcard', '明信片', 'Postcard'], ['tag', '行李挂牌', 'Luggage tag']]),
      preference('style', '图案语言', 'Visual style', [['archive', '典籍标本', 'Field archive'], ['geometry', '现代几何', 'Modern geometry'], ['stamp', '古典印章', 'Seal marks']]),
      preference('story', '想讲的故事', 'Story', [['places', '旅途地名', 'Places on the trail'], ['forms', '四种形态', 'Four forms'], ['table', '一天的餐桌', 'A day at the table']]),
    ],
  },
];

export const regions = [
  { id: 'sichuan', tone: 'herb', name: bi('四川', 'Sichuan'), feature: bi('川产道地药材', 'Regional materia medica'),
    description: bi('从成都平原的川芎栽培出发，了解川产道地药材如何与地方产地、种植经验相联系。', 'Start with chuanxiong cultivation on the Chengdu plain and explore how regional materia medica is shaped by place and growing knowledge.'),
    source: 'https://www.samr.gov.cn/xw/df/art/2024/art_21e219a8860c46cebff7922e533d97df.html' },
  { id: 'yunnan', tone: 'sand', name: bi('云南', 'Yunnan'), feature: bi('傣医药文化', 'Dai cultural heritage'),
    description: bi('西双版纳与德宏的傣医药，体现了地方植物知识与社区传承。可从博物馆展陈和相关非遗资料继续了解。', 'Dai medicine in Xishuangbanna and Dehong connects local plant knowledge with community heritage. Continue through exhibits and intangible heritage records.'),
    source: 'https://www.neac.gov.cn/seac/c100845/201401/1096449.shtml' },
  { id: 'guizhou', tone: 'red', name: bi('贵州', 'Guizhou'), feature: bi('苗医药传承', 'Miao cultural heritage'),
    description: bi('雷山与黔东南的苗医药在国家级非遗名录中留有记录。了解知识如何在山地村落与家庭之间传承。', 'Miao medicine in Leishan and Qiandongnan appears in China’s national intangible heritage inventory. Discover how knowledge is passed through mountain communities.'),
    source: 'https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202012/t20201210_918992.html' },
  { id: 'henan', tone: 'bronze', name: bi('河南', 'Henan'), feature: bi('四大怀药技艺', 'The Huai herb tradition'),
    description: bi('焦作一带的怀山药等物产与当地栽培、制备技艺相连。四大怀药相关技艺收录于国家级非遗名录。', 'Huai yam and related crops around Jiaozuo connect with local cultivation and preparation crafts, recorded in the national intangible heritage inventory.'),
    source: 'https://zwgk.mct.gov.cn/zfxxgkml/fwzwhyc/202012/t20201210_918992.html' },
];
