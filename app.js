"use strict";
const CHARS = new Map(CHAR_RAW.trim().split("\n").map(l => { const [c,z,r,m,w,x] = l.split("|"); return [c,{char:c,zhuyin:z,radical:r,meaning:m,naming:w||"",ext:x==="1"}]; }));
/* 取名、同音字組合只用精選字；教育部常用字擴充的字只供「查字義」使用 */
const CUR_CHARS = [...CHARS.values()].filter(v => !v.ext).map(v => v.char);

const TAGS = ["智慧","平安健康","勇敢堅毅","美麗優雅","自然","花草","光明希望","快樂","品德","成就","珍愛祝福","清冷神秘","氣勢霸氣","古風詩意"];

/* 名字庫：地區|名字|讀音|性別|年代|意義標籤|說明 */
const NAMES = NAME_RAW.trim().split("\n").map(l => { const [c,name,reading,g,e,t,note] = l.split("|"); return {country:c,name,reading,g,eras:e.split(","),tags:t.split(",").filter(Boolean),meaning:note}; });

const COUNTRIES = [["tw","台灣（中文）"],["cn","中國（中文）"],["hk","香港（中文）"],["jp","日本"],["kr","韓國"],["en","英語系（美國等）"],["fr","法國"],["de","德國"],["es","西班牙語系"],["it","義大利"],["ru","俄羅斯"],["nd","北歐"]];
const ERAS = [["","不限"],["classic","古典詩文風"],["old","1950年以前（約民國39年前）"],["50","1950年代（約民國40年代）"],["60","1960年代（約民國50年代）"],["70","1970年代（約民國60年代）"],["80","1980年代（約民國70年代）"],["90","1990年代（約民國80年代）"],["00","2000年代（約民國90年代）"],["10","2010年以後（約民國100年後）"]];
const GENDERS = [["","不限"],["m","男"],["f","女"],["u","其他／中性"]];
const G_LABEL = {m:"男",f:"女",u:"中性"};

/* 花語：花名|季節|花語|意義標籤|取名靈感|提醒 */
const FLOWER_RAW = `
紅玫瑰|全年常見，春季盛|熱烈的愛|珍愛祝福,美麗優雅|玫、瑰|送禮時多表示愛情
白玫瑰|全年常見|純潔、尊敬|品德,美麗優雅|玫、潔|
百合|春夏|純潔、百年好合|珍愛祝福,品德|百合、Lily|
向日葵|夏|仰慕、忠誠、陽光|光明希望,快樂|向陽、葵|
康乃馨|春|母愛、感恩|珍愛祝福,品德|恩、馨|白色常用於追思
滿天星|春|思念、純真|珍愛祝福|星、辰|
鬱金香|春|愛的告白、體貼|珍愛祝福,美麗優雅|郁、馨|不同顏色意思不同
薰衣草|夏|等待愛情、寧靜|平安健康|薰、依|
勿忘草|春夏|別忘記我、真摯的情意|珍愛祝福|憶、念|
櫻花|春|生命之美、純潔高雅|美麗優雅,光明希望|櫻、さくら|花期短，也象徵無常
梅花|冬春|堅忍、高潔|勇敢堅毅,品德|梅、寒|
蘭花|依品種|高雅、君子之風|美麗優雅,品德|蘭、若蘭|
蓮花（荷花）|夏|清廉、純潔|品德,平安健康|蓮、荷|
菊花|秋|高潔、長壽|品德,平安健康|菊、秋|白、黃菊在臺灣常用於喪禮
桂花|秋|榮譽、吉祥|成就|桂、馨|
茉莉|夏|純潔、親切|品德,快樂|茉、莉|
牡丹|春|富貴、圓滿|成就,珍愛祝福|丹、華|
山茶花|冬春|謙遜、理想的愛|品德,美麗優雅|茶、椿|
梔子花|春夏|永恆的愛、約定|珍愛祝福|梔、芷|
繡球花|春夏|團聚、希望（也有善變之說）|光明希望,珍愛祝福|繡、聚|不同來源說法差異大
紫羅蘭|春|永恆的美、信任|美麗優雅|紫、蘿、Violet|
雛菊|春|純真、希望|光明希望,快樂|雛、Daisy|
風信子|春|喜悅、生命活力|快樂|信、欣|紫色有道歉之意
鈴蘭|春|幸福歸來|快樂,珍愛祝福|鈴、蘭|全株有毒，勿入口
桔梗|夏秋|不變的愛、誠實|品德,珍愛祝福|桔、誠|
海芋|春|純潔、優雅|美麗優雅|芋、潔|汁液有毒性
波斯菊|秋|少女的純真、和諧|快樂,自然|秋、櫻|
萱草（金針花）|夏|忘憂、思念母親|快樂,珍愛祝福|萱|傳統的母親花
鳶尾花|春|好消息、使命|光明希望,智慧|鳶、Iris|
蒲公英|春|自由、無法停留的愛|自然,勇敢堅毅|英、蒲|
非洲菊|全年常見|熱情開朗、希望|快樂,光明希望|菲、陽|
芍藥|春|深情、惜別|珍愛祝福,美麗優雅|芍、若|
木槿|夏秋|堅韌、持久的美|勇敢堅毅|槿、瑾|
曇花|夏|剎那的永恆|美麗優雅|曇|花期只有一晚
鳳凰花|夏|離別、思念|珍愛祝福|鳳、凰|常與畢業季連結
油桐花|春夏|情竇初開|自然,美麗優雅|桐|
木蘭（玉蘭）|春|高潔、報恩|品德|蘭、玉|
玫瑰（粉）|全年常見，春季盛|初戀、感謝|珍愛祝福,美麗優雅|玫、瑰、Rose|
洋桔梗|春夏|真誠不變的愛|品德,珍愛祝福|桔、洋|
水仙|冬春|自愛、高潔、吉祥|品德,美麗優雅|仙、水、Narcissus|全株有毒，勿入口
杜鵑花|春|思鄉、節制|珍愛祝福|鵑、杜|部分品種有毒
薔薇|春夏|愛情、思念|美麗優雅,珍愛祝福|薔、薇|
紫藤|春|依戀、沉醉的愛|美麗優雅|藤、紫|種子與豆莢有毒
丁香|春|初戀、回憶|珍愛祝福|丁、香、Lilac|
石榴花|夏|成熟之美、多子多福|珍愛祝福,成就|榴、丹|
梨花|春|純真、不分離的聯想|美麗優雅|梨|因與「離」同音，有人避忌
桃花|春|愛情運、美好|美麗優雅,快樂|桃、夭|
杏花|春|少女、嬌羞|美麗優雅|杏|
海棠|春|美麗、離愁|美麗優雅|棠|
合歡|夏|恩愛、合家歡樂|珍愛祝福,快樂|合、歡|
鳳仙花|夏秋|別碰我（急性子）|勇敢堅毅|鳳、仙|
紫薇|夏秋|長久的好運|成就,珍愛祝福|薇、紫|
月季|全年|美好常在|珍愛祝福|季、月|
夜來香|夏秋|危險的快樂（花語多種）|清冷神秘|夜、香|不同來源說法差異大
曼珠沙華（彼岸花）|秋|分離、思念|清冷神秘|曼、華|全株有毒，常帶死亡聯想
虞美人|春|安慰、生死離別|清冷神秘,美麗優雅|虞、美|
天堂鳥|全年常見|自由、幸福|成就,快樂|鶴、翎|
火鶴花|全年常見|熱情、熱心|快樂|鶴、焱|汁液有刺激性
蝴蝶蘭|春常見|幸福飛來|成就,珍愛祝福|蝶、蘭|
文心蘭（跳舞蘭）|秋冬常見|快樂、隱藏的愛|快樂|舞、蘭|
金盞花|春|別離、悲傷（也有喜悅之說）|清冷神秘|金、盞|
矢車菊|春夏|幸福、遇見|珍愛祝福,清冷神秘|矢、藍|
瑪格麗特|冬春|期待的愛|珍愛祝福|瑪、格、Marguerite|
含羞草|夏|害羞、敏感|美麗優雅|羞、含|
迷迭香|全年常見|回憶、紀念|珍愛祝福,智慧|迷、香、Rosemary|
鼠尾草|夏秋|智慧、尊敬|智慧|Sage|
常春藤|全年|忠誠、永恆|品德,珍愛祝福|藤、Ivy|果實有毒
四葉草|全年|幸運|光明希望,珍愛祝福|葉、Clover|
銀蓮花|春|期待、失戀（花語多種）|清冷神秘|銀、蓮、Anemone|有毒性
番紅花|秋|快樂、節制|快樂|番、緋|
劍蘭（唐菖蒲）|春夏|堅固、步步高升|成就,勇敢堅毅|劍、菖|
飛燕草|春夏|輕盈、自由|自然,快樂|燕、飛|有毒性
紫丁香|春|初戀的感動|美麗優雅|紫、丁|
百日草|夏秋|思念遠方朋友|珍愛祝福|百、日|
牽牛花|夏秋|短暫的愛、堅固情誼|自然|朝、顏|
金銀花|夏|真誠的愛|品德|金、銀|
月見草|夏|默默的愛|清冷神秘|月、見|
蠟梅|冬|高潔、堅毅|勇敢堅毅,品德|臘、梅|種子有毒
忍冬|春夏|奉獻、堅忍|勇敢堅毅|忍、冬|
橙花|春|純潔、新娘的喜悅|珍愛祝福,品德|橙、Neroli|
櫻草|春|青春、希望|光明希望|櫻、Primrose|部分品種接觸會過敏
紫苑|秋|追憶、思念|珍愛祝福,清冷神秘|紫、苑、Aster|
孤挺花（朱頂紅）|春|渴望被愛、喋喋不休|美麗優雅|朱、Amaryllis|鱗莖有毒
黃玫瑰|全年常見|友誼、歉意、嫉妒|快樂,珍愛祝福|玫、黃|西方有時代表嫉妒，送禮前可留意
藍玫瑰|全年常見（染色或改良）|奇蹟、不可能的夢|清冷神秘,光明希望|藍、夢|多為人工染色或改良品種
黑玫瑰|全年常見（深紅品種）|神秘、獨一無二的愛|清冷神秘|玫、墨|實際多為極深的紅色
白百合|春夏|純潔、神聖|品德,美麗優雅|百合、純|常見於婚禮與宗教場合
香水百合|夏|富貴、偉大的愛|珍愛祝福,美麗優雅|馨、香|香氣很濃，室內擺放要留意
葵百合（虎皮百合）|夏|財富、驕傲|氣勢霸氣,成就|虎、葵|
藍雪花|夏秋|冷淡、清涼|清冷神秘,自然|雪、藍|
梔子|夏|永恆的愛、一生守候|珍愛祝福|梔、守|
緬梔（雞蛋花）|夏秋|孕育希望、復活|光明希望,自然|緬、梔|在東南亞常見於寺廟
扶桑花（朱槿）|全年|新鮮的戀情、熱情|快樂,美麗優雅|扶桑、槿|
九重葛|春秋|熱情、堅韌|勇敢堅毅,快樂|葛、重|台灣街頭很常見
仙客來|冬春|內向、羞怯、迎客|品德,美麗優雅|仙、客|
聖誕紅|冬|祝福、慶祝、聖潔|珍愛祝福,快樂|紅、聖|汁液有刺激性，避免讓寵物誤食
長壽花|冬春|大吉大利、長命百歲|平安健康,珍愛祝福|壽、長|
蟹爪蘭|冬|好運、鴻運當頭|珍愛祝福|蘭|
君子蘭|冬春|高貴、君子之風|品德,成就|君、蘭|
報歲蘭|冬|迎春、報喜|珍愛祝福,光明希望|歲、蘭|
春蘭|春|高雅、謙遜|品德,古風詩意|蘭、春|
蕙蘭|春|高潔、賢德|品德,古風詩意|蕙、蘭|「蕙質蘭心」形容女子美好
石斛蘭|春|歡迎、祝福、慈愛|珍愛祝福|斛、蘭|
嘉德麗雅蘭|秋冬|高貴、敬愛|美麗優雅,成就|嘉、麗|有「洋蘭之后」之稱
萬代蘭|全年|卓越、雍容|成就,美麗優雅|萬、代|
鶴頂蘭|春|高升、吉祥|成就,珍愛祝福|鶴、頂|
文殊蘭|夏|與君同行、堅貞|品德,珍愛祝福|文、殊|
大花蕙蘭|冬春|富貴、豐盛|成就,珍愛祝福|蕙|
朱頂蘭|春|渴望被愛、驕傲|美麗優雅|朱|和孤挺花是同一類
金魚草|春夏|活潑、繁榮|快樂|金、魚|
三色堇|冬春|思念、沉思|珍愛祝福,清冷神秘|堇、思|英文 pansy 源自法語「思念」
堇菜（紫花地丁）|春|謙虛、誠實|品德,自然|堇|
香堇菜|春|謙遜、真愛|品德,珍愛祝福|堇、香|
夕顏（葫蘆花）|夏|夜晚、短暫的美|清冷神秘,古風詩意|夕、顏|日本古典文學常見
朝顏（牽牛花）|夏|短暫的愛、愛情永固|古風詩意|朝、顏|
晝顏（打碗花）|夏|羈絆、溫柔|清冷神秘|晝、顏|
睡蓮|夏|清純、潔淨|品德,自然|蓮、睡|
王蓮|夏|自強、守護|勇敢堅毅,自然|蓮|葉子大到能托起小孩
並蒂蓮|夏|夫妻恩愛|珍愛祝福,古風詩意|並、蓮|一莖上開兩朵花，罕見
千屈菜|夏|孤獨、悲傷的愛|清冷神秘|千、屈|
大理花|夏秋|華麗、感謝|美麗優雅,成就|麗、華|
天竺葵|春夏|幸福在你身邊|快樂,珍愛祝福|葵、竺|
秋海棠|秋|苦戀、單戀|清冷神秘,古風詩意|海棠、秋|
垂絲海棠|春|溫和、美麗|美麗優雅,古風詩意|絲、棠|
貼梗海棠|春|平凡、早熟|自然|棠|
金絲桃|夏|閃耀、悲哀中的光|光明希望|絲、桃|
石竹|春夏|純潔的愛、才能|品德,智慧|竹、石|
香石竹|春|母愛|珍愛祝福|石竹|康乃馨的另一個名字
美人蕉|夏秋|堅實的未來、快樂|快樂,勇敢堅毅|蕉|
萬壽菊|夏秋|健康長壽、友情|平安健康,快樂|壽、菊|
千日紅|夏秋|永恆的愛、不朽|珍愛祝福|千、日|乾燥後顏色能保存很久
雞冠花|夏秋|熱情、真摯的愛|勇敢堅毅,快樂|冠|
鳳尾花（青葙）|夏秋|真摯、永不褪色的戀情|珍愛祝福|鳳|
紫茉莉（煮飯花）|夏秋|臆測、猜忌|自然|茉、莉|傍晚開花，舊時用來看時間煮飯
晚香玉|夏秋|危險的快樂、夜之香|清冷神秘|晚、香|
茉莉（白）|夏|你是我的、清純|品德,珍愛祝福|茉、莉|
桂花（金桂）|秋|吉祥、崇高|珍愛祝福,成就|桂、金|「蟾宮折桂」比喻考試高中
丹桂|秋|收穫、榮耀|成就|丹、桂|
四季桂|全年|長久、平安|平安健康|桂|
臘梅|冬|慈愛、高尚的心靈|品德,勇敢堅毅|梅、臘|
紅梅|冬春|堅貞、傲骨|勇敢堅毅,古風詩意|梅、紅|
白梅|冬春|清雅、高潔|品德,清冷神秘|梅、白|
綠萼梅|冬春|清高、淡雅|清冷神秘,古風詩意|萼、梅|
山櫻花|冬春|熱情、生命|快樂,光明希望|櫻|台灣原生，花色桃紅
吉野櫻|春|純潔、高尚|品德,美麗優雅|櫻、吉|
八重櫻|春|豐盛、端莊|美麗優雅|櫻、重|
垂枝櫻|春|優美、溫柔|美麗優雅,古風詩意|櫻|
河津櫻|冬春|早春的喜悅|光明希望,快樂|櫻、津|
李花|春|純潔、清白|品德|李、白|
杏花（白）|春|少女的慕情|美麗優雅,古風詩意|杏|
蘋果花|春|名聲、誘惑|美麗優雅|蘋|
橘子花|春|純潔、新娘的喜悅|珍愛祝福,品德|橘|西方婚禮常用
檸檬花|春|誠實的愛、熱心|品德|檸|
柚子花|春|圓滿、團圓|珍愛祝福,平安健康|柚、圓|
咖啡花|春|一起享受|快樂|啡|
茶花（白）|冬春|理想的愛、謙讓|品德,美麗優雅|茶、白|
油菜花|春|加油、快樂|快樂,光明希望|菜|
苦楝花|春|思念、堅毅|勇敢堅毅,清冷神秘|楝|台灣春天常見淡紫色小花
阿勃勒|夏|金色年華、成功|成就,光明希望|勃、金|花串像黃金雨
黃花風鈴木|春|感謝、豐收|快樂,成就|鈴、風|
紅花風鈴木|春|熱情、溫柔|快樂|鈴|
藍花楹|春夏|寧靜、深遠的懷念|清冷神秘,古風詩意|楹、藍|
羊蹄甲|春|勇敢、優雅|勇敢堅毅,美麗優雅|甲|
木棉花|春|珍惜身邊人、英雄|勇敢堅毅,珍愛祝福|棉、木|又叫英雄樹
流蘇花|春|開放、清白|品德,自然|蘇、流|開花時像下雪
欒樹|秋|堅強、守候|勇敢堅毅|欒|秋天會由黃花轉成紅果
相思樹花|春|相思、思念|珍愛祝福,古風詩意|相思|
野薑花|夏秋|信賴、高潔、自由|品德,自然|薑、野|
月桃花|春夏|富貴、吉祥|珍愛祝福,自然|桃、月|台灣原生
百子蓮|夏|愛情降臨|珍愛祝福|蓮、百|
孔雀草|夏秋|爽朗、活潑|快樂|雀|
波斯菊（白）|夏秋|純潔、少女的心|品德,美麗優雅|波、菊|
秋英（波斯菊）|秋|秩序、和諧|品德,自然|秋、英|日本稱秋櫻
金雞菊|夏|競爭心、上進|成就,勇敢堅毅|菊|
黑心菊（金光菊）|夏秋|公正、正義|品德|菊|
松果菊|夏|懷念過去、健康|平安健康|菊|
洋甘菊|春夏|逆境中的活力|勇敢堅毅,平安健康|甘、菊|也常用來泡茶
翠菊|夏秋|追想、可靠的愛|珍愛祝福|翠、菊|
白菊|秋|真實、誠懇|品德|菊、白|在華人地區多用於追思
黃菊|秋|高潔、長壽|平安健康,品德|菊、黃|
大波斯菊|秋|自由、浪漫|自然|菊|
金魚花|全年|有朝氣|快樂|魚|
薄荷|夏|德行、溫暖的心|品德,平安健康|荷、薄|
百里香|夏|勇氣、活力|勇敢堅毅|百、香|
羅勒（九層塔）|夏|好心願、祝福|珍愛祝福|羅|
迷迭香（白）|春|回憶、忠誠|品德,珍愛祝福|迭、香|
香雪球|春秋|優美、超越美|美麗優雅|雪、香|
雪割草|冬春|信賴、堅強|勇敢堅毅,清冷神秘|雪|
雪花蓮|冬春|希望、安慰|光明希望,清冷神秘|雪、蓮|雪還沒融化就開花
福壽草|冬|幸福、長壽|平安健康,珍愛祝福|福、壽|
聖誕玫瑰（鐵筷子）|冬|追憶、安慰|清冷神秘|玫|
冬青|冬|堅定、先見之明|勇敢堅毅,智慧|青、冬|
槲寄生|冬|祝福、平安、戀愛|珍愛祝福|寄|西方聖誕節常掛在門上
金合歡|春|祕密的愛、友情|珍愛祝福,清冷神秘|合、歡|
銀荊（含羞草）|春|堅強、敏感|勇敢堅毅|荊、銀|
曼陀羅|夏秋|不可預知的愛|清冷神秘|曼、羅|全株有毒，只宜觀賞
白曼珠沙華|秋|思念、重逢|清冷神秘,古風詩意|珠、沙|
石蒜|秋|分離、回憶|清冷神秘|蒜|
鬱金香（紫）|春|永恆的愛|珍愛祝福|鬱、金|
鬱金香（白）|春|純情、純潔|品德|鬱、金|
鬱金香（黃）|春|開朗、高雅|快樂,美麗優雅|鬱、金|
風信子（藍）|春|淡淡的愛、恆心|清冷神秘|風、信|
風信子（紫）|春|悲傷、憂鬱的愛|清冷神秘|風、信|
陸蓮花|春|受歡迎、魅力|美麗優雅,快樂|陸、蓮|又叫芹葉牡丹
洋牡丹|春|迷人、華麗|美麗優雅|牡丹|陸蓮花的另一個名字
黑種草|春夏|夢中的愛、困惑|清冷神秘|種|
勿忘我（藍）|春|永恆的記憶、真愛|珍愛祝福|勿忘|
琉璃苣|夏|勇氣、鼓勵|勇敢堅毅|琉、璃|
藍星花|夏|互相信賴|品德|星、藍|
星辰花（勿忘我）|全年|永不變心|珍愛祝福|星、辰|
滿天星（粉）|全年|關心、純潔的心|品德,珍愛祝福|星|
千鳥草|春夏|輕快、清明|自然,快樂|鳥、千|飛燕草的另一個名字
鈴鐺花|夏|感謝、誠實|品德|鈴|
風鈴草|夏|溫柔的愛、感謝|珍愛祝福|鈴、風|
吊鐘花|春|熱心、好品味|品德|鐘|
倒掛金鐘|春夏|熱烈的心|快樂|鐘、金|
燈籠花|全年|招財、好運|珍愛祝福|燈|
炮仗花|冬春|喜慶、紅紅火火|快樂,珍愛祝福|炮|
凌霄花|夏|名譽、志向高遠|成就,古風詩意|凌、霄|
金銀花（忍冬）|春夏|真愛、誠實|品德,珍愛祝福|金、銀|
使君子|夏|期待、志同道合|品德|君|
桑花|春|智慧、勤勉|智慧|桑|
楓葉|秋|堅毅、珍藏的回憶|勇敢堅毅,古風詩意|楓|
銀杏|秋|長壽、堅韌|平安健康,勇敢堅毅|杏、銀|
竹|全年|氣節、謙虛|品德,勇敢堅毅|竹|
松|全年|長壽、堅貞|平安健康,勇敢堅毅|松|
柏|全年|長青、正直|品德|柏|
柳|春|依依不捨、離別|清冷神秘,古風詩意|柳|古人折柳送別
蘆葦|秋|堅韌、信賴|勇敢堅毅|蘆、葦|
芒花|秋|活力、隨遇而安|自然|芒|
狗尾草|夏秋|暗戀、堅忍|自然,清冷神秘|尾|
蒲葦|秋|堅韌、守信|勇敢堅毅,品德|蒲、葦|
香蒲|夏|順從、和睦|自然|蒲|
滿天星（白）|全年|配角的愛、思念|珍愛祝福,清冷神秘|星|
蕾絲花|春夏|惹人憐愛、細緻|美麗優雅|蕾|
紫羅蘭（白）|春|讓我們把握機會|光明希望|羅、蘭|
桔梗（白）|夏|永恆的愛、真誠|珍愛祝福,品德|桔、梗|
龍膽花|秋|正義、愛上憂傷的你|品德,清冷神秘|龍|
龍吐珠|夏|互相思念|珍愛祝福|珠、龍|
鳶蘿|夏秋|好管閒事、熱情|快樂|蘿|
牽牛花（藍）|夏|愛情永固、平靜|珍愛祝福|牽|
晚櫻|春|淡雅、優美|美麗優雅|櫻|
海桐花|春|記得我|珍愛祝福|桐、海|
油桐花（五月雪）|春夏|情竇初開、純潔|美麗優雅,古風詩意|桐|
雪柳|春|殊勝、靜靜的愛|清冷神秘|雪、柳|
繡線菊|春|努力、祈求|勇敢堅毅|繡|
棣棠花|春|高貴、崇高|成就,美麗優雅|棣、棠|
連翹|春|希望、魔法|光明希望|翹、連|
迎春花|冬春|相愛到永遠、希望|光明希望,珍愛祝福|迎、春|
瑞香|冬春|吉祥、榮譽|珍愛祝福,成就|瑞、香|
結香|冬春|喜結良緣|珍愛祝福|結、香|
水晶蘭|夏|奇蹟、純潔|清冷神秘|晶|全株透明白色，生長在森林底層
冰島罌粟|春|慰藉、安慰|清冷神秘|罌|
罌粟花（紅）|春夏|安慰、紀念|清冷神秘|罌|西方用來紀念陣亡者
麥桿菊|全年|永恆的記憶|珍愛祝福|麥|
天人菊|夏|團結、同心協力|勇敢堅毅,品德|天、人|澎湖縣花
長春花|全年|愉快的回憶、青春常駐|快樂,平安健康|長春|
日日春|全年|快樂、堅強|快樂,勇敢堅毅|日、春|
繁星花|全年|眾望所歸、希望|光明希望|繁、星|
馬纓丹|全年|家族和睦、嚴格|品德|纓|
仙丹花|全年|祝福、熱情|珍愛祝福|丹、仙|
沙漠玫瑰|春夏|愛你到永遠、堅強|勇敢堅毅,珍愛祝福|漠、玫|
仙人掌花|夏|堅強、外剛內柔|勇敢堅毅|仙|
曇華（月下美人）|夏秋|剎那的美、一瞬永恆|清冷神秘,古風詩意|曇|
夜合花|夏|恩愛、圓滿|珍愛祝福|夜、合|
含笑花|春|含蓄、矜持|品德,美麗優雅|含、笑|
白玉蘭|春夏|純潔、高尚|品德|玉、蘭|
紫玉蘭|春|自然之美、高貴|美麗優雅,自然|玉、蘭|
荷包牡丹|春|答應追求、愛心|珍愛祝福|荷|
牡丹（白）|春|高潔、富貴|品德,成就|牡丹|
芍藥（粉）|春|害羞、依依不捨|美麗優雅,古風詩意|芍、藥|古人以芍藥贈別
紫斑風鈴草|夏|感謝、正義|品德|鈴|
金盞菊|春|離別的悲傷、迷戀|清冷神秘|盞|
雛菊（白）|春|天真、和平|品德,快樂|雛|
蒲公英（白絨球）|春夏|停不了的愛、自由|自然,光明希望|蒲|
酢漿草|春秋|璀璨的心、愛國|快樂,自然|漿|
三葉草|春夏|祈禱、約定|珍愛祝福|葉|
芙蓉|秋|纖細之美、早熟|美麗優雅,古風詩意|芙、蓉|
木芙蓉|秋|貞操、純潔|品德|芙、蓉|
水芙蓉（荷）|夏|出汙泥而不染|品德,古風詩意|芙、蓉|
蜀葵|夏|夢、溫和|美麗優雅|葵、蜀|
錦葵|夏|說服、溫和|品德|錦、葵|
黃槐|夏秋|思念、回憶|清冷神秘|槐|
槐花|夏|吉祥、平安|平安健康,珍愛祝福|槐|
桑葚花|春|智慧、生命|智慧,自然|桑|
葡萄|夏|醉、信賴|快樂|萄|
石楠花|春|威嚴、莊重|氣勢霸氣|楠、石|
杜若|夏|恆久的思念|古風詩意,清冷神秘|杜、若|《楚辭》常見的香草
白芷|夏|清芬、高潔|古風詩意,品德|芷|《楚辭》香草
江蘺|夏|高潔、清香|古風詩意|蘺、江|《楚辭》香草
蘼蕪|春|思念、離別|古風詩意,清冷神秘|蘼、蕪|
荼蘼|春末夏初|末路之美、最後的愛|清冷神秘,古風詩意|荼、蘼|「開到荼蘼花事了」
辛夷|春|友誼、自然|古風詩意,自然|辛、夷|
薜荔|夏|堅貞|古風詩意|薜、荔|
菖蒲|夏|信仰者的幸福、驅邪|平安健康|菖、蒲|端午節習俗會掛菖蒲
艾草|夏|平安、驅邪|平安健康|艾|
茱萸|秋|思念親人、避邪|珍愛祝福,古風詩意|茱、萸|「遍插茱萸少一人」
`;
const FLOWERS = FLOWER_RAW.trim().split("\n").map(l => { const [name,season,language,t,ideas,note] = l.split("|"); return {name,season,language,tags:t.split(","),ideas,note}; });

const $ = id => document.getElementById(id);
function h(tag, props, ...kids){
  const el = document.createElement(tag);
  for (const [k,v] of Object.entries(props||{})) {
    if (k === "on") for (const [ev,fn] of Object.entries(v)) el.addEventListener(ev,fn);
    else if (k in el) el[k] = v; else el.setAttribute(k,v);
  }
  for (const k of kids.flat(Infinity)) if (k !== null && k !== undefined && k !== false) el.append(k);
  return el;
}
const str = v => typeof v === "string" ? v : (v === null || v === undefined ? "" : String(v));
const isHan = c => /\p{Script=Han}/u.test(c);
const isZh = c => ["tw","cn","hk"].includes(c);

/* 收藏 */
const FKEY = "huazi-fav";
let favs = [];
try { const s = JSON.parse(localStorage.getItem(FKEY)); if (Array.isArray(s)) favs = s; } catch {}
const favKey = n => n.country + "|" + (n.surname||"") + n.name + (n.middle ? "|"+n.middle.name : "");
/* 收藏的字 */
const FCKEY = "huazi-fav-chars";
let favChars = [];
try { const s = JSON.parse(localStorage.getItem(FCKEY)); if (Array.isArray(s)) favChars = s.filter(x => typeof x === "string"); } catch {}
const favTotal = () => favs.length + favChars.length;
function toggleFavChar(c){
  const i = favChars.indexOf(c);
  if (i >= 0) favChars.splice(i,1); else favChars.push(c);
  try { localStorage.setItem(FCKEY, JSON.stringify(favChars)); } catch {}
  $("favCount").textContent = favTotal();
  document.querySelectorAll("[data-favc]").forEach(paintFavChar);
  renderFavs();
}
function paintFavChar(b){ const on = favChars.includes(b.dataset.favc); setBtn(b, on ? "heartOn" : "heart", "", on ? "已收藏「"+b.dataset.favc+"」（再按一下取消）" : "收藏「"+b.dataset.favc+"」"); b.classList.add("favbtn"); b.setAttribute("aria-pressed", on); }
const favCharBtn = c => { const b = h("button",{type:"button",on:{click:()=>toggleFavChar(c)}}); b.dataset.favc = c; paintFavChar(b); return b; };
function toggleFav(n){
  const i = favs.findIndex(f => favKey(f) === favKey(n));
  if (i >= 0) favs.splice(i,1); else favs.push(n);
  try { localStorage.setItem(FKEY, JSON.stringify(favs)); } catch {}
  $("favCount").textContent = favTotal();
  document.querySelectorAll("[data-fav]").forEach(b => paintFav(b, b.dataset.fav));
  renderFavs();
}
function paintFav(b,key){ const on = favs.some(f => favKey(f) === key); setBtn(b, on ? "heartOn" : "heart", "", on ? "已收藏（再按一下取消）" : "收藏"); b.classList.add("favbtn"); b.setAttribute("aria-pressed", on); }

const SUR_FIRST = ["jp","kr","vn"];
function fullName(n){
  const mid = n.middle ? n.middle.name : "";
  let s = n.surname || "";
  const given = mid && !SUR_FIRST.includes(n.country) ? n.name + " " + mid : n.name;
  if (!s) return mid ? (n.country === "vn" ? mid + " " + n.name : given) : n.name;
  if (n.country === "ru" && n.g === "f" && /(ов|ев|ёв|ин)$/.test(s)) s += "а";
  if (n.country === "kr" || isZh(n.country)) return s + n.name;
  if (n.country === "ru" && n.g === "f") s = s.replace(/ский$/,"ская").replace(/ный$/,"ная");
  if (n.country === "vn") return [s,mid,n.name].filter(Boolean).join(" ");
  return (SUR_FIRST.includes(n.country) ? s + " " + n.name : given + " " + s).trim();
}
/* 外國姓氏中譯（俄文為「男式/女式」） */
const SUR_TR = {
nd:"Johansson:約翰松,Andersson:安德松,Hansen:漢森,Nielsen:尼爾森,Johansen:約翰森,Lindqvist:林德奎斯特,Bergström:伯格斯特倫",
en:"Smith:史密斯,Johnson:詹森,Williams:威廉斯,Brown:布朗,Jones:瓊斯,Miller:米勒,Davis:戴維斯,Wilson:威爾森,Taylor:泰勒,Anderson:安德森,Thomas:湯瑪斯,Moore:摩爾,Martin:馬丁,Clark:克拉克,Lewis:路易斯,Walker:沃克,Hall:霍爾,Young:楊,King:金恩,Wright:萊特,Ashdown:艾許當,Fairchild:費爾柴爾德,Holloway:哈洛威,Thorne:索恩,Winslow:溫斯洛,Ashford:艾許福德,Blackwood:布萊克伍德,Whitlock:惠特洛克,Sinclair:辛克萊,Hawthorne:霍桑,Ravenscroft:雷文斯克羅夫特,Everhart:艾佛哈特,Lockwood:洛克伍德,Sterling:史特林,Pemberton:彭伯頓,Harrow:哈羅,Vale:維爾,Mercer:默瑟,Wren:雷恩,Carrow:卡羅",
fr:"Martin:馬丹,Bernard:貝爾納,Dubois:杜布瓦,Thomas:托馬,Robert:羅貝爾,Petit:佩蒂,Richard:里夏爾,Durand:杜朗,Leroy:勒華,Moreau:莫羅,Simon:西蒙,Laurent:羅蘭,Lefebvre:勒費弗爾,Michel:米歇爾,Roux:魯,David:達維,Bertrand:貝特朗,Fournier:富尼耶,Girard:吉拉爾,Bonnet:博內,Delacroix:德拉克洛瓦,Beaumont:博蒙,Rousselot:魯斯洛,Beauvais:博韋,Villeneuve:維勒納夫,Montclair:蒙克萊爾,Lacroix:拉克魯瓦,Chevalier:舍瓦利耶,Desrosiers:德羅齊耶,Valois:瓦盧瓦,Beaulieu:博利厄,Delorme:德洛姆,Saint-Clair:聖克萊爾,Montreuil:蒙特勒伊,Aubert:奧貝爾,Lenoir:勒努瓦",
de:"Müller:穆勒,Schmidt:施密特,Schneider:施奈德,Fischer:費雪,Weber:韋伯,Meyer:邁爾,Rosenthal:羅森塔爾,Sommerfeld:索末菲,Falkenberg:法爾肯貝格",
es:"García:加西亞,Rodríguez:羅德里格斯,González:岡薩雷斯,Fernández:費南德茲,López:羅培茲,Martínez:馬丁尼茲,Villaseñor:比利亞塞尼奧爾,Montenegro:蒙特內格羅,Santillán:桑蒂揚",
it:"Rossi:羅西,Russo:魯索,Ferrari:法拉利,Esposito:埃斯波西托,Bianchi:比安奇,Romano:羅馬諾,Belvedere:貝爾韋代雷,Montefiore:蒙特菲奧雷,Castellani:卡斯特拉尼",
kr:"김:金,이:李,박:朴,최:崔,정:鄭,강:姜,조:趙,윤:尹,장:張,임:林,남궁:南宮,선우:鮮于,황보:皇甫,제갈:諸葛",
ru:"Иванов:伊萬諾夫/伊萬諾娃,Смирнов:斯米爾諾夫/斯米爾諾娃,Кузнецов:庫茲涅佐夫/庫茲涅佐娃,Попов:波波夫/波波娃,Соколов:索科洛夫/索科洛娃,Петров:彼得羅夫/彼得羅娃,Васильев:瓦西里耶夫/瓦西里耶娃,Михайлов:米哈伊洛夫/米哈伊洛娃,Новиков:諾維科夫/諾維科娃,Фёдоров:費奧多羅夫/費奧多羅娃,Морозов:莫羅佐夫/莫羅佐娃,Волков:沃爾科夫/沃爾科娃,Алексеев:阿列克謝耶夫/阿列克謝耶娃,Лебедев:列別傑夫/列別傑娃,Семёнов:謝苗諾夫/謝苗諾娃,Орлов:奧爾洛夫/奧爾洛娃,Вяземский:維亞澤姆斯基/維亞澤姆斯卡婭,Оболенский:奧博連斯基/奧博連斯卡婭,Белозерский:別洛焦爾斯基/別洛焦爾斯卡婭,Воронцов:沃龍佐夫/沃龍佐娃,Шереметев:舍列梅捷夫/舍列梅捷娃,Зимин:濟明/濟明娜,Снегирёв:斯涅吉廖夫/斯涅吉廖娃,Громов:格羅莫夫/格羅莫娃,Чернов:切爾諾夫/切爾諾娃,Ястребов:亞斯特列博夫/亞斯特列博娃,Соболевский:索博列夫斯基/索博列夫斯卡婭,Заречный:扎列奇內/扎列奇娜雅"
};
const pairs = t => new Map(t.split(",").map(x => x.split(":")));
for (const k in SUR_TR) SUR_TR[k] = pairs(SUR_TR[k]);
const KR_ZH = pairs("민준:敏俊,서준:瑞俊,도윤:道允,지훈:智勳,서연:瑞妍,하윤:夏允,지우:智友,하늘:哈訥,아름:雅凜,가온:佳溫,라온:拉溫,윤슬:允瑟,영수:英洙,영호:英鎬,성호:成鎬,영철:英哲,정호:正浩,상훈:相勳,성민:成旻,정훈:正勳,현우:賢宇,동현:東賢,준호:俊昊,민수:敏洙,상현:相賢,재현:在賢,승현:勝賢,건우:建宇,우진:宇鎮,시우:時雨,예준:藝俊,주원:周元,유준:有俊,은우:恩宇,이준:利俊,선우:善宇,정우:政宇,태양:太陽,태민:泰民,태현:泰賢,진우:振宇,민호:敏鎬,영진:英振,광수:光洙,경호:景浩,승우:勝宇,지환:智煥,한결:韓潔,마루:瑪露,이안:利安,로운:路雲,새벽:曉,바다:海,나무:娜木,구름:雲,별:星,달래:達萊,보라:寶羅,슬기:瑟琪,아라:雅羅,이슬:怡瑟,다솜:多率,나래:娜萊,한별:韓星,초롱:草籠,보람:寶藍,새롬:世露,예나:藝娜,영자:英子,순자:順子,정숙:貞淑,영숙:英淑,미숙:美淑,미경:美京,경희:京姬,은주:恩珠,은정:恩貞,미영:美英,지영:智英,현정:賢貞,수진:秀珍,혜진:惠珍,지은:智恩,민지:旼智,유진:宥真,예지:藝智,수빈:秀彬,채원:彩媛,지민:智旼,서윤:瑞允,지아:智雅,하은:夏恩,지유:智柔,수아:秀雅,아린:雅潾,소율:昭律,예린:藝潾,채은:彩恩,시아:詩雅,윤아:潤雅,소희:昭熙,다은:多恩,가은:佳恩,서아:瑞雅,은서:恩瑞,설아:雪雅,설화:雪花,월하:月下,청아:清雅,운:雲,휘:輝,율:律,현:賢,강:剛,빈:彬,지원:志源,서진:瑞眞,하람:夏嵐,시원:時源,유하:柔河,다온:多溫,하랑:夏朗,도하:道河");
/* 中間名 */
const MID_COUNTRIES = ["en","fr","de","es","it","nd","ru"];
/* 俄文父稱：父親名:男式:男式中譯:女式:女式中譯 */
const PATRONYMS = "Иван:Иванович:伊萬諾維奇:Ивановна:伊萬諾芙娜,Андрей:Андреевич:安德烈耶維奇:Андреевна:安德烈耶芙娜,Алексей:Алексеевич:阿列克謝耶維奇:Алексеевна:阿列克謝耶芙娜,Михаил:Михайлович:米哈伊洛維奇:Михайловна:米哈伊洛芙娜,Павел:Павлович:帕夫洛維奇:Павловна:帕夫洛芙娜,Пётр:Петрович:彼得羅維奇:Петровна:彼得羅芙娜,Олег:Олегович:奧列戈維奇:Олеговна:奧列戈芙娜,Юрий:Юрьевич:尤里耶維奇:Юрьевна:尤里耶芙娜,Фёдор:Фёдорович:費奧多羅維奇:Фёдоровна:費奧多羅芙娜,Константин:Константинович:康斯坦丁諾維奇:Константиновна:康斯坦丁諾芙娜,Лев:Львович:利沃維奇:Львовна:利沃芙娜,Роман:Романович:羅曼諾維奇:Романовна:羅曼諾芙娜,Виктор:Викторович:維克托羅維奇:Викторовна:維克托羅芙娜,Александр:Александрович:亞歷山德羅維奇:Александровна:亞歷山德羅芙娜,Дмитрий:Дмитриевич:德米特里耶維奇:Дмитриевна:德米特里耶芙娜,Ярослав:Ярославович:雅羅斯拉沃維奇:Ярославовна:雅羅斯拉沃芙娜,Всеволод:Всеволодович:弗謝沃洛多維奇:Всеволодовна:弗謝沃洛多芙娜,Мирон:Миронович:米羅諾維奇:Мироновна:米羅諾芙娜,Тимофей:Тимофеевич:季莫費耶維奇:Тимофеевна:季莫費耶芙娜,Руслан:Русланович:魯斯蘭諾維奇:Руслановна:魯斯蘭諾芙娜".split(",").map(x => x.split(":"));

const nameZh = n => n.country === "kr" ? KR_ZH.get(n.name) || "" : n.country === "jp" ? "" : ((n.reading||"").match(/[\p{Script=Han}／]+/u) || [""])[0];
const femRu = x => x.replace(/(ов|ев|ёв|ин)$/,"$1а").replace(/ский$/,"ская").replace(/ный$/,"ная");
function surZh(n){
  const map = SUR_TR[n.country], x = n.surname;
  if (!map || !x) return "";
  for (const [k,v] of map) {
    if (n.country !== "ru") { if (k.toLowerCase() === x.toLowerCase()) return v; continue; }
    const [m,f] = v.split("/");
    if (x === k) return n.g === "f" ? f : m;
    if (x === femRu(k)) return f;
  }
  return "";
}
/* 中文譯名那一行 */
function zhLine(n){
  const given = nameZh(n), mid = n.middle ? n.middle.zh : "", sur = surZh(n);
  if (!given && !sur) return "";
  const missing = [n.middle && !mid ? "中間名" : "", n.surname && !sur ? "姓" : ""].filter(Boolean);
  const g = given || n.name, m = n.middle ? mid || n.middle.name : "", f = n.surname ? sur || n.surname : "";
  const parts = SUR_FIRST.includes(n.country) ? [f,m,g] : [g,m,f];
  return "中文：" + parts.filter(Boolean).join(["kr","vn"].includes(n.country) ? "" : "・") + (missing.length ? "（"+missing.join("、")+"沒有內建中譯）" : "");
}
function ownMiddle(c){
  if ($("midMode").value !== "own" || !MID_COUNTRIES.includes(c)) return null;
  const x = $("midname").value.trim(); if (!x) return null;
  const hit = NAMES.find(n => n.country === c && n.name.toLowerCase() === x.toLowerCase());
  const pat = c === "ru" && PATRONYMS.flatMap(p => [[p[1],p[2]],[p[3],p[4]]]).find(v => v[0] === x);
  return {name:x, zh: pat ? pat[1] : hit ? nameZh(hit) : ""};
}
function randomMiddle(n, rarity){
  const ok = g => g === "u" || g === n.g;
  if (n.country === "ru") { const p = rand(PATRONYMS), f = n.g === "f"; return {name:p[f?3:1], zh:p[f?4:2]}; }
  let pool = NAMES.filter(x => x.country === n.country && x.name !== n.name && ok(x.g));
  const byRarity = pool.filter(x => !rarity || (rarity === "rare") === RARE_NAMES.has(x.name));
  if (byRarity.length) pool = byRarity;
  if (!pool.length) return null;
  const m = rand(pool); return {name:m.name, zh:nameZh(m)};
}

function foreignLines(n,reading){
  const line = zhLine(n);
  let roman = reading;
  if (line && n.country === "kr") roman = reading.replace(/（.*）/,"");
  else if (line && nameZh(n)) roman = reading.replace(nameZh(n),"").trim();
  return [roman ? h("div",{className:"small"},roman) : null, line ? h("div",null,line) : null];
}
/* 語音：用瀏覽器內建的朗讀功能 */
const TTS = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
if (TTS) speechSynthesis.getVoices();
const VOICE_LANG = {tw:"zh-TW",cn:"zh-CN",hk:"zh-TW",jp:"ja-JP",kr:"ko-KR",en:"en-US",fr:"fr-FR",de:"de-DE",es:"es-ES",it:"it-IT",ru:"ru-RU",nd:"sv-SE"};
const LANG_NAME = {zh:"中文",yue:"粵語",ja:"日文",ko:"韓文",en:"英文",fr:"法文",de:"德文",es:"西班牙文",it:"義大利文",ru:"俄文",sv:"瑞典文（北歐）"};
/* 多音姓氏：朗讀時換成同音字，畫面文字不變 */
const SAY_SUR = pairs("單:善,仇:球,解:謝,華:化,任:人,查:渣,樂:月,燕:煙,紀:幾,曾:增,翟:宅,繆:妙,應:英,區:歐,郗:西,賁:肥,柏:伯,宓:福,乜:聶,相:向,隗:偉,冼:顯,令狐:零狐,長孫:掌孫,万俟:莫其,尉遲:玉遲");
/* 日文姓氏讀音 */
const JP_KANA = pairs("佐藤:さとう,鈴木:すずき,高橋:たかはし,田中:たなか,伊藤:いとう,渡辺:わたなべ,山本:やまもと,中村:なかむら,小林:こばやし,加藤:かとう,斎藤:さいとう,松本:まつもと,井上:いのうえ,木村:きむら,清水:しみず,山口:やまぐち,池田:いけだ,阿部:あべ,橋本:はしもと,石川:いしかわ,小鳥遊:たかなし,月見里:やまなし,東雲:しののめ,如月:きさらぎ,御手洗:みたらい,四月一日:わたぬき,神代:かみしろ,一条:いちじょう,九条:くじょう,西園寺:さいおんじ,伊集院:いじゅういん,勅使河原:てしがわら,五十嵐:いがらし,橘:たちばな,黒崎:くろさき,神崎:かんざき,水無月:みなづき,霧島:きりしま,氷室:ひむろ,雨宮:あまみや,月城:つきしろ,天宮:あまみや,御影:みかげ,榊:さかき,白鳥:しらとり");
function speechText(n, yue){
  if (isZh(n.country)) { const s = n.surname || ""; return (yue ? s : SAY_SUR.get(s) || s) + n.name; }
  if (n.country === "jp") {
    const given = ((n.reading||"").match(/^[ぁ-ゖァ-ヺー]+/) || [n.name])[0];
    const s = n.surname ? JP_KANA.get(n.surname) || n.surname : "";
    return s ? s + "、" + given : given;
  }
  return fullName(n);
}
function pickVoice(voices, lang){
  const norm = v => v.lang.replace(/_/g,"-").toLowerCase();
  const isYue = x => x.startsWith("yue") || x.startsWith("zh-hk") || x.includes("-hk");
  if (lang === "zh-HK") return voices.find(v => isYue(norm(v)));
  const want = lang.toLowerCase(), base = want.split("-")[0];
  const ok = voices.filter(v => base !== "zh" || !isYue(norm(v)));
  return ok.find(v => norm(v) === want) || ok.find(v => norm(v).split("-")[0] === base);
}
/* 近似發音：裝置沒有該國語音時，把名字轉成英文字母，用英文語音唸 */
const toMap = t => new Map(t.split(" ").map(x => x.split(":")));
const KANA = toMap("あ:a い:i う:u え:e お:o か:ka き:ki く:ku け:ke こ:ko さ:sa し:shi す:su せ:se そ:so た:ta ち:chi つ:tsu て:te と:to な:na に:ni ぬ:nu ね:ne の:no は:ha ひ:hi ふ:fu へ:he ほ:ho ま:ma み:mi む:mu め:me も:mo や:ya ゆ:yu よ:yo ら:ra り:ri る:ru れ:re ろ:ro わ:wa を:o ん:n が:ga ぎ:gi ぐ:gu げ:ge ご:go ざ:za じ:ji ず:zu ぜ:ze ぞ:zo だ:da ぢ:ji づ:zu で:de ど:do ば:ba び:bi ぶ:bu べ:be ぼ:bo ぱ:pa ぴ:pi ぷ:pu ぺ:pe ぽ:po ぁ:a ぃ:i ぅ:u ぇ:e ぉ:o");
function kanaRoman(t){
  t = t.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96));
  let out = "", double = false;
  for (const c of t) {
    if (c === "っ") { double = true; continue; }
    if (c === "ー") continue;
    if ("ゃゅょ".includes(c) && /i$/.test(out)) {
      const v = {"ゃ":"a","ゅ":"u","ょ":"o"}[c];
      out = out.slice(0,-1) + (/(sh|ch|j)i$/.test(out) ? v : "y" + v); continue;
    }
    const r = KANA.get(c); if (!r) return "";
    out += (double ? r[0] : "") + r; double = false;
  }
  return out && out[0].toUpperCase() + out.slice(1);
}
const KR_SUR = toMap("김:Kim 이:Lee 박:Park 최:Choi 정:Jung 강:Kang 조:Cho 윤:Yoon 장:Jang 임:Lim 오:Oh 신:Shin 권:Kwon 안:Ahn 류:Ryu 유:Yoo 노:Noh 우:Woo 구:Koo 문:Moon 서:Suh 백:Baek 선우:Sunwoo 전:Jeon 손:Son 허:Heo");
function hangulRoman(t){
  const I = "g,kk,n,d,tt,r,m,b,pp,s,ss,,j,jj,ch,k,t,p,h".split(","),
        V = "a,ae,ya,yae,eo,e,yeo,ye,o,wa,wae,oe,yo,u,wo,we,wi,yu,eu,ui,i".split(","),
        F = ",k,k,k,n,n,n,t,l,k,m,l,l,l,p,l,m,p,p,t,t,ng,t,t,k,t,p,t".split(",");
  let out = "";
  for (const c of t) {
    const k = c.charCodeAt(0) - 0xAC00; if (k < 0 || k > 11171) return "";
    out += I[Math.floor(k/588)] + V[Math.floor(k/28)%21] + F[k%28];
  }
  return out && out[0].toUpperCase() + out.slice(1);
}
const CYR = toMap("а:a б:b в:v г:g д:d е:e ё:yo ж:zh з:z и:i й:y к:k л:l м:m н:n о:o п:p р:r с:s т:t у:u ф:f х:kh ц:ts ч:ch ш:sh щ:shch ъ: ы:y ь: э:e ю:yu я:ya");
const cyrRoman = t => t.replace(/[а-яё]/gi, c => { const r = CYR.get(c.toLowerCase()) || ""; return c === c.toLowerCase() ? r : r.charAt(0).toUpperCase() + r.slice(1); });
const plainLatin = t => t.normalize("NFD").replace(/\p{M}/gu,"").replace(/ø/gi,"o").replace(/æ/gi,"ae").replace(/ß/g,"ss").replace(/ð/gi,"d").replace(/þ/gi,"th")
  .replace(/[^A-Za-z' -]/g," ").replace(/\s+/g," ").trim();
function approxText(n){
  const c = n.country, x = n.surname || "";
  if (isZh(c) || c === "en" || !VOICE_LANG[c]) return "";
  if (c === "jp") {
    const given = ((n.reading||"").match(/[A-Za-zĀāĒēĪīŌōŪū'-]+$/) || [kanaRoman(n.name)])[0];
    return given ? plainLatin(kanaRoman(JP_KANA.get(x) || x) + " " + given) : "";
  }
  if (c === "kr") {
    const given = ((n.reading||"").match(/^[A-Za-z-]+/) || [hangulRoman(n.name)])[0].replace(/-/g,"");
    return given ? plainLatin((KR_SUR.get(x) || hangulRoman(x)) + " " + given) : "";
  }
  return plainLatin(c === "ru" ? cyrRoman(fullName(n)) : fullName(n));
}

let speaking = null, speakTimer = 0, speakNote = null;
const langName = lang => LANG_NAME[lang === "zh-HK" ? "yue" : lang.split("-")[0]];
/* backup：近似發音用的英文字母寫法 */
function speak(text, lang, rate, note, backup, why){
  clearTimeout(speakTimer);
  if (speakNote) speakNote.textContent = "";
  speakNote = note;
  const voices = speechSynthesis.getVoices(), voice = pickVoice(voices, lang);
  speaking = null;
  speechSynthesis.cancel();
  const useBackup = reason => speak(backup, "en-US", rate, note, "", reason + "改用英文語音唸近似讀音（不是道地發音）：" + backup);
  if (voices.length && !voice) {
    if (backup) return useBackup("這台裝置沒有" + langName(lang) + "語音，");
    note.textContent = (why ? why + "。" : "") + "這台裝置可能沒有" + langName(lang) + "語音，可以到手機或電腦的語言／語音設定下載。";
  } else note.textContent = why || "";
  const shown = note.textContent;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice ? voice.lang : lang; if (voice) u.voice = voice; u.rate = rate; u.volume = 1;
  let started = false;
  u.onstart = () => { if (speaking === u) { started = true; clearTimeout(speakTimer); note.textContent = shown; } };
  u.onend = () => { if (speaking === u) clearTimeout(speakTimer); };
  u.onerror = e => {
    if (speaking !== u || e.error === "interrupted" || e.error === "canceled") return;
    clearTimeout(speakTimer);
    if (backup) useBackup(langName(lang) + "語音唸不出來，");
    else note.textContent = "唸不出來。可以改用 Chrome 或 Safari 開啟再試一次。";
  };
  speaking = u;
  speakTimer = setTimeout(() => {
    if (speaking !== u || started) return;
    if (backup) useBackup(langName(lang) + "語音沒有反應，");
    else note.textContent = "如果沒有聽到聲音，請確認音量，或改用 Chrome、Safari 開啟。";
  }, 4000);
  speechSynthesis.speak(u);
}
/* list：[按鈕文字, 要唸的字, 語言, 速度]。不支援語音時按鈕照樣顯示，按下去說明原因 */
const NO_TTS = "這個畫面不支援朗讀。手機請改用 Chrome 或 Safari 打開取名所，再按一次。";
/* 按鈕圖示：圖示＋短字；只有圖示時用 label 當提示文字 */
const IC = {"chevL": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M14.5 6 8.5 12l6 6\"/></svg>", "sliders": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M4 7h9M17 7h3M4 17h3M11 17h9\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"17\" r=\"2\"/></svg>", "x": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/></svg>", "dice": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3.5\"/><g fill=\"currentColor\" stroke=\"none\"><circle cx=\"8.5\" cy=\"8.5\" r=\"1.3\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1.3\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\"/><circle cx=\"8.5\" cy=\"15.5\" r=\"1.3\"/><circle cx=\"15.5\" cy=\"15.5\" r=\"1.3\"/></g></svg>", "reset": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M4.5 12a7.5 7.5 0 1 0 2.2-5.3\"/><path d=\"M4.5 4.5v4h4\"/></svg>", "plus": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M12 5.5v13M5.5 12h13\"/></svg>", "more": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M6.5 9.5 12 15l5.5-5.5\"/></svg>", "search": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"m15 15 4.5 4.5\"/></svg>", "check": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M5 12.5l4.2 4.2L19 7\"/></svg>", "grid": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><rect x=\"4\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"13.5\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"4\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"13.5\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/></svg>", "copy": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><rect x=\"9\" y=\"9\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M15 5.5V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h.5\"/></svg>", "arrowR": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M5 12h13M13 6.5l5.5 5.5-5.5 5.5\"/></svg>", "heart": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M12 19.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 6.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z\"/></svg>", "heartOn": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path fill=\"currentColor\" d=\"M12 19.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 6.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z\"/></svg>", "uncheck": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M6.5 6.5l11 11M17.5 6.5l-11 11\"/></svg>"};
function icon(name, solo){ const w = document.createElement("span"); w.innerHTML = IC[name]; const s = w.firstChild; if (solo) s.classList.add("solo"); return s; }
function setBtn(el, name, text, label){
  if (!el) return;
  el.replaceChildren(icon(name, !text), ...(text ? [text] : []));
  if (label) { el.setAttribute("aria-label", label); el.title = label; } else { el.removeAttribute("aria-label"); }
}
/* 小圖示（和調色盤同風格的線條圖示），取代內建 emoji */
const ICONS = {"🔊": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M4 9.5h3.2L12 5.5v13l-4.8-4H4z\"/><path d=\"M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11\"/></svg>", "🐢": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M3 16.5h14\"/><path d=\"M4.5 16.5a6.5 6 0 0 1 13 0\"/><path d=\"M8 11.2 11 14l3-2.8M11 14v2.5\"/><path d=\"M17 15c.4-2.3 1.7-3.6 3.3-3.4.7 1.6-.3 3.4-2.3 3.9\"/><path d=\"M6.5 16.5 6 19M15 16.5l.5 2.5\"/></svg>", "🔤": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" class=\"ico\"><path d=\"M3.5 17 7 7l3.5 10M4.8 13.5h4.4\"/><path d=\"M13.5 7v10h3.2a2.6 2.6 0 0 0 0-5.2h-3.2M13.5 11.8h2.7a2.4 2.4 0 0 0 0-4.8h-2.7\"/></svg>"};
const ICON_ONLY = new Set(["聽發音","慢慢唸","近似發音"]);
const icoLabel = t => { const k = Object.keys(ICONS).find(e => t.startsWith(e)); if (!k) return [t]; const w = document.createElement("span"); w.style.display = "contents"; w.innerHTML = ICONS[k]; const rest = t.slice(k.length).trim(); if (ICON_ONLY.has(rest)) { w.firstChild.classList.add("solo"); return [w.firstChild]; } return [w.firstChild, rest]; };
function voiceRow(label, list, approx){
  const note = h("div",{className:"small",role:"status"});
  return h("div",{className:"voice"},
    h("div",{className:"row"},list.map(([t,text,lang,rate]) => h("button",{type:"button",title:t.replace(/^\S+ /,"")+"："+label,"aria-label":t.replace(/^\S+ /,"")+"："+label,on:{click:()=>{
      if (TTS) speak(text,lang,rate,note,approx); else note.textContent = NO_TTS;
    }}},...icoLabel(t))),
      approx ? h("button",{type:"button",title:"近似發音（用英文語音唸）："+label,"aria-label":"近似發音："+label,on:{click:()=>{
        if (TTS) speak(approx,"en-US",.75,note,"","近似讀音（用英文語音唸，不是道地發音）："+approx); else note.textContent = NO_TTS;
      }}},...icoLabel("🔤 近似發音")) : null),
    note);
}
function nameVoice(n){
  const lang = VOICE_LANG[n.country]; if (!lang) return null;
  const text = speechText(n);
  const list = [[n.country === "hk" ? "🔊 國語" : "🔊 聽發音", text, lang, .9], ["🐢 慢慢唸", text, lang, .55]];
  if (n.country === "hk") list.push(["🔊 粵語", speechText(n,true), "zh-HK", .85]);
  return voiceRow(fullName(n), list, approxText(n));
}

/* 姓氏介紹與歷史上的人物（簡短整理，僅供參考；格式：地區|姓|介紹|人物） */
const SUR_INFO = new Map(`zh|陳|相傳源自春秋時代的陳國，是台灣人口最多的姓。|陳勝（秦末起義領袖）、陳壽（《三國志》作者）、陳子昂（唐代詩人）
zh|林|相傳是商代賢臣比干的後代，因避難躲進樹林而姓林。|林則徐（清代官員）、林逋（北宋隱逸詩人）、林覺民（黃花崗烈士）
zh|黃|相傳源自古代的黃國，是台灣的大姓。|黃庭堅（北宋詩人、書法家）、黃公望（元代畫家）、黃宗羲（明末清初思想家）、黃忠（三國蜀漢將領）
zh|張|相傳與黃帝後代「揮」發明弓箭有關，是人口很多的姓。|張衡（東漢科學家）、張騫（西漢出使西域）、張良（漢初謀士）、張飛（三國蜀漢將領）
zh|李|人口極多的姓。相傳老子（李耳）和唐朝皇室都姓李。|李白（唐代詩人）、李世民（唐太宗）、李清照（宋代詞人）、李斯（秦代丞相）、李時珍（明代醫藥學家）
zh|王|來源很多，其中一支是周朝王室的後代，人口也很多。|王羲之（東晉書法家）、王維（唐代詩人）、王安石（北宋宰相）、王陽明（明代思想家）
zh|吳|相傳源自周朝太伯、仲雍建立的吳國。|吳起（戰國軍事家）、吳道子（唐代畫家）、吳承恩（《西遊記》作者）
zh|劉|漢朝皇室姓劉，是人口很多的姓。|劉邦（漢高祖）、劉備（蜀漢開國君主）、劉禹錫（唐代詩人）、劉基（劉伯溫，明初謀臣）
zh|蔡|相傳源自周代的蔡國。|蔡倫（東漢，改進造紙術）、蔡邕（東漢文學家、書法家）、蔡襄（北宋書法家）、蔡文姬（東漢才女）
zh|楊|相傳源自周代的楊國，後來分布很廣。|楊堅（隋文帝）、楊萬里（南宋詩人）、楊貴妃（唐玄宗的妃子）
zh|許|相傳源自周代的許國。|許慎（《說文解字》作者）、許褚（三國曹魏猛將）、許衡（元代學者）
zh|鄭|相傳源自春秋時代的鄭國。|鄭成功（明末將領）、鄭和（明代航海家）、鄭板橋（清代書畫家）
zh|謝|相傳源自古代的謝國，東晉謝氏是有名的士族。|謝安（東晉宰相）、謝靈運（南朝山水詩人）、謝道韞（東晉才女）
zh|洪|說法不一，有一說與上古共工氏有關。|洪昇（《長生殿》作者）、洪承疇（明末清初大臣）、洪秀全（太平天國領袖）
zh|郭|相傳與周代的虢國有關。|郭子儀（唐代名將）、郭守敬（元代天文學家）、郭璞（東晉文學家）
zh|邱|與「丘」同源，清代為避孔子名諱，才加上「阝」。|丘遲（南朝文學家）、丘處機（金元道士）（古書多寫作「丘」）
zh|曾|相傳源自夏代的鄫國後代。|曾子（孔子弟子）、曾鞏（唐宋八大家之一）、曾國藩（清代大臣）
zh|廖|相傳源自古代的廖國。|廖化（三國蜀漢將領）
zh|賴|相傳源自古代的賴國。|
zh|徐|相傳源自古代的徐國，嬴姓。|徐霞客（明代旅行家）、徐渭（明代書畫家）、徐光啟（明代科學家）、徐福（秦代方士）
zh|周|相傳源自周朝王室後代。|周公旦（西周政治家）、周瑜（三國東吳將領）、周敦頤（北宋理學家）
zh|葉|相傳源自楚國的沈諸梁，封在葉邑。「葉」作地名時讀ㄕㄜˋ。|葉適（南宋思想家）、葉夢得（宋代詞人）
zh|蘇|相傳源自古代的蘇國。|蘇軾（北宋文學家）、蘇轍（北宋文學家）、蘇秦（戰國縱橫家）、蘇武（西漢使臣）
zh|莊|相傳源自楚莊王的後代。|莊子（莊周，戰國思想家）
zh|趙|宋朝皇室姓趙，《百家姓》第一個就是趙。|趙匡胤（宋太祖）、趙雲（三國蜀漢將領）、趙孟頫（元代書畫家）
zh|梁|相傳源自周代的梁國。|梁鴻（東漢隱士，「舉案齊眉」的故事）
zh|何|相傳與周代韓姓的分支有關。|何晏（三國曹魏玄學家）
zh|孫|相傳有姬姓與媯姓等不同來源。|孫武（《孫子兵法》作者）、孫臏（戰國軍事家）、孫權（三國東吳開國君主）
zh|馬|相傳源自戰國時趙奢的封號「馬服君」。|馬援（東漢名將）、馬超（三國蜀漢將領）、馬致遠（元代雜劇作家）
zh|朱|相傳源自周代的邾國。|朱熹（南宋理學家）、朱元璋（明太祖）
zh|胡|相傳與古代的胡國有關。|胡宗憲（明代抗倭總督）
zh|高|相傳源自姜太公的後代。|高適（唐代邊塞詩人）、高啟（明初詩人）
zh|羅|相傳源自古代的羅國。|羅貫中（《三國演義》作者）、羅隱（晚唐詩人）
zh|宋|相傳源自周代的宋國。|宋濂（明初文學家）、宋應星（《天工開物》作者）
zh|韓|相傳源自周代的韓國，戰國七雄之一的韓國也以此為名。|韓非（法家）、韓信（漢初名將）、韓愈（唐宋八大家之一）
zh|唐|相傳源自堯帝後代封於唐。|唐寅（唐伯虎，明代畫家）
zh|董|相傳源自上古養龍的豢龍氏「董父」。|董仲舒（西漢儒家）、董其昌（明代書畫家）
zh|蕭|相傳源自周代的蕭國。|蕭何（漢初丞相）、蕭衍（梁武帝）、蕭統（昭明太子）
zh|曹|相傳源自周代的曹國。|曹操（三國曹魏奠基者）、曹植（建安詩人）、曹雪芹（《紅樓夢》作者）、曹丕（魏文帝）
zh|袁|相傳與春秋時陳國的「轅」氏有關。|袁紹（東漢末軍閥）、袁枚（清代詩人）、袁崇煥（明末將領）
zh|鄧|相傳源自古代的鄧國。|鄧艾（三國曹魏將領）、鄧禹（東漢開國功臣）
zh|潘|來源不只一種，是常見的姓。|潘安（西晉文學家，以美貌聞名）
zh|彭|相傳源自上古的彭祖。|彭越（漢初名將）
zh|蔣|相傳源自周公之子伯齡受封的蔣國。|蔣琬（三國蜀漢大臣）
zh|杜|相傳源自古代的杜國。|杜甫（唐代詩人）、杜牧（唐代詩人）、杜預（西晉名將）
zh|戴|相傳源自春秋宋國的戴公。|戴震（清代學者）
zh|魏|相傳源自周代的魏國，戰國七雄之一。|魏徵（唐代名臣）、魏源（清代學者）
zh|薛|相傳源自古代的薛國。|薛仁貴（唐代名將）、薛濤（唐代女詩人）
zh|阮|相傳源自古代的阮國。|阮籍（竹林七賢）、阮咸（竹林七賢）
zh|姜|相傳是炎帝的姓，古代姜太公也姓姜。|姜子牙（姜太公）、姜維（三國蜀漢將領）、姜夔（南宋詞人）
zh|范|相傳源自春秋時晉國的范邑。|范仲淹（北宋名臣）、范蠡（春秋越國大夫）、范曄（《後漢書》作者）
zh|方|相傳與上古神農氏後代有關。|方孝孺（明初學者）、方臘（北宋民變領袖）
zh|石|相傳源自春秋衛國的大夫石碏。|石崇（西晉富豪）、石敬瑭（後晉開國皇帝）
zh|姚|相傳是舜帝的姓之一。|姚崇（唐代宰相）
zh|鍾|相傳源自春秋時宋國的鍾離邑。|鍾繇（三國曹魏書法家）、鍾會（三國曹魏將領）
zh|金|來源不只一種，有一支與少昊金天氏有關。|金日磾（漢代大臣）、金聖歎（明末清初文學批評家）
zh|陸|相傳源自齊國田氏的後代。|陸游（南宋詩人）、陸機（西晉文學家）、陸羽（唐代，《茶經》作者）
zh|田|相傳源自春秋時陳國公子完，後來在齊國改姓田。|田單（戰國齊國將領）、田橫（秦末齊國貴族）
zh|顧|相傳源自古代的顧國。|顧愷之（東晉畫家）、顧炎武（明末清初學者）
zh|侯|相傳源自春秋晉國的侯氏。|侯方域（明末清初文人）
zh|孟|相傳是魯國孟孫氏的後代。|孟子（孟軻，戰國儒家）、孟浩然（唐代詩人）
zh|段|相傳源自春秋鄭國公子段。|段成式（唐代，《酉陽雜俎》作者）、段玉裁（清代，《說文解字注》作者）
zh|賀|相傳源自春秋齊國的慶氏，因避諱改姓賀。|賀知章（唐代詩人）
zh|常|相傳與上古黃帝的大臣常先有關。|常遇春（明初名將）
zh|武|相傳源自周平王的小兒子，生下來手上有「武」字紋。|武則天（唐代女皇帝）
zh|文|相傳源自周文王的後代。|文天祥（南宋名臣）、文徵明（明代書畫家）
zh|尹|相傳源自古代官名「尹」。|尹吉甫（周宣王時大臣）
zh|喬|相傳源自黃帝的陵墓所在地橋山。|喬吉（元代散曲作家）
zh|龔|相傳源自共工氏後代。|龔自珍（清代思想家、詩人）
zh|歐陽|複姓，相傳源自越王勾踐後代封於歐餘山之南。|歐陽修（北宋文學家）、歐陽詢（唐代書法家）
zh|諸葛|複姓，相傳源自葛姓遷居諸縣，因而稱「諸葛」。|諸葛亮（三國蜀漢丞相）、諸葛瑾（三國東吳大臣）
zh|司馬|複姓，源自古代掌管軍事的官名「司馬」。|司馬遷（《史記》作者）、司馬光（北宋史學家）、司馬懿（三國曹魏重臣）、司馬相如（西漢辭賦家）
zh|上官|複姓，源自楚國官名「上官」。|上官婉兒（唐代才女、女官）
zh|司徒|複姓，源自古代掌管民政的官名「司徒」。|
zh|皇甫|複姓，相傳源自宋國的皇父氏。|皇甫謐（西晉醫學家）、皇甫嵩（東漢將領）
zh|慕容|複姓，源自鮮卑族的慕容部。|慕容垂（後燕建立者）
zh|令狐|複姓，相傳源自晉國大夫封於令狐。|令狐楚（唐代文臣）、令狐德棻（唐初史學家）
zh|公孫|複姓，源自古代諸侯的孫輩。|公孫龍（戰國名家）、公孫瓚（東漢末軍閥）、公孫弘（西漢丞相）
zh|夏侯|複姓，相傳源自夏朝後代杞國的國君。|夏侯惇（三國曹魏將領）、夏侯淵（三國曹魏將領）
zh|東方|複姓，相傳源自伏羲氏的後代。|東方朔（西漢文學家）
zh|西門|複姓，相傳源自居住在城西門的人。|西門豹（戰國魏國官員，治理鄴城）
zh|南宮|複姓，相傳源自居住在南宮的人。|南宮适（孔子弟子）
zh|端木|複姓，相傳與子貢（端木賜）有關。|端木賜（子貢，孔子弟子）
zh|宇文|複姓，源自鮮卑族的宇文部。|宇文泰（西魏權臣、北周奠基者）、宇文愷（隋代建築家）
zh|長孫|複姓，源自鮮卑拓跋氏的長房後代。|長孫無忌（唐初大臣）、長孫皇后（唐太宗皇后）
zh|尉遲|複姓，源自西域于闐一帶或鮮卑的尉遲部。|尉遲敬德（唐初名將）
zh|百里|複姓，相傳源自春秋時的百里奚。|百里奚（春秋秦國大夫）
zh|公羊|複姓，相傳源自公羊高。|公羊高（傳《春秋》的學者）
zh|淳于|複姓，相傳源自古代的淳于國。|淳于髡（戰國齊國辯士）、淳于意（西漢名醫）
zh|申屠|複姓，相傳源自申屠狄。|申屠嘉（漢初丞相）
zh|呼延|複姓，源自匈奴族的呼延部。|呼延贊（北宋將領）
zh|鍾離|複姓，源自古代的鍾離國。|鍾離春（傳說中的齊國王后「無鹽」）
zh|拓跋|複姓，源自鮮卑族的拓跋部。|拓跋珪（北魏道武帝）
jp|佐藤|日本人口最多的姓之一。一般認為「佐」與官名有關，「藤」來自藤原氏。|佐藤継信（源義經的家臣）
jp|鈴木|日本人口很多的姓，相傳起源於紀伊國（今和歌山縣）一帶。|鈴木春信（江戶時代浮世繪畫家）、鈴木貫太郎（昭和時期首相）
jp|高橋|意思是「高高的橋」，原本是地名。|高橋是清（昭和初期財政家）
jp|田中|意思是「田地中間」，是常見的姓。|田中正造（明治時代社會運動家）
jp|伊藤|與藤原氏有關，「伊」指伊勢國。|伊藤博文（日本第一任首相）、伊藤若冲（江戶時代畫家）
jp|渡辺|原本是地名，「渡」是渡口。有「渡邊」等不同寫法。|渡辺崋山（江戶時代畫家、學者）、渡邊綱（平安時代武士）
jp|山本|意思是「山腳下」，是常見的姓。|山本五十六（海軍軍人）、山本勘助（武田家軍師，傳說色彩濃）
jp|小林|意思是「小樹林」。|小林一茶（江戶時代俳人）
jp|加藤|與藤原氏有關，「加」指加賀國。|加藤清正（戰國時代武將）
jp|斎藤|與藤原氏有關，「斎」指伊勢神宮的齋宮。|斎藤道三（戰國時代大名）
jp|井上|意思是「水井旁邊」。|井上馨（明治時代政治家）
jp|木村|意思是「樹木多的村子」。|木村重成（大坂之陣的武將）
jp|石川|意思是「石頭多的河」。|石川五右衛門（傳說中的大盜）、石川啄木（明治時代詩人）
jp|橋本|意思是「橋邊」。|橋本左內（幕末志士）
jp|前田|意思是「前面的田」。|前田利家（戰國時代大名）
jp|近藤|與藤原氏有關，「近」指近江國。|近藤勇（新選組局長）
jp|坂本|意思是「山坡下」。|坂本龍馬（幕末志士）
jp|藤原|平安時代最有權勢的貴族家族。|藤原道長（平安時代權臣）、藤原定家（歌人）、藤原不比等（飛鳥時代政治家）
jp|小野|古代的豪族姓氏。|小野妹子（遣隋使）、小野小町（平安時代女歌人）
jp|宮本|意思是「神社附近」。|宮本武藏（江戶時代劍客）
jp|安藤|與藤原氏有關，「安」指安房等地。|安藤廣重（歌川廣重的本姓，江戶時代浮世繪畫家）
jp|今井|意思是「新井」。|今井宗久（戰國時代茶人、商人）
jp|真田|信濃國（今長野縣）的武家，在戰國時代很有名。|真田幸村（真田信繁）、真田昌幸（戰國時代武將）
jp|伊達|陸奧國（東北）的武家。|伊達政宗（戰國至江戶初期大名）
jp|上杉|關東的名門武家。|上杉謙信（戰國時代大名）
jp|織田|尾張國（今愛知縣）的武家。|織田信長（戰國時代大名）
jp|明智|美濃國（今岐阜縣）的武家。|明智光秀（戰國時代武將）
jp|長宗我部|土佐國（今高知縣）的武家。|長宗我部元親（戰國時代大名）
jp|京極|近江國的武家，源自宇多源氏。|京極高次（戰國至江戶初期大名）
jp|藤堂|近江國出身的武家。|藤堂高虎（戰國至江戶初期大名）
jp|橘|古代賜姓，與橘子有關。|橘諸兄（奈良時代政治家）
jp|一条|平安時代以來的公家（貴族）名門，五攝家之一。|一条兼良（室町時代公卿、學者）
jp|九条|平安時代以來的公家（貴族）名門，五攝家之一。|九条兼実（平安末至鎌倉初期公卿）
jp|西園寺|鎌倉時代以來的公家（貴族）名門。|西園寺公望（明治至昭和時期政治家）
jp|有栖川|江戶時代的皇族「宮家」之一。|有栖川宮熾仁親王（幕末至明治皇族）
jp|秋月|九州的武家。|秋月種長（戰國至江戶初期大名）
kr|김|韓國人口最多的姓，約每五個人就有一個姓金。漢字是「金」。|金庾信（新羅名將）、金正浩（朝鮮地圖學家，繪製《大東輿地圖》）
kr|이|韓國人口很多的姓，漢字常是「李」。|李舜臣（朝鮮名將）、李滉（朝鮮儒學者）、李珥（朝鮮儒學者）
kr|박|漢字是「朴」，傳說新羅始祖朴赫居世姓朴。|朴赫居世（新羅傳說中的始祖）、朴趾源（朝鮮實學者）
kr|최|漢字是「崔」。|崔致遠（新羅學者）、崔瑩（高麗將領）
kr|정|漢字有「鄭」「丁」等。|鄭夢周（高麗學者）、鄭道傳（朝鮮開國功臣）、丁若鏞（朝鮮實學者）
kr|강|漢字是「姜」。|姜邯贊（高麗名將）
kr|조|漢字是「趙」「曺」等。|趙光祖（朝鮮儒學者）
kr|윤|漢字是「尹」。|
kr|장|漢字是「張」「蔣」等。|蔣英實（朝鮮科學家，製作水時計等儀器）
kr|임|漢字是「林」「任」。|林巨正（朝鮮時代盜賊首領）
kr|서|漢字是「徐」。|徐熙（高麗外交家）
kr|신|漢字是「申」「辛」「愼」等。|申師任堂（朝鮮女性藝術家）
kr|권|漢字是「權」。|權慄（壬辰倭亂的朝鮮將領）
kr|황|漢字是「黃」。|黃真伊（朝鮮時代妓生、詩人）
kr|안|漢字是「安」。|安重根（朝鮮獨立運動家）
kr|송|漢字是「宋」。|宋時烈（朝鮮儒學者）
kr|류|漢字是「柳」「劉」。|柳成龍（朝鮮宰相，壬辰倭亂時輔佐朝廷）
kr|전|漢字是「全」「田」等。|全琫準（東學農民運動領袖）
kr|허|漢字是「許」。|許浚（朝鮮醫學家，《東醫寶鑑》作者）
kr|남궁|複姓，漢字是「南宮」。|
kr|선우|複姓，漢字是「鮮于」。|
kr|황보|複姓，漢字是「皇甫」。|
kr|제갈|複姓，漢字是「諸葛」。|
en|Smith|英語世界最常見的姓之一，原意是「鐵匠」。|Adam Smith（亞當·斯密，經濟學家）
en|Johnson|意思是「約翰的兒子」。|Samuel Johnson（編寫《英語大辭典》的作家）
en|Brown|原本形容髮色或膚色偏棕。|John Brown（美國廢奴主義者）
en|Jones|意思是「約翰的兒子」，在威爾斯很常見。|Inigo Jones（英國建築師）、John Paul Jones（美國獨立戰爭海軍軍官）
en|Miller|原意是「磨坊主人」。|
en|Wilson|意思是「威爾的兒子」。|Woodrow Wilson（美國第28任總統）
en|Taylor|原意是「裁縫師」。|Zachary Taylor（美國第12任總統）
en|Moore|原意是「住在荒野或沼地的人」。|Thomas Moore（愛爾蘭詩人）
en|Clark|原意是「書記、抄寫員」。|William Clark（參與劉易斯與克拉克探險）
en|Lewis|源自威爾斯與法語的人名。|Meriwether Lewis（劉易斯與克拉克探險隊領隊）
en|Walker|原意是「縮絨工人」，處理羊毛布料的工匠。|
en|Wright|原意是「工匠、製造者」。|
en|Adams|意思是「亞當的兒子」。|John Adams（美國第2任總統）、John Quincy Adams（美國第6任總統）
en|Nelson|意思是「尼爾的兒子」。|Horatio Nelson（英國海軍名將）
en|Cook|原意是「廚師」。|James Cook（英國探險家、航海家）
en|Morgan|威爾斯的人名，常見於威爾斯。|Henry Morgan（十七世紀英國私掠船長）
en|Cooper|原意是「桶匠」。|
en|Wolfe|意思是「狼」。|James Wolfe（英國將軍）
en|Marlowe|源自古英語，意思大致是「湖邊的遺跡」。|Christopher Marlowe（莎士比亞同時代的劇作家）
en|Hawthorne|意思是「山楂樹」。|Nathaniel Hawthorne（美國作家，《紅字》作者）
en|Nightingale|意思是「夜鶯」。|Florence Nightingale（南丁格爾，現代護理的奠基者）
en|Lancaster|源自英國地名，與蘭開斯特家族有關。|John of Gaunt（第一代蘭開斯特公爵）
en|Fairfax|意思是「金髮」。|Thomas Fairfax（英國內戰時議會軍將領）
en|Pendragon|威爾斯語，意思是「龍首領」。|Uther Pendragon（傳說中亞瑟王的父親）
en|Sinclair|源自法國地名 Saint-Clair。|
fr|Martin|源自聖馬丁（Saint Martin），是法國很常見的姓。|
fr|Dubois|意思是「住在樹林附近的人」。|
fr|Leroy|意思是「國王」。|
fr|Fournier|原意是「麵包師傅、爐灶工人」。|
fr|Rousseau|原意是「紅髮的人」。|Jean-Jacques Rousseau（盧梭，啟蒙思想家）
fr|Fontaine|意思是「泉水」。|Jean de La Fontaine（拉封丹，寓言詩人）
fr|Delacroix|意思是「十字架旁的人」。|Eugène Delacroix（德拉克洛瓦，浪漫派畫家）
fr|Beaumarchais|法國劇作家的筆名，常被當作姓氏。|Pierre Beaumarchais（《費加洛的婚禮》作者）
fr|Valois|源自法國地名，與瓦盧瓦王朝有關。|
fr|Beaumont|意思是「美麗的山丘」。|Jeanne-Marie Leprince de Beaumont（《美女與野獸》的作者）
fr|Villeneuve|意思是「新城鎮」。|Pierre-Charles Villeneuve（法國海軍將領）
de|Müller|原意是「磨坊主人」，德國最常見的姓之一。|
de|Schmidt|原意是「鐵匠」。|
de|Schneider|原意是「裁縫師」。|
de|Weber|原意是「織布工人」。|Max Weber（社會學家）、Carl Maria von Weber（作曲家）
de|Wagner|原意是「車匠」。|Richard Wagner（華格納，作曲家）
de|Koch|原意是「廚師」。|Robert Koch（細菌學家）
de|Hoffmann|原意是「莊園管理人」。|E.T.A. Hoffmann（浪漫派作家、作曲家）
de|Hartmann|意思是「堅強的人」。|Hartmann von Aue（中世紀詩人）
de|Adler|意思是「老鷹」。|
de|Morgenstern|意思是「晨星」。|
es|García|西班牙最常見的姓之一。|Gabriel García Márquez（作家）、Federico García Lorca（詩人）
es|Rodríguez|意思是「羅德里戈的兒子」，「-ez」結尾表示「某某的兒子」。|
es|González|意思是「貢薩洛的兒子」。|
es|Fernández|意思是「費爾南多的兒子」。|
es|Martínez|意思是「馬丁的兒子」。|
es|Sánchez|意思是「桑喬的兒子」。|
es|Pérez|意思是「佩德羅的兒子」。|
es|Gómez|意思是「戈梅的兒子」。|
es|Díaz|意思是「迭戈的兒子」。|
es|Romero|原意是「前往羅馬的朝聖者」。|
es|Torres|意思是「塔樓」。|
es|Castro|意思是「城堡、要塞」。|Rosalía de Castro（加利西亞女詩人）
it|Rossi|義大利最常見的姓之一，意思是「紅髮的人」。|
it|Russo|意思是「紅髮的人」。|
it|Colombo|意思是「鴿子」。|Cristoforo Colombo（哥倫布）
it|Ricci|意思是「捲髮」。|Matteo Ricci（利瑪竇，來華耶穌會傳教士）
it|Esposito|原意是「被遺棄、被收養的孩子」。|
it|Visconti|中世紀統治米蘭的家族。|Gian Galeazzo Visconti（米蘭公爵）
it|Sforza|繼瓦盧瓦與維斯孔蒂家之後統治米蘭的家族。|Francesco Sforza（米蘭公爵）
it|Gonzaga|中世紀至文藝復興時期統治曼圖亞的家族。|Federico II Gonzaga（曼圖亞公爵）
it|Orsini|羅馬的名門貴族，意思與「小熊」有關。|
it|Della Rovere|文藝復興時期的名門，出過兩位教宗。|Julius II（教宗儒略二世）
ru|Иванов|意思是「伊凡的兒子」，俄國最常見的姓之一。|
ru|Петров|意思是「彼得的兒子」。|
ru|Романов|意思是「羅曼的兒子」，也是羅曼諾夫王朝的姓。|Mikhail Romanov（羅曼諾夫王朝第一任沙皇）
ru|Оболенский|留里克王朝後代的公爵家族。|
ru|Вяземский|留里克王朝後代的公爵家族。|Pyotr Vyazemsky（詩人，普希金的朋友）
ru|Державин|俄羅斯貴族姓氏。|Gavrila Derzhavin（十八世紀詩人）
ru|Орлов|意思與「老鷹」有關。|Grigory Orlov（葉卡捷琳娜二世的寵臣）
ru|Воронцов|俄羅斯名門貴族，意思與「烏鴉」有關。|Mikhail Vorontsov（十九世紀將領、總督）
ru|Шереметев|俄羅斯名門貴族。|Boris Sheremetev（彼得大帝時期的元帥）
nd|Johansson|瑞典語「約翰的兒子」。|
nd|Andersson|瑞典語「安德斯的兒子」，「-sson」結尾表示「某某的兒子」。|
nd|Hansen|丹麥、挪威語「漢斯的兒子」，「-sen」結尾表示「某某的兒子」。|
nd|Nielsen|丹麥、挪威語「尼爾斯的兒子」。|Carl Nielsen（丹麥作曲家）
nd|Jensen|丹麥、挪威語「延斯的兒子」。|
nd|Larsen|丹麥、挪威語「勞里茨的兒子」。|
nd|Sørensen|丹麥、挪威語「瑟倫的兒子」。|
nd|Virtanen|芬蘭最常見的姓之一，源自芬蘭語「virta」（河流）。|
nd|Berg|意思是「山」。|
nd|Lindgren|意思是「菩提樹的樹枝」。|`.split("\n").map(l => { const [g,x,intro,ppl] = l.split("|"); return [g+"|"+x, {intro, people:ppl}]; }));
const surGroup = c => isZh(c) ? "zh" : c;
function surInfoBlock(n){
  const x = n.surname, info = SUR_INFO.get(surGroup(n.country)+"|"+x);
  const link = h("a",{href:"https://zh.wikipedia.org/w/index.php?search="+encodeURIComponent(x+" 姓"),target:"_blank",rel:"noopener"},"到維基百科查「"+x+"」");
  if (!info) return [h("p",null,"內建資料還沒有這個姓的介紹（也可能是創作用的姓氏）。"), h("p",{className:"small"},link)];
  return [h("p",null,info.intro),
    info.people ? h("p",null,h("b",null,"歷史上姓「"+x+"」的人："),info.people) : null,
    h("p",{className:"small"},"簡短整理，來源說法不一，正式使用前請再查證。",link)];
}
/* 作業本彩蛋：卡片記下要拿去給小人小考的字 */
const quizTag = (el, country, text) => { el.dataset.quiz = country + "|" + text; return el; };
function nameCard(n){
  const zh = isZh(n.country);
  const head = zh
    ? h("div",{className:"tiles"},
        [...(n.surname||"")].map(c => h("div",{className:"tile surname"},h("span",null,c))),
        [...n.name].map(c => h("button",{type:"button",className:"tile",title:"查「"+c+"」的意思",on:{click:()=>lookup(c)}},h("span",null,c))))
    : h("div",{className:"foreign",dir:"auto"},fullName(n));
  const fb = h("button",{type:"button",on:{click:()=>toggleFav(n)}});
  fb.dataset.fav = favKey(n); paintFav(fb, favKey(n));
  const chars = zh ? (n.chars && n.chars.length ? n.chars : [...n.name].map(c => CHARS.get(c)).filter(Boolean)) : [];
  let reading = n.reading || (zh ? [...n.name].map(c => CHARS.get(c)?.zhuyin || "（查不到）").join("　") : "");
  if (zh && n.surname) reading = (surReading(n.surname) || "（姓的注音查不到）") + (n.name ? "　｜　" + reading : "");
  return quizTag(h("article",{className:"card"},
    h("div",{className:"top"},head,fb),
    zh ? (reading ? h("div",{className:"small"},reading) : null) : foreignLines(n,reading),
    nameVoice(n),
    n.name ? h("div",null,h("span",{className:"tag"},G_LABEL[n.g]||"不限"),(n.tags||[]).map(t=>h("span",{className:"tag"},t))) : null,
    n.name ? h("p",null,n.meaning) : surInfoBlock(n),
    chars.length ? h("details",null,h("summary",null,"看每個字的意思"),
      h("dl",null,chars.map(c=>[h("dt",null,c.char+(c.zhuyin?" "+c.zhuyin:"")),h("dd",null,[c.meaning,c.naming?"寓意："+c.naming:""].filter(Boolean).join("。"))]))) : null,
    n.flower ? h("p",{className:"small"},"花語靈感："+n.flower) : null,
    n.note ? h("p",{className:"small"},"留意："+n.note) : null), n.country, (n.surname||"") + (n.name||""));
}

/* 百家姓 */
const BJX_SINGLE = [...new Set("趙錢孫李周吳鄭王馮陳褚衛蔣沈韓楊朱秦尤許何呂施張孔曹嚴華金魏陶姜戚謝鄒喻柏水竇章雲蘇潘葛奚范彭郎魯韋昌馬苗鳳花方俞任袁柳酆鮑史唐費廉岑薛雷賀倪湯滕殷羅畢郝鄔安常樂于時傅皮卞齊康伍余元卜顧孟平黃和穆蕭尹姚邵湛汪祁毛禹狄米貝明臧計伏成戴談宋茅龐熊紀舒屈項祝董梁杜阮藍閔席季麻強賈路婁危江童顏郭梅盛林刁鍾徐邱駱高夏蔡田樊胡凌霍虞萬支柯昝管盧莫經房裘繆干解應宗丁宣賁鄧郁單杭洪包諸左石崔吉鈕龔程嵇邢滑裴陸榮翁荀羊于惠甄麴家封芮羿儲靳汲邴糜松井段富巫烏焦巴弓牧隗山谷車侯宓蓬全郗班仰秋仲伊宮甯仇欒暴甘鈄厲戎祖武符劉景詹束龍葉幸司韶郜黎薊薄印宿白懷蒲邰從鄂索咸籍賴卓藺屠蒙池喬陰鬱胥能蒼雙聞莘黨翟譚貢勞逄姬申扶堵冉宰酈雍郤璩桑桂濮牛壽通邊扈燕冀郟浦尚農溫別莊晏柴瞿閻充慕連茹習宦艾魚容向古易慎戈廖庾終暨居衡步都耿滿弘匡國文寇廣祿闕東歐殳沃利蔚越夔隆師鞏厙聶晁勾敖融冷訾辛闞那簡饒空曾毋沙乜養鞠須豐巢關蒯相查后荊紅游竺權逯蓋益桓公晉楚閆法汝鄢涂欽歸海岳帥緱亢況郈商牟佘佴墨哈譙笪年愛陽佟言福")];
const BJX_DOUBLE = "万俟 司馬 上官 歐陽 夏侯 諸葛 聞人 東方 赫連 皇甫 尉遲 公羊 澹臺 公冶 宗政 濮陽 淳于 單于 太叔 申屠 公孫 仲孫 軒轅 令狐 鍾離 宇文 長孫 慕容 鮮于 閭丘 司徒 司空 亓官 司寇 仉督 子車 顓孫 端木 巫馬 公西 漆雕 樂正 壤駟 公良 拓跋 夾谷 宰父 穀梁 有琴 段干 百里 東郭 南門 呼延 羊舌 微生 梁丘 左丘 東門 西門 伯賞 南宮 第五".split(" ");
/* 姓氏注音：單姓每行為「字 讀音…」 */
const SUR_Z = new Map();
`趙錢孫李 ㄓㄠˋ ㄑㄧㄢˊ ㄙㄨㄣ ㄌㄧˇ
周吳鄭王 ㄓㄡ ㄨˊ ㄓㄥˋ ㄨㄤˊ
馮陳褚衛 ㄈㄥˊ ㄔㄣˊ ㄔㄨˇ ㄨㄟˋ
蔣沈韓楊 ㄐㄧㄤˇ ㄕㄣˇ ㄏㄢˊ ㄧㄤˊ
朱秦尤許 ㄓㄨ ㄑㄧㄣˊ ㄧㄡˊ ㄒㄩˇ
何呂施張 ㄏㄜˊ ㄌㄩˇ ㄕ ㄓㄤ
孔曹嚴華 ㄎㄨㄥˇ ㄘㄠˊ ㄧㄢˊ ㄏㄨㄚˋ
金魏陶姜 ㄐㄧㄣ ㄨㄟˋ ㄊㄠˊ ㄐㄧㄤ
戚謝鄒喻 ㄑㄧ ㄒㄧㄝˋ ㄗㄡ ㄩˋ
柏水竇章 ㄅㄛˊ／ㄅㄞˇ ㄕㄨㄟˇ ㄉㄡˋ ㄓㄤ
雲蘇潘葛 ㄩㄣˊ ㄙㄨ ㄆㄢ ㄍㄜˇ
奚范彭郎 ㄒㄧ ㄈㄢˋ ㄆㄥˊ ㄌㄤˊ
魯韋昌馬 ㄌㄨˇ ㄨㄟˊ ㄔㄤ ㄇㄚˇ
苗鳳花方 ㄇㄧㄠˊ ㄈㄥˋ ㄏㄨㄚ ㄈㄤ
俞任袁柳 ㄩˊ ㄖㄣˊ ㄩㄢˊ ㄌㄧㄡˇ
酆鮑史唐 ㄈㄥ ㄅㄠˋ ㄕˇ ㄊㄤˊ
費廉岑薛 ㄈㄟˋ ㄌㄧㄢˊ ㄘㄣˊ ㄒㄩㄝ
雷賀倪湯 ㄌㄟˊ ㄏㄜˋ ㄋㄧˊ ㄊㄤ
滕殷羅畢 ㄊㄥˊ ㄧㄣ ㄌㄨㄛˊ ㄅㄧˋ
郝鄔安常 ㄏㄠˇ ㄨ ㄢ ㄔㄤˊ
樂于時傅 ㄩㄝˋ ㄩˊ ㄕˊ ㄈㄨˋ
皮卞齊康 ㄆㄧˊ ㄅㄧㄢˋ ㄑㄧˊ ㄎㄤ
伍余元卜 ㄨˇ ㄩˊ ㄩㄢˊ ㄅㄨˇ
顧孟平黃 ㄍㄨˋ ㄇㄥˋ ㄆㄧㄥˊ ㄏㄨㄤˊ
和穆蕭尹 ㄏㄜˊ ㄇㄨˋ ㄒㄧㄠ ㄧㄣˇ
姚邵湛汪 ㄧㄠˊ ㄕㄠˋ ㄓㄢˋ ㄨㄤ
祁毛禹狄 ㄑㄧˊ ㄇㄠˊ ㄩˇ ㄉㄧˊ
米貝明臧 ㄇㄧˇ ㄅㄟˋ ㄇㄧㄥˊ ㄗㄤ
計伏成戴 ㄐㄧˋ ㄈㄨˊ ㄔㄥˊ ㄉㄞˋ
談宋茅龐 ㄊㄢˊ ㄙㄨㄥˋ ㄇㄠˊ ㄆㄤˊ
熊紀舒屈 ㄒㄩㄥˊ ㄐㄧˇ ㄕㄨ ㄑㄩ
項祝董梁 ㄒㄧㄤˋ ㄓㄨˋ ㄉㄨㄥˇ ㄌㄧㄤˊ
杜阮藍閔 ㄉㄨˋ ㄖㄨㄢˇ ㄌㄢˊ ㄇㄧㄣˇ
席季麻強 ㄒㄧˊ ㄐㄧˋ ㄇㄚˊ ㄑㄧㄤˊ
賈路婁危 ㄐㄧㄚˇ ㄌㄨˋ ㄌㄡˊ ㄨㄟˊ
江童顏郭 ㄐㄧㄤ ㄊㄨㄥˊ ㄧㄢˊ ㄍㄨㄛ
梅盛林刁 ㄇㄟˊ ㄕㄥˋ ㄌㄧㄣˊ ㄉㄧㄠ
鍾徐邱駱 ㄓㄨㄥ ㄒㄩˊ ㄑㄧㄡ ㄌㄨㄛˋ
高夏蔡田 ㄍㄠ ㄒㄧㄚˋ ㄘㄞˋ ㄊㄧㄢˊ
樊胡凌霍 ㄈㄢˊ ㄏㄨˊ ㄌㄧㄥˊ ㄏㄨㄛˋ
虞萬支柯 ㄩˊ ㄨㄢˋ ㄓ ㄎㄜ
昝管盧莫 ㄗㄢˇ ㄍㄨㄢˇ ㄌㄨˊ ㄇㄛˋ
經房裘繆 ㄐㄧㄥ ㄈㄤˊ ㄑㄧㄡˊ ㄇㄧㄠˋ
干解應宗 ㄍㄢ ㄒㄧㄝˋ ㄧㄥ ㄗㄨㄥ
丁宣賁鄧 ㄉㄧㄥ ㄒㄩㄢ ㄈㄟˊ／ㄅㄣ ㄉㄥˋ
郁單杭洪 ㄩˋ ㄕㄢˋ ㄏㄤˊ ㄏㄨㄥˊ
包諸左石 ㄅㄠ ㄓㄨ ㄗㄨㄛˇ ㄕˊ
崔吉鈕龔 ㄘㄨㄟ ㄐㄧˊ ㄋㄧㄡˇ ㄍㄨㄥ
程嵇邢滑 ㄔㄥˊ ㄐㄧ ㄒㄧㄥˊ ㄏㄨㄚˊ
裴陸榮翁 ㄆㄟˊ ㄌㄨˋ ㄖㄨㄥˊ ㄨㄥ
荀羊于惠 ㄒㄩㄣˊ ㄧㄤˊ ㄩˊ ㄏㄨㄟˋ
甄麴家封 ㄓㄣ ㄑㄩˊ ㄐㄧㄚ ㄈㄥ
芮羿儲靳 ㄖㄨㄟˋ ㄧˋ ㄔㄨˇ ㄐㄧㄣˋ
汲邴糜松 ㄐㄧˊ ㄅㄧㄥˇ ㄇㄧˊ ㄙㄨㄥ
井段富巫 ㄐㄧㄥˇ ㄉㄨㄢˋ ㄈㄨˋ ㄨ
烏焦巴弓 ㄨ ㄐㄧㄠ ㄅㄚ ㄍㄨㄥ
牧隗山谷 ㄇㄨˋ ㄨㄟˇ ㄕㄢ ㄍㄨˇ
車侯宓蓬 ㄔㄜ ㄏㄡˊ ㄈㄨˊ／ㄇㄧˋ ㄆㄥˊ
全郗班仰 ㄑㄩㄢˊ ㄒㄧ ㄅㄢ ㄧㄤˇ
秋仲伊宮 ㄑㄧㄡ ㄓㄨㄥˋ ㄧ ㄍㄨㄥ
甯仇欒暴 ㄋㄧㄥˋ ㄑㄧㄡˊ ㄌㄨㄢˊ ㄅㄠˋ
甘鈄厲戎 ㄍㄢ ㄊㄡˇ／ㄉㄡˇ ㄌㄧˋ ㄖㄨㄥˊ
祖武符劉 ㄗㄨˇ ㄨˇ ㄈㄨˊ ㄌㄧㄡˊ
景詹束龍 ㄐㄧㄥˇ ㄓㄢ ㄕㄨˋ ㄌㄨㄥˊ
葉幸司韶 ㄧㄝˋ ㄒㄧㄥˋ ㄙ ㄕㄠˊ
郜黎薊薄 ㄍㄠˋ ㄌㄧˊ ㄐㄧˋ ㄅㄛˊ
印宿白懷 ㄧㄣˋ ㄙㄨˋ ㄅㄞˊ ㄏㄨㄞˊ
蒲邰從鄂 ㄆㄨˊ ㄊㄞˊ ㄘㄨㄥˊ ㄜˋ
索咸籍賴 ㄙㄨㄛˇ ㄒㄧㄢˊ ㄐㄧˊ ㄌㄞˋ
卓藺屠蒙 ㄓㄨㄛˊ ㄌㄧㄣˋ ㄊㄨˊ ㄇㄥˊ
池喬陰鬱 ㄔˊ ㄑㄧㄠˊ ㄧㄣ ㄩˋ
胥能蒼雙 ㄒㄩ ㄋㄞˋ ㄘㄤ ㄕㄨㄤ
聞莘黨翟 ㄨㄣˊ ㄕㄣ ㄉㄤˇ ㄓㄞˊ
譚貢勞逄 ㄊㄢˊ ㄍㄨㄥˋ ㄌㄠˊ ㄆㄤˊ
姬申扶堵 ㄐㄧ ㄕㄣ ㄈㄨˊ ㄉㄨˇ
冉宰酈雍 ㄖㄢˇ ㄗㄞˇ ㄌㄧˋ ㄩㄥ
郤璩桑桂 ㄒㄧˋ ㄑㄩˊ ㄙㄤ ㄍㄨㄟˋ
濮牛壽通 ㄆㄨˊ ㄋㄧㄡˊ ㄕㄡˋ ㄊㄨㄥ
邊扈燕冀 ㄅㄧㄢ ㄏㄨˋ ㄧㄢ ㄐㄧˋ
郟浦尚農 ㄐㄧㄚˊ ㄆㄨˇ ㄕㄤˋ ㄋㄨㄥˊ
溫別莊晏 ㄨㄣ ㄅㄧㄝˊ ㄓㄨㄤ ㄧㄢˋ
柴瞿閻充 ㄔㄞˊ ㄑㄩˊ ㄧㄢˊ ㄔㄨㄥ
慕連茹習 ㄇㄨˋ ㄌㄧㄢˊ ㄖㄨˊ ㄒㄧˊ
宦艾魚容 ㄏㄨㄢˋ ㄞˋ ㄩˊ ㄖㄨㄥˊ
向古易慎 ㄒㄧㄤˋ ㄍㄨˇ ㄧˋ ㄕㄣˋ
戈廖庾終 ㄍㄜ ㄌㄧㄠˋ ㄩˇ ㄓㄨㄥ
暨居衡步 ㄐㄧˋ ㄐㄩ ㄏㄥˊ ㄅㄨˋ
都耿滿弘 ㄉㄨ ㄍㄥˇ ㄇㄢˇ ㄏㄨㄥˊ
匡國文寇 ㄎㄨㄤ ㄍㄨㄛˊ ㄨㄣˊ ㄎㄡˋ
廣祿闕東 ㄍㄨㄤˇ ㄌㄨˋ ㄑㄩㄝˋ ㄉㄨㄥ
歐殳沃利 ㄡ ㄕㄨ ㄨㄛˋ ㄌㄧˋ
蔚越夔隆 ㄨㄟˋ ㄩㄝˋ ㄎㄨㄟˊ ㄌㄨㄥˊ
師鞏厙聶 ㄕ ㄍㄨㄥˇ ㄕㄜˋ ㄋㄧㄝˋ
晁勾敖融 ㄔㄠˊ ㄍㄡ ㄠˊ ㄖㄨㄥˊ
冷訾辛闞 ㄌㄥˇ ㄗ ㄒㄧㄣ ㄎㄢˋ
那簡饒空 ㄋㄚ ㄐㄧㄢˇ ㄖㄠˊ ㄎㄨㄥ
曾毋沙乜 ㄗㄥ ㄨˊ ㄕㄚ ㄋㄧㄝˋ
養鞠須豐 ㄧㄤˇ ㄐㄩˊ ㄒㄩ ㄈㄥ
巢關蒯相 ㄔㄠˊ ㄍㄨㄢ ㄎㄨㄞˇ ㄒㄧㄤˋ
查后荊紅 ㄓㄚ ㄏㄡˋ ㄐㄧㄥ ㄏㄨㄥˊ
游竺權逯 ㄧㄡˊ ㄓㄨˊ ㄑㄩㄢˊ ㄌㄨˋ
蓋益桓公 ㄍㄞˋ／ㄍㄜˇ ㄧˋ ㄏㄨㄢˊ ㄍㄨㄥ
晉楚閆法 ㄐㄧㄣˋ ㄔㄨˇ ㄧㄢˊ ㄈㄚˇ
汝鄢涂欽 ㄖㄨˇ ㄧㄢ ㄊㄨˊ ㄑㄧㄣ
歸海岳帥 ㄍㄨㄟ ㄏㄞˇ ㄩㄝˋ ㄕㄨㄞˋ
緱亢況郈 ㄍㄡ ㄎㄤˋ ㄎㄨㄤˋ ㄏㄡˋ
商牟佘佴 ㄕㄤ ㄇㄡˊ ㄕㄜˊ ㄋㄞˋ
墨哈譙笪 ㄇㄛˋ ㄏㄚˇ ㄑㄧㄠˊ ㄉㄚˊ
年愛陽佟 ㄋㄧㄢˊ ㄞˋ ㄧㄤˊ ㄊㄨㄥˊ
言福麥區 ㄧㄢˊ ㄈㄨˊ ㄇㄞˋ ㄡ
冼鄺 ㄒㄧㄢˇ ㄎㄨㄤˋ`.split("\n").forEach(l => { const [cs,...z] = l.split(" "); [...cs].forEach((c,i) => SUR_Z.set(c,z[i])); });
"万俟 ㄇㄛˋ ㄑㄧˊ,司馬 ㄙ ㄇㄚˇ,上官 ㄕㄤˋ ㄍㄨㄢ,歐陽 ㄡ ㄧㄤˊ,夏侯 ㄒㄧㄚˋ ㄏㄡˊ,諸葛 ㄓㄨ ㄍㄜˇ,聞人 ㄨㄣˊ ㄖㄣˊ,東方 ㄉㄨㄥ ㄈㄤ,赫連 ㄏㄜˋ ㄌㄧㄢˊ,皇甫 ㄏㄨㄤˊ ㄈㄨˇ,尉遲 ㄩˋ ㄔˊ,公羊 ㄍㄨㄥ ㄧㄤˊ,澹臺 ㄊㄢˊ ㄊㄞˊ,公冶 ㄍㄨㄥ ㄧㄝˇ,宗政 ㄗㄨㄥ ㄓㄥˋ,濮陽 ㄆㄨˊ ㄧㄤˊ,淳于 ㄔㄨㄣˊ ㄩˊ,單于 ㄔㄢˊ ㄩˊ,太叔 ㄊㄞˋ ㄕㄨˊ,申屠 ㄕㄣ ㄊㄨˊ,公孫 ㄍㄨㄥ ㄙㄨㄣ,仲孫 ㄓㄨㄥˋ ㄙㄨㄣ,軒轅 ㄒㄩㄢ ㄩㄢˊ,令狐 ㄌㄧㄥˊ ㄏㄨˊ,鍾離 ㄓㄨㄥ ㄌㄧˊ,宇文 ㄩˇ ㄨㄣˊ,長孫 ㄓㄤˇ ㄙㄨㄣ,慕容 ㄇㄨˋ ㄖㄨㄥˊ,鮮于 ㄒㄧㄢ ㄩˊ,閭丘 ㄌㄩˊ ㄑㄧㄡ,司徒 ㄙ ㄊㄨˊ,司空 ㄙ ㄎㄨㄥ,亓官 ㄑㄧˊ ㄍㄨㄢ,司寇 ㄙ ㄎㄡˋ,仉督 ㄓㄤˇ ㄉㄨ,子車 ㄗˇ ㄐㄩ,顓孫 ㄓㄨㄢ ㄙㄨㄣ,端木 ㄉㄨㄢ ㄇㄨˋ,巫馬 ㄨ ㄇㄚˇ,公西 ㄍㄨㄥ ㄒㄧ,漆雕 ㄑㄧ ㄉㄧㄠ,樂正 ㄩㄝˋ ㄓㄥˋ,壤駟 ㄖㄤˇ ㄙˋ,公良 ㄍㄨㄥ ㄌㄧㄤˊ,拓跋 ㄊㄨㄛˋ ㄅㄚˊ,夾谷 ㄐㄧㄚˊ ㄍㄨˇ,宰父 ㄗㄞˇ ㄈㄨˇ,穀梁 ㄍㄨˇ ㄌㄧㄤˊ,有琴 ㄧㄡˇ ㄑㄧㄣˊ,段干 ㄉㄨㄢˋ ㄍㄢ,百里 ㄅㄞˇ ㄌㄧˇ,東郭 ㄉㄨㄥ ㄍㄨㄛ,南門 ㄋㄢˊ ㄇㄣˊ,呼延 ㄏㄨ ㄧㄢˊ,羊舌 ㄧㄤˊ ㄕㄜˊ,微生 ㄨㄟˊ ㄕㄥ,梁丘 ㄌㄧㄤˊ ㄑㄧㄡ,左丘 ㄗㄨㄛˇ ㄑㄧㄡ,東門 ㄉㄨㄥ ㄇㄣˊ,西門 ㄒㄧ ㄇㄣˊ,伯賞 ㄅㄛˊ ㄕㄤˇ,南宮 ㄋㄢˊ ㄍㄨㄥ,第五 ㄉㄧˋ ㄨˇ,范姜 ㄈㄢˋ ㄐㄧㄤ,張簡 ㄓㄤ ㄐㄧㄢˇ".split(",").forEach(x => { const [n,...z] = x.split(" "); SUR_Z.set(n,z.join("　")); });
function surReading(x){
  if (SUR_Z.has(x)) return SUR_Z.get(x);
  const z = [...x].map(c => SUR_Z.get(c) || CHARS.get(c)?.zhuyin);
  return z.every(Boolean) ? z.join("　") : "";
}
/* 姓氏：[常見, 罕見] */
const W = s => s.split(" ");
const SURNAMES = {
  tw:[W("陳 林 黃 張 李 王 吳 劉 蔡 楊 許 鄭 謝 洪 郭 邱 曾 廖 賴 徐 周 葉 蘇 莊"),W("歐陽 上官 司徒 端木 范姜 張簡 皇甫 諸葛 湛 藺 佘 郜")],
  cn:[W("王 李 張 劉 陳 楊 黃 趙 吳 周"),W("歐陽 上官 司馬 諸葛 慕容 令狐 南宮 西門")],
  hk:[W("陳 黃 李 梁 張 王 劉 何 吳 林"),W("司徒 歐陽 麥 區 冼 鄺")],
  jp:[W("佐藤 鈴木 高橋 田中 伊藤 渡辺 山本 中村 小林 加藤 斎藤 松本 井上 木村 清水 山口 池田 阿部 橋本 石川"),W("小鳥遊 月見里 東雲 如月 御手洗 四月一日 神代 一条 九条 西園寺 伊集院 勅使河原 五十嵐 橘 黒崎 神崎 水無月 霧島 氷室 雨宮 月城 天宮 御影 榊 白鳥")],
  kr:[W("김 이 박 최 정 강 조 윤 장 임"),W("남궁 선우 황보 제갈")],
  en:[W("Smith Johnson Williams Brown Jones Miller Davis Wilson Taylor Anderson Thomas Moore Martin Clark Lewis Walker Hall Young King Wright"),W("Ashdown Fairchild Holloway Thorne Winslow Ashford Blackwood Whitlock Sinclair Hawthorne Ravenscroft Everhart Lockwood Sterling Pemberton Harrow Vale Mercer Wren Carrow")],
  fr:[W("Martin Bernard Dubois Thomas Robert Petit Richard Durand Leroy Moreau Simon Laurent Lefebvre Michel Roux David Bertrand Fournier Girard Bonnet"),W("Delacroix Beaumont Rousselot Beauvais Villeneuve Montclair Lacroix Chevalier Desrosiers Valois Beaulieu Delorme Saint-Clair Montreuil Aubert Lenoir")],
  de:[W("Müller Schmidt Schneider Fischer Weber Meyer"),W("Rosenthal Sommerfeld Falkenberg")],
  es:[W("García Rodríguez González Fernández López Martínez"),W("Villaseñor Montenegro Santillán")],
  it:[W("Rossi Russo Ferrari Esposito Bianchi Romano"),W("Belvedere Montefiore Castellani")],
  ru:[W("Иванов Смирнов Кузнецов Попов Соколов Петров Васильев Михайлов Новиков Фёдоров Морозов Волков Алексеев Лебедев Семёнов Орлов"),W("Вяземский Оболенский Белозерский Воронцов Шереметев Зимин Снегирёв Громов Чернов Ястребов Соболевский Заречный")],
  nd:[W("Johansson Andersson Hansen Nielsen Johansen"),W("Lindqvist Bergström")]
};
/* 擴充姓氏：姓:中譯（日文為讀音） */
const MORE_SUR = {"jp":[["山下:やました","石井:いしい","小川:おがわ","前田:まえだ","岡田:おかだ","長谷川:はせがわ","藤田:ふじた","後藤:ごとう","近藤:こんどう","村上:むらかみ","遠藤:えんどう","青木:あおき","坂本:さかもと","福田:ふくだ","太田:おおた","西村:にしむら","藤井:ふじい","金子:かねこ","岡本:おかもと","藤原:ふじわら","中野:なかの","三浦:みうら","原田:はらだ","中川:なかがわ","松田:まつだ","竹内:たけうち","小野:おの","田村:たむら","中山:なかやま","和田:わだ","石田:いしだ","森田:もりた","上田:うえだ","原:はら","内田:うちだ","柴田:しばた","酒井:さかい","宮崎:みやざき","横山:よこやま","高木:たかぎ","安藤:あんどう","宮本:みやもと","大野:おおの","小島:こじま","工藤:くどう","谷口:たにぐち","今井:いまい","高田:たかだ","増田:ますだ","丸山:まるやま"],["朝霧:あさぎり","綾小路:あやのこうじ","有栖川:ありすがわ","一ノ瀬:いちのせ","九十九:つくも","百目鬼:どうめき","五百旗頭:いおきべ","不知火:しらぬい","鬼灯:ほおずき","白雪:しらゆき","星宮:ほしみや","風間:かざま","雪村:ゆきむら","桜庭:さくらば","藤堂:とうどう","鷹司:たかつかさ","冷泉:れいぜい","京極:きょうごく","真田:さなだ","伊達:だて","上杉:うえすぎ","織田:おだ","明智:あけち","黒羽:くろば","久遠:くおん","緋村:ひむら","天城:あまぎ","鳳:おおとり","龍崎:りゅうざき","獅子堂:ししどう","蓮見:はすみ","葉月:はづき","朔間:さくま","望月:もちづき","若月:わかつき","秋月:あきづき","長宗我部:ちょうそがべ","小比類巻:こひるいまき","薬袋:みない","十六夜:いざよい","八月一日:ほづみ","春夏秋冬:ひととせ","栗花落:つゆり","雲雀:ひばり","鵜飼:うかい","鳴海:なるみ","水瀬:みなせ","綾瀬:あやせ"]],"kr":[["한:韓","오:吳","서:徐","신:申","권:權","황:黃","안:安","송:宋","류:柳","홍:洪","전:全","고:高","문:文","양:梁","손:孫","배:裴","백:白","허:許","유:劉","남:南","심:沈","노:盧","하:河","곽:郭","성:成","차:車","주:朱","우:禹","구:具","민:閔"],["독고:獨孤","사공:司空","서문:西門","동방:東方","어:魚","육:陸","편:片","피:皮","빈:賓","탁:卓","연:延","설:薛","길:吉","봉:奉","추:秋"]],"en":[["Garcia:加西亞","Martinez:馬丁尼茲","Robinson:羅賓森","Rodriguez:羅德里格斯","Lee:李","Allen:艾倫","Scott:史考特","Green:格林","Baker:貝克","Adams:亞當斯","Nelson:尼爾森","Hill:希爾","Campbell:坎貝爾","Mitchell:米契爾","Roberts:羅伯茲","Carter:卡特","Phillips:菲利普斯","Evans:伊凡斯","Turner:透納","Parker:帕克","Collins:柯林斯","Edwards:愛德華茲","Stewart:史都華","Morris:莫里斯","Murphy:墨菲","Cook:庫克","Rogers:羅傑斯","Morgan:摩根","Cooper:庫柏","Reed:里德","Bailey:貝利","Bell:貝爾","Kelly:凱利","Howard:霍華","Ward:沃德","Cox:考克斯","Brooks:布魯克斯","Gray:格雷","Watson:華生","Hughes:休斯","Price:普萊斯","Bennett:班奈特","Wood:伍德","Barnes:巴恩斯","Ross:羅斯","Foster:福斯特"],["Ashcroft:艾許克羅夫特","Beaumont:博蒙特","Blackthorn:布萊克索恩","Evergreen:艾佛格林","Nightingale:南丁格爾","Ravenwood:雷文伍德","Fairfax:費爾法克斯","Kingsley:金斯利","Lancaster:蘭開斯特","Ashby:艾許比","Wolfe:沃爾夫","Frost:佛斯特","Storm:史東姆","Hollis:霍利斯","Marlowe:馬羅","Sutherland:薩瑟蘭","Whitmore:惠特摩爾","Graves:葛瑞夫斯","Crane:克萊恩","Sawyer:索耶","Larkin:拉金","Rosewood:羅斯伍德","Silverton:西爾弗頓","Winterbourne:溫特伯恩","Greyson:格雷森","Delaney:德萊尼","Vance:凡斯","Hartwell:哈特韋爾","Merriweather:梅里韋瑟","Stirling:斯特靈","Holloway:哈洛威","Everly:艾佛利","Arkwright:阿克萊特","Thackeray:薩克雷","Pendragon:潘德拉貢"]],"fr":[["Dupont:杜邦","Lambert:朗貝爾","Fontaine:豐丹","Rousseau:盧梭","Vincent:樊尚","Muller:米勒","Faure:富爾","André:安德烈","Mercier:梅西耶","Blanc:布朗","Guérin:蓋蘭","Boyer:布瓦耶","Garnier:加尼耶","Chevallier:舍瓦利耶","François:弗朗索瓦","Legrand:勒格朗","Gauthier:戈蒂耶","Perrin:佩蘭","Robin:羅班","Clément:克萊蒙","Morin:莫蘭","Nicolas:尼古拉","Henry:亨利","Roussel:魯塞爾","Mathieu:馬蒂厄","Gautier:高提耶","Masson:馬松","Marchand:馬爾尚","Duval:杜瓦爾","Denis:德尼"],["Deveraux:德弗羅","Belmont:貝爾蒙","Rochefort:羅什福爾","Montague:蒙塔居","Valmont:瓦爾蒙","Duchamp:杜象","Lavigne:拉維涅","Beaumarchais:博馬舍","Châteauneuf:夏托納夫","Desmarais:德馬雷","Fleury:弗勒里","Bellerose:貝爾羅斯","Clairmont:克萊爾蒙","Sauvage:索瓦熱","Dumont:杜蒙","Lucien:呂西安","Marchal:馬沙爾","Vaillant:瓦揚","Noirot:努瓦羅","Soleil:索萊伊"]],"de":[["Wagner:華格納","Becker:貝克","Schulz:舒爾茨","Hoffmann:霍夫曼","Schäfer:舍費爾","Koch:科赫","Bauer:鮑爾","Richter:里希特","Klein:克萊因","Wolf:沃爾夫","Schröder:施羅德","Neumann:諾伊曼","Schwarz:施瓦茨","Zimmermann:齊默曼","Braun:布勞恩","Krüger:克呂格爾","Hofmann:霍夫曼","Hartmann:哈特曼","Lange:朗格","Schmitt:施米特","Werner:維爾納","Krause:克勞澤","Meier:邁爾","Lehmann:雷曼","Köhler:科勒","Herrmann:赫爾曼","König:柯尼希","Walter:瓦爾特","Huber:胡伯","Kaiser:凱澤"],["Falkenrath:法爾肯拉特","Eisenberg:艾森貝格","Silberstein:西爾伯施坦","Winterfeld:溫特費爾德","Morgenstern:摩根斯坦","Lichtenberg:利希滕貝格","Rabenholz:拉本霍爾茨","Greifenstein:格賴芬施坦","Adler:阿德勒","Nachtigall:納赫提加爾","Schwanenfeld:施萬恩費爾德","Blumenthal:布魯門塔爾","Drachenfels:德拉亨費爾斯","Sternberg:施特恩貝格","Wintermantel:溫特曼特爾"]],"es":[["Sánchez:桑切斯","Pérez:佩雷斯","Gómez:戈麥斯","Díaz:迪亞斯","Hernández:埃爾南德斯","Muñoz:穆尼奧斯","Álvarez:阿爾瓦雷斯","Romero:羅梅羅","Alonso:阿隆索","Gutiérrez:古鐵雷斯","Navarro:納瓦羅","Torres:托雷斯","Domínguez:多明格斯","Vázquez:巴斯克斯","Ramos:拉莫斯","Gil:希爾","Ramírez:拉米雷斯","Serrano:塞拉諾","Blanco:布蘭科","Molina:莫利納","Morales:莫拉雷斯","Ortega:奧爾特加","Delgado:德爾加多","Castro:卡斯楚","Ortiz:奧爾蒂斯","Rubio:魯比奧","Marín:馬林","Sanz:桑斯","Iglesias:伊格萊西亞斯","Medina:梅迪納"],["Monteverde:蒙特維德","Villareal:比利亞雷亞爾","Salvatierra:薩爾瓦鐵拉","Arriaga:阿里亞加","Valderrama:巴爾德拉馬","Alvarado:阿爾瓦拉多","Santamaría:聖瑪利亞","Luján:盧漢","Belmonte:貝爾蒙特","Escalante:埃斯卡蘭特","Altamirano:阿爾塔米拉諾","Cienfuegos:西恩富戈斯","Montalbán:蒙塔爾班","Solís:索利斯","Villalobos:比利亞洛沃斯"]],"it":[["Colombo:可倫坡","Ricci:里奇","Marino:馬里諾","Greco:格雷科","Bruno:布魯諾","Gallo:加洛","Conti:孔蒂","De Luca:德盧卡","Mancini:曼奇尼","Costa:科斯塔","Giordano:喬達諾","Rizzo:里佐","Lombardi:隆巴迪","Moretti:莫雷蒂","Barbieri:巴爾別里","Fontana:豐塔納","Santoro:桑托羅","Mariani:馬里亞尼","Rinaldi:里納爾迪","Caruso:卡魯索","Ferrara:費拉拉","Galli:加利","Martini:馬丁尼","Leone:萊昂內","Longo:隆戈","Gentile:真蒂萊","Martinelli:馬丁內利","Vitale:維塔萊","Serra:塞拉","Coppola:柯波拉"],["Della Rovere:德拉羅韋雷","Montanari:蒙塔納里","Visconti:維斯孔蒂","Orsini:奧爾西尼","Valentini:瓦倫蒂尼","Bellandi:貝蘭迪","Stellato:斯特拉托","Lunardi:盧納爾迪","Aldobrandini:阿爾多布蘭迪尼","Fiorentino:菲奧倫蒂諾","Moravia:莫拉維亞","Corvino:科爾維諾","Sforza:斯福爾扎","Gonzaga:貢扎加","Malaspina:馬拉斯皮納"]],"ru":[["Козлов:科茲洛夫/科茲洛娃","Степанов:斯捷潘諾夫/斯捷潘諾娃","Николаев:尼古拉耶夫/尼古拉耶娃","Захаров:扎哈羅夫/扎哈羅娃","Зайцев:扎伊采夫/扎伊采娃","Соловьёв:索洛維約夫/索洛維約娃","Борисов:鮑里索夫/鮑里索娃","Яковлев:雅科夫列夫/雅科夫列娃","Григорьев:格里戈里耶夫/格里戈里耶娃","Романов:羅曼諾夫/羅曼諾娃","Воробьёв:沃羅比約夫/沃羅比約娃","Сергеев:謝爾蓋耶夫/謝爾蓋耶娃","Андреев:安德烈耶夫/安德烈耶娃","Макаров:馬卡羅夫/馬卡羅娃","Никитин:尼基京/尼基京娜","Ильин:伊林/伊林娜","Павлов:帕夫洛夫/帕夫洛娃","Богданов:波格丹諾夫/波格丹諾娃","Беляев:別利亞耶夫/別利亞耶娃","Комаров:科馬羅夫/科馬羅娃"],["Лунин:盧寧/盧寧娜","Звездин:茲韋茲金/茲韋茲金娜","Метелин:梅捷林/梅捷林娜","Морозовский:莫羅佐夫斯基/莫羅佐夫斯卡婭","Соловецкий:索洛韋茨基/索洛韋茨卡婭","Ланской:蘭斯科伊/蘭斯卡婭","Туманов:圖馬諾夫/圖馬諾娃","Радужный:拉杜日內/拉杜日娜雅","Серебров:謝列布羅夫/謝列布羅娃","Златов:茲拉托夫/茲拉托娃","Вольский:沃利斯基/沃利斯卡婭","Державин:傑爾扎溫/傑爾扎溫娜","Ветров:韋特羅夫/韋特羅娃","Лазарев:拉扎列夫/拉扎列娃","Северов:謝韋羅夫/謝韋羅娃"]],"nd":[["Karlsson:卡爾松","Nilsson:尼爾松","Eriksson:艾瑞克松","Larsson:拉爾松","Olsson:奧爾松","Persson:佩爾松","Svensson:斯文松","Gustafsson:古斯塔夫松","Pettersson:彼得松","Jensen:延森","Pedersen:佩德森","Christensen:克里斯滕森","Larsen:拉森","Sørensen:索倫森","Olsen:奧爾森","Berg:貝里","Haugen:豪根","Virtanen:維爾塔寧","Korhonen:科爾霍寧","Mäkinen:麥基寧"],["Lindgren:林格倫","Sjöberg:舍貝里","Dahlström:達爾斯特倫","Nordström:諾德斯特倫","Ekström:埃克斯特倫","Stjernberg:舍恩貝里","Ravndal:拉文達爾","Bjørnstad:比約恩斯塔","Solheim:索爾海姆","Ulvestad:烏爾韋斯塔","Frostad:弗羅斯塔","Nyström:紐斯特倫","Hallberg:哈爾貝里","Vinterberg:溫特伯格","Aurén:奧倫"]]};
for (const [cc, groups] of Object.entries(MORE_SUR)) groups.forEach((g,i) => g.forEach(x => {
  const [name, val] = x.split(":");
  if (cc === "jp") { if (!JP_KANA.has(name)) JP_KANA.set(name, val); }
  else if (!SUR_TR[cc].has(name)) SUR_TR[cc].set(name, val);
  if (!SURNAMES[cc][0].includes(name) && !SURNAMES[cc][1].includes(name)) SURNAMES[cc][i].push(name);
}));
const F_CHARS = "璃琉漪黛瑤瓊璐瓔棠梨杏桃柳荷葵蕪芙鸞凰緲汐秀麗淑芬美玲惠雅娟婷怡雯妍妤菲霏姝靜蘭芷蓁欣萱蓉蕙梅蓮菊柔紫姿琳莉俐鈴翎菱綾琇倩茜媛婕玫妮嫻瑛櫻瑩盈薇綺緋卉芳香湘珈嫣嬿姣姮娥嬋娉裊嫋婀娜嫚嬌俏婧婍妙姈嫈嫵媚嫺姀妘姒姞嫄娸婼嫕嬡妧姃紈羅紗錦繡緹縈纓絮絲綰緗縹紜綸紘雰霙雩零";
const M_CHARS = "淵鋒刃劍焱熾傲烈肅鵬鯤狼雷嵩崢雄武龍金財偉建宏豪志傑勇毅俊駿峻弘廷冠碩翰軒宸鈞凱浩昊鑫霆禹峰麟榮進博柏剛強威猛虎彪豹彬戟戈鎧盾弓箭驍驥騏騫驊驤馳騁征赳桀梟戰衛捍魁霸烽焰煌燦爍炯炫焜燎烜旋昂拓創闊邁灝濬澔竣棟樑梁柱杰健壯炳燿耀赫奐寰宬寅卯酉戌亥甲乙勛勻勉勁";
const NO_RANDOM = "如聽扶搖驚折庚回長朝年忘荊朱水生財進菊攸令然若寒情玄衿龍金準矩憲籍究略謀諭詮詞賦箴彰讓恕儉廉悌超通顯達陞登恢廓爵祿鼎圭璽闕人僩鳴行高邪敬緝好則內木連蜷杜辛夷中東少司落漢暗雙女樞開握河問降蟄小滿芒種逾不咎既濟利含厚載自見未深樹觀重九犀西酥輪烏破軍貪七殺太阿盧巨莫干將焦尾綠繞號一兒國滴漱洇汩礫塵池霎晷斗杓魄冥影幻虛無止劫讖祭巫霾闇晦殤燼灰孤獨離寂寥瞑魅漠臣侯戌亥酉卯寅甲乙狼狐龜麝蟬朏朣娸姒姞姀婼嫕戈盾弓箭戟衛捍戰桀梟死之亦以其予余吾汝若兮矣乎也斯爾然焉爰別終往來今昔舊時年歲色聲味旦夕酒茶巷窗扉帷幔裳袖裾鼓橋驛蓑樵漁爐橈楫藕菘蒿蕎稷穗稼杞枳櫟柑橙柚檸檎沙灣津涯瀨濯泮首凡考耆胤嗣裔育佐固長久適豫沄桉薈雩零臺廊閣樓榭陌阡堂簷唱棋畫宙紅赤白虎豹麋獅鵰雕鯉鶬鷗鴛鴦雀翟駒";
const COMMON = "家豪志明建宏俊傑偉文雅婷怡君淑芬惠美玲欣妤詩涵宜冠宇廷承恩翰宥品睿子晴詠妍佳嘉安琳庭瑜軒心萱穎柏哲凱銘浩翔祐佑誠思語彤真琪慧婕潔瑋";
const RARE = "疏影歡晦微江墨淵霜雪璃琉夜燼棲遲硯闌洛瀾汐漪渺泠湛溟汀瀟霽霄靄霧露虹霞曜曉暮昭曄燁煜熠炎焱煙煦熾燃燈燭絳黛素蒼碧翠丹朱白銀刃劍弦琴瑟笙簫箏笛韶韻歌吟謠鶴鳶鴻雁鷺鳳凰鸞燕鵬鯤鹿狼梧槿棠梨杏桃柳榆槐檀楠蘅蕪蘇葵荷藤葉芊蒔芙荊辭緣念憶懷諾許尋歸離孤寂默隱幽冥魄魂夢幻緲瑤瓊璟璐珞琛琅玦玨瓔珀璋鈺錚鏡簡策卷聿翱御臨絕傲凜烈肅冽衍晏晚宵朔望朧瞳眠淮洵瀲滄潯嶼崢嵩川野風颯雷淺笑初舟帆洲南北籽姝衿攸楨瑾瑄昕霏苡蓁芷歆暄璇忱奕翊臻甄禎瀚丞惟煒昀筠茗珈琇翎菱綾愷楷穆沂頤玥晞沅珩珂嫻瑀嵐緋禹擎卿曦昊牧崖巒岫嶽巍嶂崧嶠嶸峭屹岑嵋壑原陵坤塵石磊礫沙泉溪澗瀑湖潭池波浪濤潮灣渚沚湄浦津涯涓滴潺瀨漱濯潤澈淳沛淼溥瀧沁汶泓泮洇浥漾瀅瀠澂沄汩淙淞滉漣天宙穹旻震霈霓霎氤氳曛暾曈映晷昶晟晁昱晙晢暘暖暻曙暝晅旼昉昇朓朏朣斗杓璣奎昴婺冰颺颻飆飄葳蕤萋蓓蕾蕊葩苞芃苒苓苕苑茵荇荻葦蘆蒹葭薔萸茱荔菀菡萏蕖藕蔓蕎菘菖蒲艾蒿藿蘼蓀芮苹茉莞莘菁菫蔚蕭薰藺蘿楸楹榕榛樺樾橙柚檸檎杉桉梔椿樨橘柑櫟杞枳柯栩桓栖梵森枝穗稷稼竺篁筱箬珺瑭璨瓚琬琰琮璜璧瑒琨琥瑙瓏玟珏珣瑗璿璞琯玠玹珮琤璁鎏鋆鍾鐸鏗鋼鏑釗鉉鋮鎮魅寥獨殤灰朦瞑遙邈杳漠霾闇祭巫讖劫禪淨虛無止弈弋爐鐘磬之亦以其予余吾汝兮矣乎也宛翩躚珊筝鼓唱舞畫棋酒茶楫橈蓑樵漁閣樓臺榭廊橋驛陌阡巷堂簷窗扉帷幔裳袖裾襄胥斯爾焉爰邇逍遊訪渡別往來今昔舊始終夕旦歲年時景色聲味鶯鷗鶬鵲鴛鴦鵑鸝鷹隼鵰雕雀翌翕翬翾翼翟麋麝駒狐獅鯨鯉蝶蟬螢";
const TAG_CHARS = {"清冷神秘":"墨淵霜雪璃夜燼闌渺泠溟霧冥幽隱寂默玄幻緲魄魂孤離冽寒朧玦北魅寥獨殤灰朦瞑遙邈杳漠霾闇祭巫讖劫禪淨虛無止弈弋爐鐘磬","氣勢霸氣":"淵燼鋒刃劍焱熾傲凜烈肅御臨絕鵬鯤鴻狼雷霆麟龍凌崢嵩颯魄剛強威猛虎彪豹彬戟戈鎧盾弓箭驍驥騏騫驊驤馳騁征赳桀梟戰衛捍魁霸烽焰煌燦爍炯炫焜燎烜","古風詩意":"棲遲硯辭箏笙簫韶弦琴瑟吟謠卷聿簡漪汀晏蘅鳶鶴鸞舟尋歸念憶緣黛瑤洛瀟韻之亦以其予余吾汝兮矣乎也宛翩躚珊筝鼓唱舞畫棋酒茶楫橈蓑樵漁閣樓臺榭廊橋驛陌阡巷堂簷窗扉帷幔裳袖裾襄胥斯爾焉爰邇逍遊訪渡別往來今昔舊始終夕旦歲年時景色聲味采伊人舜灼窈窕琚佩玖琢磨僩鳴行高岡邪音敬緝好則內木連蜷杜辛夷旌中東少司落漢暗流雙輕羲女玉樞開照握河問降蟄小滿芒種逾不咎既濟利含厚載自見未央深樹觀重九犀喬西酥輪烏破軍貪七殺太阿盧巨莫干將焦尾綠繞號珠筑郁芯添國宗秉諺桂一依兒寶","智慧":"文明睿翰詩知思智哲穎慧敏書博研銳言靈俐聰叡悟覺識學儒儁翹謀略究諭詮詞賦箴典籍章彰斐煥韜鑒","平安健康":"安寧康禾萱泰恆怡靜福祐佑頤禧祉祜祚禔佐毓育裔胤嗣壽考耆龜綿久固磐定謐恬澹淡閒暢適豫","勇敢堅毅":"雄武志豪毅勇傑峻柏恆竹松梅凱霆駿峰擎剛強威猛虎彪豹彬戟戈鎧盾弓箭驍驥騏騫驊驤馳騁征赳桀梟戰衛捍魁霸烽焰煌燦爍炯炫焜燎烜","美麗優雅":"美麗雅婷妍姝妤娟菲霏蘭玲琇倩媛嫻姿妮瑩瑛儀秀綺珈璃琉黛瑤瓊璐珞瓔漪霞翠珺瑭璨瓚琬琰琮璜璧瑒琨琥瑙瓏玟珏珣瑗璿璞琯玠玹珮琤璁鎏鋆鍾鐸鏗鋼鏑釗鉉鋮鎮嫣嬿姣姮娥嬋娉裊嫋婀娜嫚嬌俏婧婍妙姈嫈嫵媚嫺姀妘姒姞嫄娸婼嫕嬡妧姃紈羅紗錦繡緹縈纓絮絲綰緗縹紜綸紘雰霙雩零","自然":"雨霏雲海山月星禾蓁沐林霖嵐楓峰洋澤晴夏秋春青岩雪霜汐瀾漪汀虹霞霧露淵滄川野風嶼潯舟鹿鳶棠檀楠梧崖巒岫嶽巍嶂崧嶠嶸峭屹岑嵋壑原陵坤塵石磊礫沙泉溪澗瀑湖潭池波浪濤潮灣渚沚湄浦津涯涓滴潺瀨漱濯潤澈淳沛淼溥瀧沁汶泓泮洇浥漾瀅瀠澂沄汩淙淞滉漣天宙穹旻震霈霓霎氤氳曛暾曈映晷昶晟晁昱晙晢暘暖暻曙暝晅旼昉昇朓朏朣斗杓璣奎昴婺冰颺颻飆飄葳蕤萋蓓蕾蕊葩苞芃苒苓苕苑茵荇荻葦蘆蒹葭薔萸茱荔菀菡萏蕖藕蔓蕎菘菖蒲艾蒿藿蘼蓀芮苹茉莞莘菁菫蔚蕭薰藺蘿楸楹榕榛樺樾橙柚檸檎杉桉梔椿樨橘柑櫟杞枳柯栩桓栖梵森枝穗稷稼竺篁筱箬鶯鷗鶬鵲鴛鴦鵑鸝鷹隼鵰雕雀翌翕翬翾翼翟麋麝駒狐獅鯨鯉蝶蟬螢","花草":"蘭芷蓮梅萱芸蓉蕙苡菲薇莉櫻菱茗卉芳桐槿棠梨杏桃柳蘅荷葵藤芙芊蒔葳蕤萋蓓蕾蕊葩苞芃苒苓苕苑茵荇荻葦蘆蒹葭薔萸茱荔菀菡萏蕖藕蔓蕎菘菖蒲艾蒿藿蘼蓀芮苹茉莞莘菁菫蔚蕭薰藺蘿楸楹榕榛樺樾橙柚檸檎杉桉梔椿樨橘柑櫟杞枳柯栩桓栖梵森枝穗稷稼竺篁筱箬雰霙雩零","光明希望":"光明晴陽昕希熙曦晞旭暄昊皓暉輝朗瑩星辰晨煒昀曜曉昭曄燁煜熠煦燈燭霽虹望天宙穹旻震霈霓霎氤氳曛暾曈映晷昶晟晁昱晙晢暘暖暻曙暝晅旼昉昇朓朏朣斗杓璣奎昴婺冰颺颻飆飄","快樂":"怡欣悅樂愉歆愷忻懌喜慶嬉爽溫甜甘蜜紅赤皎皚彩","品德":"正淑惠品誠恩宥謙潔仁德賢清卿修純真義信忠孝廉恕讓敦篤恭謹慎端懿婉慈悌惇憲範矩準貞卓勤儉樸諒遜寬和雍","成就":"成榮冠豪宏偉建碩鈞凱楨賢奕丞元翔功業勳績首超越凡顯達通亨昌盛隆興旺裕富貴祿爵麒鵠鶱展騰躍登陞恢廓鼎圭璽闕臣侯旋昂拓創闊邁灝濬澔竣棟樑梁柱杰健壯炳燿耀赫奐寰宬寅卯酉戌亥甲乙勛勻勉勁","珍愛祝福":"恩瑜瑾瑄珍琪祺瑞祥嘉福家瑀琳玥珂祐禎瑤瓊璐琛珀璋鈺鸞鳳念緣珺瑭璨瓚琬琰琮璜璧瑒琨琥瑙瓏玟珏珣瑗璿璞琯玠玹珮琤璁鎏鋆鍾鐸鏗鋼鏑釗鉉鋮鎮"};
const RARE_NAMES = new Set("Seraphina Persephone Ophelia Cordelia Lilith Morgana Nyx Selene Calliope Thalia Isadora Anastasia Beatrice Sylvia Octavia Rosalind Mara Dolores Nova Astra Solace Reverie Ember Raven Onyx Sable Lark Juniper Briar Marigold Sapphire Opal Vesper Orion Atlas Evander Cassius Lucian Dorian Leander Percival Tristan Gideon Silas Caspian Zephyr Phoenix Ash 朧 霞 小夜 刹那 零 響 暁 迅 伊吹 翠 瑠璃 時雨 氷雨 吹雪 白夜 椿 彼方 燈 鈴音 弓弦 神楽 桔梗 千鶴 雅 凪 宵 司 巴 柊 玲央 Céleste Colombe Rosalie Capucine Églantine Garance Ondine Mélusine Séraphine Blanche Clémence Constance Fleur Aimée Éléonore Geneviève Aurélien Florian Sylvain Gaspard Balthazar Lancelot Lucien Valentin Ange Rémi Василиса Мирослава Злата Снежана Заряна Агата Ярослава Ярослав Святослав Всеволод Ростислав Мстислав Мирон Тимофей Руслан Evangeline Elowen Wren Lysander Alaric 紫苑 琥珀 伊織 千景 朔 가온 라온 윤슬 Rowan Sage River Greta Cruz Esperanza Aapo Achille Achilles Adelheid Aino Aisling Albrecht Aldous Aliénor Allegra Almudena Altair Alva Amadeo Ambra Ambrose Amparo Anatole Andromeda Anselmo Antigone Anwen Apolline Apollo Ares Ariadne Artemis Aster Aube Augustin Augustus Aurelio Aurinko Aurèle Azalea Azucena Balder Balduin Baltasar Bear Benvenuto Björk Blaze Bluebell Brunhilde Bérénice Camelia Camellia Casandra Cassandra Cassandre Cassiopeia Celeste Cerise Ciara Cielo Cinder Circe Clotilde Clover Consuelo Cormac Corrado Cosimo Cosmo Cyprien Cyrus Célestin Dahlia Dalia Damien Daphne Dietrich Disa Dolores Donatello Doralice Dove Eberhard Echo Edelgard Eira Elowyn Elysia Embla Endymion Eskil Espérance Estrella Evaristo Evrard Ezekiel Fabián Falcon Falk Fausto Fern Fiammetta Fintan Fiorella Flaminia Flint Fortuna Fox Franca Frey Frigg Frode Frost Galahad Gaspar Gawain Gelsomina Genevieve Godric Gonzalo Gottfried Gudrun Guinevere Gunnar Gwendolyn Hades Halvard Harmony Hawk Hector Hedwig Heimdall Hera Hermine Hildegard Hrafn Hyperion Håkon Icarus Idunn Ignatius Ilmari Indigo Iolanda Irmgard Iseult Isidro Isolde Isotta Itziar Ivar Jacinthe Juno Justice Kielo Kilian Kriemhild Laurel Lavinia Lazarus Leofric Lilas Linnet Lisandro Liselotte Loki Lorelei Lothar Louison Lucifer Lumi Lune Lyra Lyric Lys Léandre Macarena Maeve Magnolia Mar Mathurin Medea Melchor Mercy Meri Merlin Michaelis Michelangelo Milagros Mimosa Minerva Mist Morwenna Måne Mélisande Nanna Niamh Nieves Noor Odin Onyxia Opaline Orión Orlando Orm Orpheus Orphée Ortensia Ottavia Pandora Patience Perceval Peregrine Perla Perle Perseus Pivoine Primrose Raban Ragnar Ragnhild Rain Ramiro Reinhard Remedios Reyes Rhiannon Rigel Rocco Rodolphe Romeo Ronan Ronja Rosalinde Rosamund Rowena Ruggero Salomé Saoirse Selvaggia Seraphine Seren Serenity Shadow Sidonie Siegfried Sieglinde Siegmund Sif Sigurd Silvano Sirius Sisu Skadi Slate Snow Snær Solange Soledad Sonne Sonnet Speranza Starling Stern Stig Séléna Séraphin Søren Taika Tancredi Thaddeus Theodora Thor Thyra Torbjørn Tristan True Turid Tuva Tyr Tähti Ulf Ulises Ulisse Uriel Urraca Valor Vega Venus Verity Vidar Walburga Wiebke Wieland Wilhelmine Winifred Wolf Ylva Ysolde Zenith Éléa Étoile Аврора Весна Влада Глафира Демьян Добрыня Есения Зоряна Изяслав Лада Любава Любомир Марфа Милослава Нонна Пелагея Радимир Радмила Роксана Савва Светозар Серафим Серафима Таисья Фаина Ярополк かぐや 伊月 信長 冬弥 冬華 冴 刀真 刻 剣 千隼 卯月 可憐 右京 司郎 周 夏目 夜一 天照 如月 小町 嵐 左近 巴御前 師走 幸村 弥彦 政宗 文月 斎 月詠 朔夜 朔太郎 武蔵 水晶 水無月 清十郎 烈 焔 煌 燎 獅童 珊瑚 瑠衣 疾風 白 真珠 睦月 碧 祈 神無月 紅 紗夜 紫 紫音 絆 緋色 縁 翡翠 銀 長月 雪菜 雷斗 霙 霜月 静御前 静流 鷲尾 黒羽 龍牙 구름 나래 나무 다솜 달래 로운 마루 바다 별 빈 새롬 새벽 설아 설화 운 월하 율 청아 초롱 태양 한결 한별 현 휘".split(" "));

for (const c of ["tw","cn","hk"]) {
  const common = SURNAMES[c][0];
  SURNAMES[c][1] = [...new Set([...SURNAMES[c][1], ...BJX_SINGLE, ...BJX_DOUBLE])].filter(x => !common.includes(x));
}
const rand = a => a[Math.floor(Math.random()*a.length)];
function shuffle(a){ a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const charGender = c => F_CHARS.includes(c) ? "f" : M_CHARS.includes(c) ? "m" : "u";
const readings = c => (CHARS.get(c)?.zhuyin || "").split("／").filter(Boolean);
const normZ = (z,any) => { z = z.replace(/[˙ˉ]/g,""); return any ? z.replace(/[ˊˇˋ]/g,"") : z; };

/* 自己寫的意義：關鍵詞 → 相關字 */
const SYN_RAW = "海:海洋瀚滄溟瀾汐浩|水:水清澄湛泠漪瀲沐淵泠|河:江川洛淮沅湘淇沂|月:月朧朔玥望汐|星:星辰曜璇|太陽:陽曦旭晞昀暉|陽光:陽曦旭晞昀暉煦|光:光明曜曄燁煜熠昭晞曦暉輝瑩|火:炎焱燼熾燃煜燁燭燈烈|風:風嵐颯|雨:雨霖霏霽露|雪:雪霜冽寒|冬:雪霜冽寒|春:春櫻桃杏芊|夏:夏荷暄|秋:秋楓|天空:霄蒼昊雲虹宇|雲:雲霄靄雯|山:山岳峰嵩崢嵐|森林:林森梧檀楠柏松|樹:柏松桐梧榆槐檀楠楓柳|花:花卉櫻梅蘭蓮荷棠槿薇芙桃杏|草:芷蘭芸蕙蘅芊葵|鳥:鳶鶴鴻雁鷺鳳凰鸞燕鵬翎羽|飛:翔翱羽鵬鳶|自由:翔翱鳶風羽野逸雲|夜:夜宵暮墨玄朧闌|黑:墨玄黛冥夜|白:白皓素霜雪|紅:紅絳丹朱緋彤|藍:藍蒼滄碧|綠:翠碧青|冷:霜雪冽寒泠凜冥|孤:孤寂默闌離|神秘:玄幽隱冥霧幻緲淵|夢:夢幻朧緲|強:雄毅凱烈傲崢鵬|勇:勇毅凱烈駿|王:君臨御宸廷鳳麟龍|帝:宸御臨龍|戰:劍刃鋒武烈|劍:劍刃鋒|俠:劍豪義瀟颯|音樂:音樂弦琴瑟笙簫箏笛韶韻歌|書:書卷硯墨簡聿翰文|詩:詩吟辭韻|聰明:睿智慧敏聰穎哲靈|智:睿智慧哲穎策|平安:安寧泰康晏祐佑|健康:康健泰|快樂:樂欣怡悅愉歆笑歡|開心:樂欣怡悅愉歆笑歡|幸福:福祥祺瑞禎嘉|希望:希望曦晞曉旭|溫柔:柔溫婉怡漪煦|善良:善仁淑惠恩|美:美麗妍姝瑤倩|玉:玉瑜瑾瑤瓊璐琛琳琪瑄玨珩|寶:寶珍琛鈺瑤|思念:念憶懷思歸|愛:愛恩珍念緣|時間:辰時晏朔韶|新:新初曉朔蘇|家:家庭歸寧";
const SYN = SYN_RAW.split("|").map(x => x.split(":"));
/* 把一個意義詞拆成小段：「平安健康」→ 平安健康、平安、健康；兩個字的詞也拆成單字 */
const STOP_CH = "的之感一般像如很想要希望";
function pieces(t){
  const out = new Set([t]);
  if (t.length > 2) for (let i = 0; i < t.length; i += 2) out.add(t.slice(i, i + 2));
  if (t.length <= 3) for (const c of t) out.add(c);
  return [...out].filter(x => x.length > 1 || !STOP_CH.includes(x));
}
const tagSets = new Map();
function tagCharSet(t){
  if (!tagSets.has(t)) {
    const ps = pieces(t), set = new Set([...(TAG_CHARS[t] || "")]);
    for (const v of CHARS.values()) if (!v.ext && ps.some(x => v.meaning.includes(x) || v.naming.includes(x))) set.add(v.char);
    tagSets.set(t, set);
  }
  return tagSets.get(t);
}
/* 符合方式：任意符合／完全符合 */
const isAll = name => (document.querySelector('input[name="'+name+'"]:checked')||{}).value === "all";
const pickedHit = cs => [...picked].some(t => cs.some(c => tagCharSet(t).has(c)));
function parseWish(){
  const terms = $("wish").value.split(/[\s、，,；;\/]+/).filter(Boolean);
  return terms.map(t => {
    const keys = $("nmSyn").checked ? SYN.filter(([k]) => t.includes(k)) : [];
    const bare = t.replace(/^(像|如|希望|想要|很)/,"").replace(/(一樣|般|的感覺|感)$/,"") || t;
    const chars = new Set(keys.flatMap(([,v]) => [...v]).filter(c => CHARS.has(c)));
    const ps = pieces(bare);   /* 放寬：詞的每一小段只要有一個字符合就算 */
    for (const v of CHARS.values()) if ((!v.ext || ps.some(y => v.char === y)) && ps.some(x => v.char === x || v.meaning.includes(x) || v.naming.includes(x))) chars.add(v.char);
    return {term:t, words:[...new Set([bare, ...ps, ...keys.map(([k])=>k)])], chars};
  });
}
const wishHitsEntry = (n,wish) => !wish.length || wish.some(w => w.words.some(x => n.meaning.includes(x) || n.tags.some(t=>t.includes(x))) || (isZh(n.country)||n.country==="zh") && [...n.name].some(c => w.chars.has(c)));
/* 取名頁「最符合的排前面」：分數越高越符合 */
const nmRank = () => $("nmRank").checked;
function entryScore(n,q){
  let sc = 0;
  for (const t of picked) { if (n.tags.includes(t)) sc += 3; else if (q.zh && [...n.name].some(c => tagCharSet(t).has(c))) sc += 1; }
  for (const w of q.wish) { if (n.meaning.includes(w.term) || n.tags.some(t => t.includes(w.term))) sc += 4; else if (wishHitsEntry(n,[w])) sc += 2; }
  return sc;
}
const comboScore = (cs,q) => wishScore(cs,q.wish) * 2 + [...picked].filter(t => cs.some(c => tagCharSet(t).has(c))).length;
const rankBy = (arr, f) => arr.map((x,i) => [x,f(x),i]).sort((a,b) => b[1]-a[1] || a[2]-b[2]).map(x => x[0]);
const wishScore = (cs,wish) => wish.filter(w => cs.some(c => w.chars.has(c))).length;

/* 取名頁 */
let gender = ""; const picked = new Set(); let limit = 12;
/* 從「查字義」挑來取名的字（存在這台裝置的瀏覽器裡） */
const USE_KEY = "huazi-use";
let useChars = [];
try { useChars = (JSON.parse(localStorage.getItem(USE_KEY)) || []).filter(c => typeof c === "string" && c.length === 1); } catch {}
let useOff = new Set();   /* 挑了但這次先不用的字 */
try { useOff = new Set(JSON.parse(localStorage.getItem(USE_KEY + "-off")) || []); } catch {}
const activeUse = () => useChars.filter(c => !useOff.has(c));
/* 同音也可以：把讀音相同的字也算進去 */
function expandUse(cs){
  if (!cs.length || !$("useHomo").checked) return cs;
  const any = $("anyTone").checked, sy = new Set(cs.flatMap(c => readings(c).map(z => normZ(z,any))));
  return [...new Set([...cs, ...CUR_CHARS.filter(c => readings(c).some(z => sy.has(normZ(z,any))))])];
}
function paintUse(){
  useOff = new Set([...useOff].filter(c => useChars.includes(c)));
  $("useConfirm").hidden = true; $("useTrash").disabled = !activeUse().length;
  try { localStorage.setItem(USE_KEY, JSON.stringify(useChars)); localStorage.setItem(USE_KEY + "-off", JSON.stringify([...useOff])); } catch {}
  document.querySelectorAll("[data-use]").forEach(b => { const on = useChars.includes(b.dataset.use); b.setAttribute("aria-pressed", on); setBtn(b, on ? "check" : "plus", on ? "已加入" : "取名", on ? "已加入取名（再按一下拿掉）" : "加入取名"); });
  const chip = c => h("button",{type:"button",title:"從挑的字拿掉「"+c+"」",on:{click:()=>toggleUse(c)}},c+" ✕");
  const tick = c => h("button",{type:"button",className:"usebtn","aria-pressed":String(!useOff.has(c)),title:"勾選或取消「"+c+"」",on:{click:()=>{ useOff.has(c) ? useOff.delete(c) : useOff.add(c); paintUse(); refresh(); }}}, (useOff.has(c) ? "☐ " : "☑ ") + c);
  $("pickPanel").hidden = !useChars.length; $("pickChips").replaceChildren(...useChars.map(chip));
  $("useChips").replaceChildren(...useChars.map(tick));
  $("useBox").hidden = !useChars.length || !(isZh($("country").value) || $("country").value === "jp");
}
function toggleUse(c){ const i = useChars.indexOf(c); if (i < 0) useChars.push(c); else { useChars.splice(i,1); useOff.delete(c); } paintUse(); refresh(); }
const useBtn = c => { const b = h("button",{type:"button",className:"usebtn",on:{click:()=>toggleUse(c)}}); b.dataset.use = c; return b; };
function chipGroup(box, items, isOn, onClick){
  box.replaceChildren(...items.map(([v,label]) => {
    const b = h("button",{type:"button",on:{click:()=>{onClick(v); [...box.children].forEach((x,i)=>x.setAttribute("aria-pressed",isOn(items[i][0])));}}},label);
    b.setAttribute("aria-pressed",isOn(v)); return b;
  }));
}
function setupChips(){
  chipGroup($("genderChips"),GENDERS,v=>gender===v,v=>{gender=v;refresh();});
  chipGroup($("tagChips"),TAGS.map(t=>[t,t]),v=>picked.has(v),v=>{picked.has(v)?picked.delete(v):picked.add(v);refresh();});
}
function renderSur(){
  const q = $("surSearch").value.trim();
  $("surChips").replaceChildren(...[...new Set([...BJX_DOUBLE, ...BJX_SINGLE, ...SURNAMES.tw[0], ...SURNAMES.tw[1]])].filter(x => !q || x.includes(q) || surReading(x).includes(q))
    .map(x => h("button",{type:"button",on:{click:()=>{ $("surMode").value="own"; $("surname").value=x; $("bjx").open=false; refresh(); }}},x,h("span",{className:"zy"},surReading(x)))));
}
$("surSearch").addEventListener("input",renderSur);
$("surSearch").addEventListener("keydown",e=>{ if (e.key==="Enter") e.preventDefault(); });
renderSur();
$("country").append(...COUNTRIES.map(([v,l])=>h("option",{value:v},l)));
$("era").append(...ERAS.map(([v,l])=>h("option",{value:v},l)));

function conditions(){
  const c = $("country").value, zh = isZh(c), ja = c === "jp";
  const inc = $("include").value.trim();
  return {c, zh, wish:parseWish(), era:$("era").value, rarity:$("rarity").value,
    inc: zh ? [...new Set([...inc].filter(isHan))] : (inc ? [inc.toLowerCase()] : []),
    badInc: zh && inc !== "" && ![...inc].some(isHan),
    incSets: zh ? [...new Set([...inc].filter(isHan))].map(ch => $("incHomo").checked ? homoSet(ch) : [ch]) : [],
    pos: zh ? $("pos").value : "", len: zh ? Number($("len").value) : 0,
    avoid: zh ? [...$("avoid").value].filter(isHan) : [], homo: null,
    surname: $("surMode").value === "own" ? $("surname").value.trim() : "",
    use: zh && $("useMode").value !== "off" ? expandUse(activeUse()) : ja && $("useMode").value !== "off" ? activeUse() : [], useMode: $("useMode").value,
    ja, jinc: ja ? inc : "", jpos: ja ? $("pos").value : "", javoid: ja ? [...$("avoid").value].filter(x => x.trim()) : []};
}
/* 某個字加上同音字（聲調可選不同） */
function homoSet(ch){
  const any = $("anyTone").checked, sy = new Set(readings(ch).map(z => normZ(z,any)));
  return [...new Set([ch, ...(sy.size ? CUR_CHARS.filter(c => readings(c).some(z => sy.has(normZ(z,any)))) : [])])];
}
function syncTone(){ $("toneBox").hidden = !($("incHomo").checked || $("useHomo").checked); }
/* 把同音欄位變成每個字可接受的讀音 */
function parseHomo(){
  const raw = $("homo").value.trim(); if (!raw) return null;
  const any = $("anyTone").checked; let syl = [];
  if (/[ㄅ-ㄩ]/.test(raw)) {
    syl = (raw.match(/˙?[ㄅ-ㄩ]+[ˊˇˋ˙ˉ]?/g) || []).map(z => [normZ(z,any)]);
  } else {
    for (const ch of [...raw].filter(isHan)) {
      const r = readings(ch);
      if (!r.length) return {error:"內建字庫沒有「"+ch+"」。請改填注音，例如 ㄗˇ ㄑㄧㄥˊ。"};
      syl.push(r.map(z=>normZ(z,any)));
    }
  }
  if (!syl.length) return {error:"同音欄位請填中文字或注音。"};
  if (syl.length > 2) return {error:"同音欄位最多填 2 個字（只填名字，不要填姓）。"};
  const lists = syl.map(s => CUR_CHARS.filter(c => readings(c).some(z => s.includes(normZ(z,any)))));
  return {syl, lists, original:[...raw].filter(isHan).join("")};
}
function matchName(name, q){
  const cs = [...name];
  if (q.len && cs.length !== q.len) return false;
  if (q.avoid.some(a => name.includes(a))) return false;
  if (q.use.length && (q.useMode === "only" ? !cs.every(c => q.use.includes(c)) : !cs.some(c => q.use.includes(c)))) return false;
  const S = q.incSets && q.incSets.length ? q.incSets : q.inc.map(x => [x]);
  if (!S.every(set => set.some(x => name.includes(x)))) return false;
  if (q.pos === "first" && S.length && !S[0].includes(cs[0])) return false;
  if (q.pos === "last" && S.length && !S[S.length-1].includes(cs[cs.length-1])) return false;
  if (q.homo) {
    if (q.homo.error || cs.length !== q.homo.lists.length || name === q.homo.original) return false;
    if (!cs.every((c,i) => q.homo.lists[i].includes(c))) return false;
  }
  return true;
}
/* 日文：指定用字、位置、不要的字、挑的字（日文漢字的讀法不固定，所以只從內建名字庫裡找） */
function matchJa(n, q){
  const cs = [...n.name];
  if (q.javoid.some(a => n.name.includes(a))) return false;
  if (q.use.length) {
    if (q.useMode === "only" ? !cs.every(c => q.use.includes(c)) : !cs.some(c => q.use.includes(c))) return false;
  }
  if (q.jinc) {
    const han = [...q.jinc].filter(isHan);
    if (han.length) {
      if (!han.every(x => n.name.includes(x))) return false;
      if (q.jpos === "first" && cs[0] !== han[0]) return false;
      if (q.jpos === "last" && cs[cs.length-1] !== han[han.length-1]) return false;
    } else {
      const kana = q.jinc.toLowerCase(), rd = n.reading.toLowerCase();
      if (!(n.name.toLowerCase().includes(kana) || rd.includes(kana))) return false;
      if (q.jpos === "first" && !(rd.startsWith(kana) || n.name.toLowerCase().startsWith(kana))) return false;
      if (q.jpos === "last" && !(n.name.toLowerCase().endsWith(kana) || rd.split(/\s+/)[0].endsWith(kana))) return false;
    }
  }
  return true;
}
const genderOK = g => !gender || (gender === "u" ? g === "u" : g === gender || g === "u");
const isRareEntry = n => isZh(n.country) || n.country === "zh" ? (n.country === "zh") : RARE_NAMES.has(n.name);
function filterLib(q){
  return NAMES.filter(n =>
    (n.country === q.c || (q.zh && n.country === "zh")) &&
    genderOK(n.g) &&
    (!q.era || n.eras.includes(q.era)) &&
    (!q.rarity || (q.rarity === "rare") === isRareEntry(n)) &&
    (isAll("nmMode") ? [...picked].every(t => n.tags.includes(t) || (q.zh && [...n.name].some(c => tagCharSet(t).has(c)))) && q.wish.every(w => wishHitsEntry(n,[w]))
      : ((!picked.size && !q.wish.length) || (picked.size && (n.tags.some(t => picked.has(t)) || (q.zh && pickedHit([...n.name])))) || (q.wish.length && wishHitsEntry(n,q.wish)))) &&
    (q.zh ? matchName(n.name,q) : q.ja ? matchJa(n,q) : q.inc.every(x => (n.name+" "+n.reading).toLowerCase().includes(x)))
  ).map(n => ({...n, country:q.c, surname:q.surname, middle:ownMiddle(q.c)}));
}
function makeCombo(cs, q, note){
  const gs = cs.map(charGender);
  return {country:q.c, name:cs.join(""), reading:"", g: gs.includes("f") ? "f" : gs.includes("m") ? "m" : "u", surname:q.surname,
    tags: TAGS.filter(t => cs.some(c => TAG_CHARS[t].includes(c))),
    meaning: cs.map(c => "「"+c+"」"+(CHARS.get(c)?.naming || CHARS.get(c)?.meaning || "內建字庫沒有這個字，請查辭典")).join("；"), note};
}
/* 隨機組合中文名字；strict 為 false 時不看意義和常見程度 */
function combos(q, strict){
  let lists;
  if (q.homo) lists = q.homo.lists;
  else {
    let pool = CUR_CHARS.filter(c => !NO_RANDOM.includes(c));
    if (q.era) { const used = new Set(NAMES.filter(n => (n.country === "tw" || n.country === q.c) && n.eras.includes(q.era)).flatMap(n => [...n.name])); pool = pool.filter(c => used.has(c)); }
    const all = [...new Set([...pool, ...q.inc, ...(q.incSets||[]).flat(), ...q.use])], base = q.use.length && q.useMode === "only" ? q.use : all;
    lists = q.len === 1 ? [base] : [base, base];
  }
  lists = lists.map(l => l.filter(c => q.inc.includes(c) || (q.incSets||[]).some(st => st.includes(c)) || (q.use.includes(c) && !q.avoid.includes(c)) || (genderOK(charGender(c)) && !q.avoid.includes(c))));
  const out = [];
  const test = cs => {
    if (new Set(cs).size !== cs.length) return;
    const gs = cs.map(charGender); if (gs.includes("f") && gs.includes("m")) return;
    if (!matchName(cs.join(""),q)) return;
    if (strict) {
      if (q.rarity === "common" && !cs.every(c => COMMON.includes(c))) return;
      if (q.rarity === "rare" && !cs.some(c => RARE.includes(c))) return;
      /* 意義放寬：只要有任何一個字符合，不用整個名字連起來都有那個意義 */
      if (isAll("nmMode")) { if (![...picked].every(t => cs.some(c => tagCharSet(t).has(c))) || wishScore(cs,q.wish) < q.wish.length) return; }
      else if ((q.wish.length || picked.size) && !((q.wish.length && wishScore(cs,q.wish)) || (picked.size && pickedHit(cs)))) return;
    }
    out.push(cs);
  };
  if (lists.length === 1) { lists[0].forEach(a => test([a])); return out; }
  const [A,B] = lists;
  if (!q.homo && q.use.length && q.useMode === "any") { /* 至少用到挑的字：每個挑的字配上其他字，前後都試 */
    if (q.use.length * A.length > 50000) {
      const seen = new Set();
      for (let i = 0; i < 30000 && out.length < 400; i++) {
        const a = rand(q.use), b = rand(A), cs = Math.random() < .5 ? [a,b] : [b,a], k = cs.join("");
        if (!seen.has(k)) { seen.add(k); test(cs); }
      }
    } else q.use.forEach(a => A.forEach(b => { test([a,b]); test([b,a]); }));
    return out;
  }
  if (A.length * B.length > 60000) {
    const seen = new Set();
    for (let i = 0; i < 30000 && out.length < 400; i++) {
      const cs = [rand(A), rand(B)], k = cs.join("");
      if (!seen.has(k)) { seen.add(k); test(cs); }
    }
    if (out.length >= 12) return out;
    out.length = 0; /* 條件很嚴時改成全部找一遍 */
  }
  A.forEach(a => B.forEach(b => test([a,b])));
  return out;
}
function randomSurname(c, rarity){
  const [common, rare] = SURNAMES[c];
  if ($("surMode").value === "random2" && isZh(c)) return rand(BJX_DOUBLE);
  const list = rarity === "rare" ? rare : rarity === "common" ? common : [...common, ...rare];
  return list.length ? rand(list) : "";
}
function generate(){
  const q = conditions(), msg = [];
  if (q.badInc) return {list:[], msg:["中文名字的指定用字請填中文。"]};
  if (q.homo?.error) return {list:[], msg:[q.homo.error]};
  if ($("surMode").value === "only") {   /* 只要姓氏：不產生名字 */
    const set = new Set();
    const known = [...new Set([...SURNAMES[q.c].flat(), ...(isZh(q.c) ? [...BJX_SINGLE, ...BJX_DOUBLE] : [])])].filter(x => SUR_INFO.has(surGroup(q.c) + "|" + x));
    for (let i = 0; i < 300 && set.size < 6; i++) {
      /* 沒限制常見程度時，多挑有介紹的姓，讓下面比較常看到介紹 */
      const x = !q.rarity && known.length && Math.random() < .7 ? rand(known) : isZh(q.c) && Math.random() < .12 ? rand(BJX_DOUBLE) : randomSurname(q.c, q.rarity);
      if (x) set.add(x);
    }
    const only = [...set].map(x => ({country:q.c, name:"", surname:x, reading:q.c === "jp" ? (JP_KANA.get(x) || "") : "", g:"u", tags:[], eras:[], meaning:"只有姓氏，名字可以自己再想。", note:""}));
    return {list:only, msg: only.length ? [] : ["這個國家沒有內建姓氏。"]};
  }
  let list = shuffle(filterLib(q));
  if (nmRank() && (picked.size || q.wish.length)) list = rankBy(list, n => entryScore(n,q));
  if (q.zh && (q.era !== "classic" || q.use.length)) {
    let found = combos(q, true);
    if (q.homo && !found.length && !list.length) { found = combos(q, false); if (found.length) msg.push("同音字有限，這次先不看「意義」和「常見程度」。"); }
    if (q.use.length && !q.homo && found.length < 6) { const more = combos(q, false); if (more.length > found.length) { if (!found.length) msg.push("你挑的字和其他條件很難搭配，這次先不看「意義」和「常見程度」。"); found = more; } }
    if (q.use.length) list = [];   /* 有挑字時，名字都由挑的字組出來，不從內建名字庫挑 */
    const note = q.use.length ? "用你挑的字隨機搭配，不是內建名字庫裡的名字" : q.homo ? "同音字隨機搭配" : q.era ? "用這個年代熱門名字裡的字隨機搭配" : q.rarity === "common" ? "用常見字隨機搭配，不一定是常見的名字" : "電腦隨機搭配的組合";
    if (q.wish.length > 1) { const best = found.filter(cs => wishScore(cs,q.wish) > 1); if (best.length >= 4) found = best; }
    list = list.slice(0, found.length ? 2 : 6);
    if (q.use.length) list = [];
    const seen = new Set(list.map(n => n.name));
    let order = shuffle(found);
    if (nmRank() && (picked.size || q.wish.length)) { order = rankBy(order, cs => comboScore(cs,q)); const top = comboScore(order[0]||[],q); const best = order.filter(cs => comboScore(cs,q) >= top); if (best.length >= 6) order = shuffle(best); }
    for (const cs of order) { if (list.length >= 6) break; const name = cs.join(""); if (!seen.has(name)) { seen.add(name); list.push(makeCombo(cs,q,note)); } }
    if (!(nmRank() && (picked.size || q.wish.length))) list = shuffle(list);
  } else list = list.slice(0,6);
  if ($("surMode").value.startsWith("random")) {
    if (!SURNAMES[q.c][0].length) msg.push("這個國家沒有內建姓氏，所以只顯示名字。");
    list = list.map(n => ({...n, surname:randomSurname(q.c, q.rarity)}));
  }
  const none = q.wish.filter(w => q.zh ? !w.chars.size : !NAMES.some(n => n.country === q.c && wishHitsEntry(n,[w])));
  if (none.length) msg.push("找不到和「"+none.map(w=>w.term).join("、")+"」有關的資料，可以換簡單一點的詞，例如：海、月、自由。");
  if ($("midMode").value === "random" && MID_COUNTRIES.includes(q.c)) list = list.map(n => ({...n, middle:randomMiddle(n,q.rarity)}));
  if (q.ja && (q.use.length || q.jinc) && list.length) msg.push("日文漢字的讀法不固定，所以只從內建名字庫裡找有這些字的名字，不會自己亂組。");
  if (q.use.length && !q.ja && q.useMode === "only" && q.use.length < 2 && q.len !== 1) msg.push("「只用這些字」至少要挑 2 個不同的字，或把名字字數改成單名。");
  if (!list.length) msg.push("沒有符合的名字。可以少選一個條件再試試。");
  else if (list.length < 6) msg.push("符合條件的名字只有 "+list.length+" 個。");
  return {list, msg};
}
/* 內建名字庫：每次出現（換條件、重新整理、回到這一頁）順序都重新隨機；按「看更多」時順序不變 */
let libSeed = Math.random() * 2 ** 32 >>> 0;
const newLibSeed = () => { libSeed = Math.random() * 2 ** 32 >>> 0; };
function seededShuffle(arr, seed){
  let a = seed >>> 0;
  const rnd = () => { a = a + 0x6D2B79F5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const r = arr.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}
function renderLib(){
  const q = conditions(); let list = seededShuffle(filterLib(q), libSeed);
  if (nmRank() && (picked.size || q.wish.length)) list = rankBy(list, n => entryScore(n,q));
  $("libCount").textContent = "（符合 " + list.length + " 個）";
  $("libResults").replaceChildren(...(list.length ? list.slice(0,limit).map(nameCard)
    : [h("div",{className:"card"},h("p",null,"名字庫沒有剛好符合的名字，可以按「隨機生成」或少選一個條件。"))]));
  $("moreBtn").hidden = list.length <= limit;
  const box = $("homoBox"); box.hidden = !q.homo;
  if (q.homo) box.replaceChildren(...(q.homo.error ? [h("p",null,q.homo.error)] : [h("h2",null,"同音字（點字看意思）"),
    ...q.homo.lists.map((l,i) => h("div",null,h("p",null,"第 "+(i+1)+" 個字：" + (l.length ? "" : "內建字庫找不到這個音")),
      h("div",{className:"chips"},l.map(c => h("button",{type:"button",on:{click:()=>lookup(c)}},c)))))]));
}
function refresh(){
  limit = 12; newLibSeed();
  const zh = isZh($("country").value), ja = $("country").value === "jp";
  document.querySelectorAll(".zh").forEach(el => el.hidden = !(zh || (ja && el.classList.contains("ja"))));
  document.querySelectorAll(".zhonly").forEach(el => el.hidden = !zh);
  $("toneBox").hidden = !zh || !($("incHomo").checked || $("useHomo").checked);
  $("include").placeholder = ja ? "例如：結（也可以填平假名）" : "例如：晴";
  $("avoid").placeholder = ja ? "例如：子" : "例如：淑美";
  $("useBox").hidden = !(zh || ja) || !useChars.length;
  $("surWrap").hidden = $("surMode").value !== "own";
  const c = $("country").value, hasMid = MID_COUNTRIES.includes(c);
  $("midBox").hidden = !hasMid;
  $("midWrap").hidden = !hasMid || $("midMode").value !== "own";
  $("midLabel").textContent = c === "ru" ? "父稱（中間名）" : "中間名";
  if (["rarity","len","midMode","include","pos","avoid"].some(id => $(id).value) || $("incHomo").checked) $("adv").open = true;
  $("midname").placeholder = c === "ru" ? "例如：Ивановна" : "例如：Rose";
  $("surname").placeholder = zh ? "例如：林" : "例如：" + (SURNAMES[c][0][0] || "");
  $("randBlock").hidden = true; $("nameStatus").textContent = "";
  $("libBlock").hidden = false;
  renderLib();
}
["country","era","len","rarity","surMode","midMode","pos","anyTone","incHomo"].forEach(id => $(id).addEventListener("change",refresh));
["surname","midname","avoid","include","wish"].forEach(id => $(id).addEventListener("input",refresh));
$("country").addEventListener("change",()=>{ $("surname").value=""; $("midname").value=""; $("include").value=""; refresh(); });
$("moreBtn").addEventListener("click",()=>{limit+=12;renderLib();});
$("resetBtn").addEventListener("click",()=>{ $("nameForm").reset(); syncTone(); useOff.clear(); paintUse(); gender=""; picked.clear(); setupChips(); refresh(); });
$("nameForm").addEventListener("submit", ev => {
  ev.preventDefault();
  const {list, msg} = generate();
  $("nameStatus").textContent = msg.join(" ");
  $("randBlock").hidden = !list.length;
  $("libBlock").hidden = !!list.length; /* 有隨機結果時不顯示名字庫 */
  $("randResults").replaceChildren(...list.map(nameCard));
  if (narrow.matches) setSide(false);
  $("randBlock").parentElement.scrollIntoView({block:"start",behavior:"smooth"});
});

/* 查字 */
const dictLink = c => h("p",{className:"dictlink"},h("a",{href:"https://dict.revised.moe.edu.tw/search.jsp?md=1&word="+encodeURIComponent(c)+"&qMd=0&qCol=1",target:"_blank",rel:"noopener"},"到教育部辭典查「"+c+"」"));
function charCard(c){
  /* 標題列：字（左）＋注音、發音、部首（中）＋愛心（右） */
  return quizTag(h("article",{className:"card"},
    h("div",{className:"top cardhead"},
      h("div",{className:"tiles"},h("div",{className:"tile surname"},h("span",null,c.char))),
      h("div",{className:"cmeta"},
        h("div",{className:"zy"},c.zhuyin || ""),
        h("div",{className:"zyrow"},c.radical ? h("span",{className:"small"},"部首：" + c.radical) : null,voiceRow(c.char,[["🔊 聽發音",c.char,"zh-TW",.8]]))),
      favCharBtn(c.char)),
    useBtn(c.char),
    h("dl",null,[["字義",c.meaning],["取名寓意",c.naming]].filter(x=>x[1]).map(([k,v])=>[h("dt",null,k),h("dd",null,v)])),
    (c.zhuyin||"").includes("／") ? h("p",{className:"small"},"這是多音字，語音只會唸其中一個讀音，請以上面的注音為準。") : null,
    dictLink(c.char)), "tw", c.char);
}
function unknownCard(c){
  return quizTag(h("article",{className:"card"},
    h("div",{className:"top cardhead"},
      h("div",{className:"tiles"},h("div",{className:"tile surname"},h("span",null,c))),
      h("div",{className:"cmeta"},h("div",{className:"zyrow"},h("span",{className:"small"},"內建字庫還沒有這個字"),voiceRow(c,[["🔊 聽發音",c,"zh-TW",.8]]))),
      favCharBtn(c)),
    useBtn(c),
    dictLink(c)), "tw", c);
}
let curChars = [];
function showChars(text){
  const list = [...new Set([...text].filter(isHan))].slice(0,6);
  curChars = list; $("charPickRow").hidden = !list.length; $("charMoreWrap").hidden = true;
  if (typeof radSel !== "undefined" && radSel) { radSel = ""; paintRad(); }
  $("charStatus").textContent = list.length ? "" : "請輸入中文字。";
  $("charResults").replaceChildren(...list.map(c => CHARS.has(c) ? charCard(CHARS.get(c)) : unknownCard(c)));
  paintUse();
}
function lookup(c){ $("radSearch").value = c; $("radInfo").textContent = ""; showChars(c); go("char"); window.scrollTo(0,0); }
$("randChar").addEventListener("click",()=>lookup(rand([...CHARS.keys()])));
$("randChar2").addEventListener("click",()=>lookup(rand([...CHARS.keys()])));
/* 內建字庫：用部首找字（部首依康熙字典順序排列） */
const RAD_ORDER = "一丨丶丿乙亅二亠人儿入八冂冖冫几凵刀力勹匕匚匸十卜卩厂厶又口囗土士夂夊夕大女子宀寸小尢尸屮山巛工己巾干幺广廴廾弋弓彐彡彳心戈戶手支攴文斗斤方无日曰月木欠止歹殳毋比毛氏气水火爪父爻爿片牙牛犬玄玉瓜瓦甘生用田疋疒癶白皮皿目矛矢石示禸禾穴立竹米糸缶网羊羽老而耒耳聿肉臣自至臼舌舛舟艮色艸虍虫血行衣襾見角言谷豆豕豸貝赤走足身車辛辰辵邑酉釆里金長門阜隶隹雨靑青非面革韋韭音頁風飛食首香馬骨高髟鬥鬯鬲鬼魚鳥鹵鹿麥麻黃黍黑黹黽鼎鼓鼠鼻齊齒龍龜龠";
const RAD_ALIAS = new Map([..."氵水 扌手 忄心 犭犬 礻示 衤衣 艹艸 辶辵 阝阜 纟糸 讠言 钅金 饣食 钅金 灬火 爫爪 罒网 罓网 肀聿 歺歹 𠂉丿 刂刀 亻人 彳彳 牜牛 王玉 月肉 疒疒".split(" ").filter(Boolean).map(x => [x[0], x[1]])]);
const radCount = new Map();
for (const v of CHARS.values()) { const r = (v.radical || "").trim(); if (r) radCount.set(r, (radCount.get(r) || 0) + 1); }
const radList = [...radCount.keys()].sort((a,b) => { const x = RAD_ORDER.indexOf(a), y = RAD_ORDER.indexOf(b); return (x < 0 ? 999 : x) - (y < 0 ? 999 : y) || a.localeCompare(b); });
let radSel = "", radChars = [], radLimit = 24;
function paintRad(){ document.querySelectorAll("#radChips button").forEach(b => b.setAttribute("aria-pressed", b.dataset.r === radSel)); }
/* 選了部首：那個部首的所有字卡直接出現 */
function showRadical(){
  paintRad();
  if (!radSel) {   /* 沒查東西：顯示內建字庫（每次隨機，可按看更多） */
    newLibSeed(); radLimit = 24;
    radChars = seededShuffle([...CHARS.keys()], libSeed); curChars = radChars;
    $("charPickRow").hidden = false;
    $("charStatus").textContent = "內建字庫（隨機排列，共 " + radChars.length + " 個字）。可以按「看更多」，或在上面查字、選部首。";
    drawRad(); return;
  }
  radChars = meanSort([...CHARS.values()].filter(v => v.radical === radSel && meanOK(v)).map(v => v.char));
  curChars = radChars; $("charPickRow").hidden = !radChars.length;
  const kw = meanWords();
  $("charStatus").textContent = "「" + radSel + "」部" + (kw.length ? "，意思有「" + kw.join("、") + "」的有 " : "共有 ") + radChars.length + " 個字。";
  drawRad(); paintUse();
}
function drawRad(){
  $("charResults").replaceChildren(...radChars.slice(0,radLimit).map(c => charCard(CHARS.get(c))));
  $("charMoreWrap").hidden = radChars.length <= radLimit; paintUse();
}
$("charMore").addEventListener("click",()=>{ radLimit += 24; drawRad(); });
const pickRad = r => {
  radSel = radSel === r ? "" : r; radLimit = 24; $("radInfo").textContent = ""; $("radSearch").value = "";
  showRadical(); if (narrow.matches) setCharSide(false);
  document.querySelector("#tab-char .stack").scrollIntoView({block:"start",behavior:"smooth"});
};
$("radChips").append(...radList.map(r => { const b = h("button",{type:"button",title:r+"部",on:{click:()=>pickRad(r)}},r,h("span",{className:"zy"},String(radCount.get(r)))); b.dataset.r = r; return b; }));
$("radAll").addEventListener("click",()=>{ radSel = ""; $("radSearch").value = ""; $("radMean").value = ""; $("radHomo").checked = false; $("radTone").checked = false; $("radToneBox").hidden = true; $("radInfo").textContent = ""; showRadical(); });
$("randLib").addEventListener("click",()=>{ $("radAll").click(); if (narrow.matches) setCharSide(false); });
/* 查詢：一個部首 → 該部首全部的字；其他 → 查字 */
/* 想要的意思：字義或取名寓意有其中一個詞 */
const meanWords = () => $("radMean").value.split(/[\s,，、；;]+/).map(x => x.trim()).filter(Boolean);
/* 每個詞的近義字（用取名頁同一份近義詞表） */
const synCache = new Map();
const synChars = k => { if (!synCache.has(k)) synCache.set(k, new Set(SYN.filter(([key]) => key.includes(k) || k.includes(key)).flatMap(([,v]) => [...v]))); return synCache.get(k); };
/* 符合分數：0 = 不符合；分數越高排越前面 */
function meanScore(v){
  const kw = meanWords(); if (!kw.length) return 1;
  const syn = $("radSyn").checked;
  const has = (t,k) => (t || "").split(new RegExp("[不無非沒未]" + k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"))).join("").includes(k);   /* 「不聰明」不算「聰明」 */
  const one = k => v.char === k ? 6 : has(v.naming,k) ? 4 : has(v.meaning,k) ? 3 : syn && synChars(k).has(v.char) ? 2 : 0;
  const ss = kw.map(one);
  if (isAll("rmMode") ? ss.some(x => !x) : ss.every(x => !x)) return 0;
  let sc = ss.reduce((a,b) => a + b, 0) + (v.ext ? 0 : 5);
  if ((v.naming || "").includes("不建議")) sc = 0.5;
  return sc;
}
const meanOK = v => meanScore(v) > 0;
/* 排序：開「照符合程度排序」時依分數，關掉時精選字在前 */
function meanSort(list){
  if (!meanWords().length) return list;
  const vs = list.map(c => CHARS.get(c) || {char:c, ext:true});
  if (!$("radRank").checked) return vs.map((v,i) => [v,i]).sort((a,b) => (a[0].ext?1:0) - (b[0].ext?1:0) || a[1]-b[1]).map(x => x[0].char);
  return vs.map((v,i) => [v,meanScore(v),i]).sort((a,b) => b[1]-a[1] || a[2]-b[2]).map(x => x[0].char);
}
function showList(chars, status){
  radSel = ""; paintRad(); radChars = chars; curChars = chars; radLimit = 24;
  $("charPickRow").hidden = !chars.length; $("charStatus").textContent = status;
  drawRad();
}
function doSearch(){
  const x = $("radSearch").value.trim(); radLimit = 24;
  const kw = meanWords(), homo = $("radHomo").checked, han = [...new Set([...x].filter(isHan))].slice(0,6);
  $("radToneBox").hidden = !homo;
  if (homo && han.length) {   /* 同音：自己查的字放前面，再接同音的字 */
    const any = $("radTone").checked, sy = new Set(han.flatMap(c => readings(c).map(z => normZ(z,any))));
    if (!sy.size) { $("radInfo").textContent = ""; return showList([], "內建字庫找不到「" + han.join("") + "」的讀音。"); }
    const same = [...CHARS.values()].filter(v => !han.includes(v.char) && readings(v.char).some(z => sy.has(normZ(z,any))) && meanOK(v)).map(v => v.char);
    $("radInfo").textContent = "";
    return showList([...han.filter(c => CHARS.has(c)), ...meanSort(same)], "和「" + han.join("") + "」" + (any ? "同音（聲調可不同）" : "同音") + (kw.length ? "、意思有「" + kw.join("、") + "」" : "") + "的字有 " + same.length + " 個。");
  }
  if (!x && kw.length) {   /* 只填意思：找所有字義或寓意有這個詞的字（精選字排前面） */
    const hit = meanSort([...CHARS.values()].filter(meanOK).map(v => v.char));
    $("radInfo").textContent = "";
    return showList(hit, hit.length ? "意思有「" + kw.join("、") + "」的字共有 " + hit.length + " 個。" : "找不到意思有「" + kw.join("、") + "」的字，可以換個簡單一點的詞。");
  }
  if (!x) { radSel = ""; $("radInfo").textContent = ""; return showRadical(); }
  const one = [...x].length === 1;
  const r = !one ? "" : radCount.has(x) ? x : RAD_ALIAS.get(x) && radCount.has(RAD_ALIAS.get(x)) ? RAD_ALIAS.get(x) : "";
  if (r) { radSel = r; $("radInfo").textContent = r === x ? "" : "「" + x + "」寫成「" + r + "」部。"; return showRadical(); }
  radSel = ""; paintRad(); showChars(x);
  $("radInfo").textContent = [...x].some(isHan) ? "" : "請輸入中文字。";
}
$("radSearch").addEventListener("input",doSearch);
["radMean"].forEach(id => $(id).addEventListener("input",doSearch));
["radHomo","radTone"].forEach(id => $(id).addEventListener("change",doSearch));
$("radForm").addEventListener("submit",e=>{ e.preventDefault(); doSearch(); if (narrow.matches) setCharSide(false); });
paintRad(); showRadical();
$("goUse").addEventListener("click",()=>{ go("name"); window.scrollTo(0,0); $("nameForm").requestSubmit(); });
$("clearUse").addEventListener("click",()=>{ useChars = []; paintUse(); refresh(); });
$("useMode").addEventListener("change",()=>{ if ($("country").value === "jp") refresh(); });
$("useHomo").addEventListener("change",()=>{ syncTone(); refresh(); });
$("incHomo").addEventListener("change",syncTone);
syncTone();
$("useTrash").addEventListener("click",()=>{
  const gone = activeUse(); if (!gone.length) return;
  $("useConfirmText").textContent = "是否將「" + gone.join("、") + "」丟掉？丟掉後要再到「查字義」重新挑。";
  $("useConfirm").hidden = false; $("useConfirmNo").focus();
});
$("useConfirmNo").addEventListener("click",()=>{ $("useConfirm").hidden = true; $("useTrash").focus(); });
$("useConfirmYes").addEventListener("click",()=>{ const gone = activeUse(); useChars = useChars.filter(c => !gone.includes(c)); paintUse(); refresh(); });
$("useAll").addEventListener("click",()=>{ useOff.clear(); paintUse(); refresh(); });
$("useNone").addEventListener("click",()=>{ useOff = new Set(useChars); paintUse(); refresh(); });
$("pickAllCur").addEventListener("click",()=>{ curChars.forEach(c => { if (!useChars.includes(c)) useChars.push(c); }); paintUse(); refresh(); });
$("pickNoneCur").addEventListener("click",()=>{ useChars = useChars.filter(c => !curChars.includes(c)); paintUse(); refresh(); });
paintUse();

/* 花語 */
/* 維基百科：去掉括號裡的補充（例如「茉莉（白）」→ 茉莉），用搜尋網址，條目名稱不同也找得到 */
const wikiLink = name => { const q = name.replace(/（.*?）/g,"").trim() || name;
  return h("p",{className:"dictlink"},h("a",{href:"https://zh.wikipedia.org/w/index.php?variant=zh-tw&search="+encodeURIComponent(q),target:"_blank",rel:"noopener"},"到維基百科看「"+q+"」")); };
function flowerCard(f){
  return h("article",{className:"card"},
    h("div",{className:"top"},h("h3",{className:"fname"},f.name)),
    h("div",null,(f.tags||[]).map(t=>h("span",{className:"tag"},t))),
    h("dl",null,[["花語",f.language],["花期",f.season],["取名靈感",f.ideas],["留意",f.note]].filter(x=>x[1]).map(([k,v])=>[h("dt",null,k),h("dd",null,v)])),
    h("div",null,h("button",{type:"button",on:{click:()=>{
      $("country").value="tw"; picked.clear(); (f.tags||[]).forEach(t=>{ if (TAGS.includes(t)) picked.add(t); }); setupChips(); refresh(); go("name"); window.scrollTo(0,0);
    }}},icon("arrowR"),"用這個花語取名")),
    wikiLink(f.name));
}
/* 月份：花期（從「季節」換算）或生日花 */
let flMonth = 0;
const SEASON_M = {春:[3,4,5],夏:[6,7,8],秋:[9,10,11],冬:[12,1,2]};
function seasonMonths(t){
  if (/全年|依品種/.test(t)) return [1,2,3,4,5,6,7,8,9,10,11,12];
  if (t.includes("春末夏初")) return [5,6];
  return [...new Set([...t].flatMap(c => SEASON_M[c] || []))];
}
/* [西方誕生花, 中國十二月花神] */
const BIRTH = {1:[["康乃馨","雪花蓮"],["梅花"]],2:[["紫羅蘭","櫻草"],["杏花"]],3:[["水仙"],["桃花"]],4:[["雛菊"],["牡丹"]],5:[["鈴蘭"],["石榴花"]],6:[["紅玫瑰","白玫瑰","玫瑰（粉）","黃玫瑰","金銀花（忍冬）"],["蓮花（荷花）"]],
  7:[["飛燕草","睡蓮"],["蜀葵"]],8:[["劍蘭（唐菖蒲）","罌粟花（紅）"],["桂花"]],9:[["紫苑","牽牛花"],["菊花"]],10:[["金盞花","波斯菊"],["芙蓉"]],11:[["菊花"],["山茶花"]],12:[["冬青","聖誕紅"],["蠟梅","水仙"]]};
const isBirth = () => (document.querySelector('input[name="flMonthType"]:checked')||{}).value === "birth";
const birthNames = m => new Set(BIRTH[m].flat());
function paintMonths(){
  $("monthChips").replaceChildren(...[0,1,2,3,4,5,6,7,8,9,10,11,12].map(m => { const b = h("button",{type:"button",on:{click:()=>{ flMonth = m; paintMonths(); newFlowerSeed(); renderFlowers(); if (narrow.matches && m) setFlSide(false); }}}, m ? m + "月" : "不限"); b.setAttribute("aria-pressed", flMonth === m); return b; }));
}
/* 花語：每次出現都隨機排列，一次先顯示 24 種，按「看更多」再多 24 種 */
let flowerSeed = Math.random() * 2 ** 32 >>> 0, flowerLimit = 24;
const newFlowerSeed = () => { flowerSeed = Math.random() * 2 ** 32 >>> 0; flowerLimit = 24; };
function renderFlowers(keep){
  if (!keep) flowerLimit = 24;
  const q = $("flowerInput").value.trim();
  const ws = q.split(/[\s、，,；;]+/).filter(Boolean);
  const birth = flMonth && isBirth(), bn = birth ? birthNames(flMonth) : null;
  let list = FLOWERS.filter(f => (!ws.length || ws[isAll("flMode") ? "every" : "some"](w => [f.name,f.language,f.ideas,...f.tags].some(v=>v.includes(w))))
    && (!flMonth || (birth ? bn.has(f.name) : seasonMonths(f.season).includes(flMonth))));
  list = birth ? BIRTH[flMonth].flat().map(n => list.find(f => f.name === n)).filter(Boolean) : seededShuffle(list, flowerSeed);
  $("flowerResults").replaceChildren(...list.slice(0, flowerLimit).map(flowerCard));
  $("flowerMoreWrap").hidden = list.length <= flowerLimit;
  const mt = !flMonth ? "" : birth ? flMonth + "月的生日花（西方：" + BIRTH[flMonth][0].join("、") + "；花神：" + BIRTH[flMonth][1].join("、") + "）" : flMonth + "月開的花";
  $("flowerStatus").textContent = !list.length ? (q ? "找不到「"+q+"」" + (mt ? "，而且是" + mt : "") + "，請換個詞或月份試試。" : "找不到" + mt + "。")
    : (mt ? mt + (q ? "，符合「"+q+"」的" : "") + "共 " + list.length + " 種。" : q ? "找到 "+list.length+" 種花。" : "內建花語（隨機排列，共 "+list.length+" 種花）。");
}
$("flowerMore").addEventListener("click",()=>{ flowerLimit += 24; renderFlowers(true); });
$("flowerInput").addEventListener("input",renderFlowers);
$("flowerForm").addEventListener("submit", e => { e.preventDefault(); renderFlowers(); });
$("allFlower").addEventListener("click",()=>{ $("flowerInput").value=""; flMonth = 0; paintMonths(); newFlowerSeed(); renderFlowers(); if (narrow.matches) setFlSide(false); });
document.querySelectorAll('input[name="flMonthType"]').forEach(r => r.addEventListener("change",()=>{ newFlowerSeed(); renderFlowers(); }));
function setFlSide(open){
  $("tab-flower").classList.toggle("closed",!open);
  const b = $("flToggle"); b.setAttribute("aria-expanded",open);
  setBtn(b, open ? "chevL" : "sliders", open ? "收起" : "搜尋", open ? "收起搜尋" : "打開搜尋");
}
$("flToggle").addEventListener("click",()=>setFlSide($("tab-flower").classList.contains("closed")));
$("flClose").addEventListener("click",()=>setFlSide(false));
$("flBackdrop").addEventListener("click",()=>setFlSide(false));
$("randFlower2").addEventListener("click",()=>$("randFlower").click());
paintMonths();
$("randFlower").addEventListener("click",()=>{ $("flowerInput").value=""; flMonth = 0; paintMonths(); $("flowerStatus").textContent=""; if (narrow.matches) setFlSide(false); $("flowerMoreWrap").hidden = true; $("flowerResults").replaceChildren(flowerCard(rand(FLOWERS))); });

/* 收藏頁 */
/* 收藏分類：可依意義標籤（多選、要全部符合）、地區、性別篩選 */
const favSel = {tags:new Set(), country:"", g:"", kind:""};
const favCountryName = c => c === "zh" ? "中文經典" : (COUNTRIES.find(x => x[0] === c) || [c,c])[1];
const favShown = () => favs.filter(f => (!favSel.country || f.country === favSel.country) && (!favSel.g || f.g === favSel.g) && (!favSel.tags.size || [...favSel.tags][isAll("fvMode") ? "every" : "some"](t => (f.tags||[]).includes(t))));
function favChips(box, items, isOn, onClick){
  box.replaceChildren(...items.map(([v,label,n]) => { const b = h("button",{type:"button",on:{click:()=>{ onClick(v); renderFavs(); }}},label, n === undefined ? null : h("span",{className:"n"},String(n))); b.setAttribute("aria-pressed", isOn(v)); return b; }));
}
function renderFavFilter(){
  const both = favs.length && favChars.length;
  if (!both) favSel.kind = "";
  $("favKindBox").hidden = !both;
  if (both) favChips($("favKindChips"), [["","全部"],["names","名字",favs.length],["chars","字",favChars.length]], v => favSel.kind === v, v => { favSel.kind = v; });
  $("favFilter").hidden = !favs.length || favSel.kind === "chars"; $("favEmpty").hidden = !!favTotal(); $("favAll").hidden = !favTotal();
  if (!favs.length) { favSel.tags.clear(); favSel.country = ""; favSel.g = ""; return; }
  const cnt = (arr) => arr.reduce((m,x) => m.set(x,(m.get(x)||0)+1), new Map());
  const tagN = cnt(favs.flatMap(f => f.tags||[])), cN = cnt(favs.map(f => f.country)), gN = cnt(favs.map(f => f.g));
  [...favSel.tags].forEach(t => { if (!tagN.has(t)) favSel.tags.delete(t); });
  if (favSel.country && !cN.has(favSel.country)) favSel.country = "";
  if (favSel.g && !gN.has(favSel.g)) favSel.g = "";
  favChips($("favTagChips"), [["","全部"], ...TAGS.filter(t => tagN.has(t)).map(t => [t,t,tagN.get(t)])], v => v ? favSel.tags.has(v) : !favSel.tags.size, v => { if (!v) favSel.tags.clear(); else favSel.tags.has(v) ? favSel.tags.delete(v) : favSel.tags.add(v); });
  favChips($("favCountryChips"), [["","全部"], ...[...cN.keys()].sort((a,b) => COUNTRIES.findIndex(x=>x[0]===a) - COUNTRIES.findIndex(x=>x[0]===b)).map(c => [c,favCountryName(c),cN.get(c)])], v => favSel.country === v, v => { favSel.country = v; });
  favChips($("favGenderChips"), GENDERS.filter(([v]) => !v || gN.has(v)).map(([v,l]) => [v,l,v ? gN.get(v) : undefined]), v => favSel.g === v, v => { favSel.g = v; });
}
function renderFavs(){
  renderFavFilter();
  const shown = favShown(), filtering = favSel.tags.size || favSel.country || favSel.g;
  const showN = favs.length && favSel.kind !== "chars", showC = favChars.length && favSel.kind !== "names";
  $("favStatus").textContent = filtering && showN ? "符合的名字有 " + shown.length + " 個（共 " + favs.length + " 個）。" : "";
  $("favNameHead").hidden = !(showN && showC); $("favCharHead").hidden = !(showN && showC);
  $("favResults").replaceChildren(...(!favTotal() ? [h("div",{className:"card"},h("p",null,"還沒有收藏。在名字卡片或字卡上按愛心，就會放到這裡。"))]
    : !showN ? [] : shown.length ? shown.map(nameCard) : [h("div",{className:"card"},h("p",null,"沒有同時符合這些分類的名字，可以少選一個標籤。"))]));
  $("favCharResults").replaceChildren(...(showC ? favChars.map(c => CHARS.has(c) ? charCard(CHARS.get(c)) : unknownCard(c)) : []));
  if (showC) paintUse();
  $("copyFav").disabled = !favTotal();
}
$("copyFav").addEventListener("click", async () => {
  const lines = favSel.kind === "chars" ? [] : favShown().map(f => fullName(f) + "：" + f.meaning);
  if (favSel.kind !== "names" && favChars.length) { if (lines.length) lines.push(""); lines.push("收藏的字：" + favChars.join("、")); }
  const text = lines.join("\n");
  try { await navigator.clipboard.writeText(text); $("favStatus").textContent = "已複製。"; }
  catch { $("favStatus").textContent = "無法自動複製，請手動選取：\n" + text; $("favStatus").style.whiteSpace = "pre-wrap"; }
});

/* 條件欄收合 */
const narrow = window.matchMedia("(max-width:900px)");
function setSide(open){
  $("tab-name").classList.toggle("closed",!open);
  const b = $("sideToggle"); b.setAttribute("aria-expanded",open);
  setBtn(b, open ? "chevL" : "sliders", open ? "收起" : "條件", open ? "收起條件" : "打開條件");
}
function setFavSide(open){
  $("tab-fav").classList.toggle("closed",!open);
  const b = $("favToggle"); b.setAttribute("aria-expanded",open);
  setBtn(b, open ? "chevL" : "sliders", open ? "收起" : "分類", open ? "收起分類" : "打開分類");
}
$("favToggle").addEventListener("click",()=>setFavSide($("tab-fav").classList.contains("closed")));
$("favClose").addEventListener("click",()=>setFavSide(false));
$("favBackdrop").addEventListener("click",()=>setFavSide(false));
$("favForm").addEventListener("submit",e=>e.preventDefault());
const favReset = () => { favSel.tags.clear(); favSel.country = ""; favSel.g = ""; favSel.kind = ""; renderFavs(); };
$("favAll").addEventListener("click",()=>{ favReset(); if (narrow.matches) setFavSide(false); });
$("favAll2").addEventListener("click",favReset);
function setCharSide(open){
  $("tab-char").classList.toggle("closed",!open);
  const b = $("radToggle"); b.setAttribute("aria-expanded",open);
  setBtn(b, open ? "chevL" : "sliders", open ? "收起" : "部首", open ? "收起部首" : "打開部首");
}
$("radToggle").addEventListener("click",()=>setCharSide($("tab-char").classList.contains("closed")));
$("radClose").addEventListener("click",()=>setCharSide(false));
$("radBackdrop").addEventListener("click",()=>setCharSide(false));
$("sideToggle").addEventListener("click",()=>setSide($("tab-name").classList.contains("closed")));
$("drawerClose").addEventListener("click",()=>setSide(false));
$("backdrop").addEventListener("click",()=>setSide(false));
document.addEventListener("keydown",e=>{ if (e.key==="Escape" && narrow.matches) { setSide(false); setCharSide(false); setFavSide(false); setFlSide(false); } });
narrow.addEventListener("change",()=>{ setSide(!narrow.matches); setCharSide(!narrow.matches); setFavSide(!narrow.matches); setFlSide(!narrow.matches); });
const navEl = document.querySelector(".head");
const setNavH = () => document.documentElement.style.setProperty("--navh",navEl.offsetHeight+"px");
new ResizeObserver(setNavH).observe(navEl); setNavH();
setSide(!narrow.matches); setCharSide(!narrow.matches); setFavSide(!narrow.matches); setFlSide(!narrow.matches);

/* 風格（調色盤）與亮暗切換 */
const root = document.documentElement, TKEY = "huazi-theme";
let theme = {};
try { theme = JSON.parse(localStorage.getItem(TKEY)) || {}; } catch {}
const saveTheme = () => { try { localStorage.setItem(TKEY, JSON.stringify(theme)); } catch {} };
/* [代號, 名稱, 說明, 三個代表色] */
const STYLES = [
  ["celadon","青瓷","清爽青綠",["#dcede6","#173a34","#a3285a"]],
  ["ink","水墨","黑白朱印",["#ffffff","#1b1c1e","#ac211a"]],
  ["sakura","櫻花","圓潤粉色",["#fce2ea","#4a2134","#ad2c63"]],
  ["starry","星夜","深藍與星光",["#131a35","#3043b0","#f2cd6b"]],
  ["wisteria","紫藤","柔和紫色",["#e8e1f7","#2e2150","#6738ab"]],
  ["scroll","古卷","楷書復古",["#ebdfc0","#382816","#1d5c47"]]
];
/* 彩蛋風格：要先解鎖（把小人的書拖到畫面正中央） */
const SECRET_STYLES = [["notebook","作業本","依國家換成國語作業簿、橫線筆記本或韓文練習格",["#e3f1e4","#1f8a4c","#2c4a9c"]]];
const UKEY = "huazi-unlock";
let unlocked = {};
try { unlocked = JSON.parse(localStorage.getItem(UKEY)) || {}; } catch {}
/* 作業本的樣子跟著國家：中文、日文＝國語作業簿；韓文＝韓文練習格；其他用字母的語言＝橫線筆記本 */
const nbOf = c => c === "kr" ? "kr" : ["en","fr","de","es","it","ru","nd"].includes(c) ? "en" : "zh";
function syncNb(){ theme.nb = root.dataset.nb = nbOf($("country").value); saveTheme(); }
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.500 4a8.5 8.5 0 1 0 10.500 10.500Z"/></svg>';
function paintMode(){
  const dark = root.dataset.theme === "dark", to = dark ? "亮色" : "暗色";
  $("modeIcon").innerHTML = dark ? SUN : MOON;
  $("modeText").textContent = to;
  $("modeBtn").setAttribute("aria-label","切換成" + to); $("modeBtn").title = "切換成" + to;
}
$("modeBtn").addEventListener("click",()=>{ theme.mode = root.dataset.theme === "dark" ? "light" : "dark"; root.dataset.theme = theme.mode; saveTheme(); paintMode(); });
new MutationObserver(paintMode).observe(root,{attributes:true,attributeFilter:["data-theme"]});
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",e=>{ if (!theme.mode) root.dataset.theme = e.matches ? "dark" : "light"; });
function paintStyles(){ document.querySelectorAll("#styleList button").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === root.dataset.style)); }
const styleBtnOf = ([id,name,desc,colors]) => {
  const b = h("button",{type:"button",on:{click:()=>{ theme.style = root.dataset.style = id; saveTheme(); paintStyles(); }}},
    h("span",{className:"dots","aria-hidden":"true"},colors.map(c => { const i = document.createElement("i"); i.style.background = c; return i; })),
    h("b",null,name), h("span",{className:"small"},desc));
  b.dataset.s = id; return b;
};
const secretSep = () => { if (!document.getElementById("secretSep")) $("styleList").append(h("div",{id:"secretSep",className:"secretsep",role:"separator"},h("span",null,"彩蛋"))); };
$("styleList").append(...STYLES.map(styleBtnOf));
if (SECRET_STYLES.some(x => unlocked[x[0]])) { secretSep(); $("styleList").append(...SECRET_STYLES.filter(x => unlocked[x[0]]).map(styleBtnOf)); }
if (root.dataset.style === "notebook" && !unlocked.notebook) { root.dataset.style = theme.style = "celadon"; saveTheme(); }
syncNb(); $("country").addEventListener("change", syncNb);
/* 成就通知（右下角） */
function achieve(title, sub){
  const old = document.getElementById("achv"); if (old) old.remove();
  const box = h("div",{id:"achv",role:"status"},
    h("span",{className:"achvIco","aria-hidden":"true"}),
    h("div",null,h("small",null,"解鎖彩蛋"),h("b",null,title),h("span",null,sub)));
  box.querySelector(".achvIco").innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path class="shackle" d="M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11"/><rect x="5" y="11" width="14" height="10" rx="2" fill="#f3c34f"/><path d="M12 14.6v2.6"/></svg>';
  document.body.appendChild(box);
  requestAnimationFrame(() => box.classList.add("in"));
  setTimeout(() => { box.classList.remove("in"); setTimeout(() => box.remove(), 600); }, 5200);
}
window.addEventListener("huazi-unlock", e => {
  const id = e.detail, info = SECRET_STYLES.find(x => x[0] === id); if (!info) return;
  const first = !unlocked[id];
  if (first) { unlocked[id] = true; try { localStorage.setItem(UKEY, JSON.stringify(unlocked)); } catch {} secretSep(); $("styleList").append(styleBtnOf(info)); }
  syncNb(); theme.style = root.dataset.style = id; saveTheme(); paintStyles();
  if (first) achieve("作業本風格", "已經套用了，以後可以在調色盤裡換。");
});
const showPop = open => { $("stylePop").hidden = !open; $("styleBtn").setAttribute("aria-expanded",open); };
$("styleBtn").addEventListener("click",()=>showPop($("stylePop").hidden));
document.addEventListener("click",e=>{ if (!e.target.closest(".tools")) showPop(false); });
document.addEventListener("keydown",e=>{ if (e.key==="Escape" && !$("stylePop").hidden) { showPop(false); $("styleBtn").focus(); } });
paintMode(); paintStyles();

/* 封面：從右下角慢慢翻開 */
(() => {
  $("enterText").textContent = ["開始取名","開始寫作業","開始練字"][Math.floor(Math.random()*3)];
  const peel = $("peel"), c = $("cover"), flap = $("flap"), root = document.documentElement;
  root.classList.add("covered"); let busy = false;
  const clip = (poly, g) => { /* 留下 g(x)<=0 的部分 */
    const out = [];
    poly.forEach((a,i) => { const b = poly[(i+1)%poly.length], ga = g(a), gb = g(b);
      if (ga <= 0) out.push(a);
      if ((ga < 0 && gb > 0) || (ga > 0 && gb < 0)) { const t = ga/(ga-gb); out.push([a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t]); } });
    return out; };
  const css = poly => poly.length > 2 ? "polygon(" + poly.map(q => q[0].toFixed(1)+"px "+q[1].toFixed(1)+"px").join(",") + ")" : "polygon(0 0,0 0,0 0)";
  function draw(u, W, H){
    const C = [W,H], P = [W + (-1.08*W - W)*u, H + (-0.45*H - H)*u]; /* u 可大於 1：讓紙在動畫結束前就整張翻走 */
    const nx = C[0]-P[0], ny = C[1]-P[1], n2 = nx*nx+ny*ny, k = (C[0]*C[0]+C[1]*C[1]-P[0]*P[0]-P[1]*P[1])/2;
    const g = q => q[0]*nx + q[1]*ny - k, rect = [[0,0],[W,0],[W,H],[0,H]];
    const kept = clip(rect, g); c.style.clipPath = css(kept);
    const gone = clip(rect, q => -g(q));
    const flapPoly = gone.map(q => { const d = (g(q))/n2*2; return [q[0]-d*nx, q[1]-d*ny]; });
    flap.style.clipPath = css(flapPoly);
    let vis = flapPoly; for (const f of [q=>-q[0], q=>q[0]-W, q=>-q[1], q=>q[1]-H]) vis = clip(vis, f);
    const len = Math.hypot(P[0]-C[0], P[1]-C[1]) || 1, dx = (P[0]-C[0])/len, dy = (P[1]-C[1])/len;
    const ang = Math.atan2(dx,-dy)*180/Math.PI, L = Math.abs(W*Math.sin(ang*Math.PI/180)) + Math.abs(H*Math.cos(ang*Math.PI/180));
    const m = [(C[0]+P[0])/2,(C[1]+P[1])/2], t = (m[0]-W/2)*dx + (m[1]-H/2)*dy + L/2;
    const q = x => x.toFixed(0) + "px";
    window.__peelEmpty = kept.length < 3 && vis.length < 3;
    flap.style.background = "linear-gradient(" + ang.toFixed(1) + "deg,rgba(0,0,0,.42) " + q(t) + ",rgba(0,0,0,.12) " + q(t+14) + ",rgba(255,255,255,.55) " + q(t+46) + ",rgba(255,255,255,0) " + q(t+130) + "),"
      + "repeating-linear-gradient(0deg,transparent 0,transparent 35px,color-mix(in srgb,var(--grid) 40%,transparent) 35px,color-mix(in srgb,var(--grid) 40%,transparent) 36px),"
      + "color-mix(in srgb,var(--panel) 80%,#d8c9a0)";
  }
  const done = () => { peel.remove(); root.classList.remove("covered"); window.scrollTo(0,0); };
  const enter = () => {
    if (busy) return; busy = true; c.classList.add("out");
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) { peel.classList.add("fade"); setTimeout(done,420); return; }
    const W = root.clientWidth, H = root.clientHeight, T = 2800, t0 = performance.now(); flap.hidden = false;
    const ease = x => (1 - Math.cos(Math.PI*Math.min(x,1)*.85)) / (1 - Math.cos(Math.PI*.85));
    const step = now => { const x = Math.min(1,(now-t0)/T); draw(ease(x)*1.8, W, H); if (window.__peelEmpty || x >= 1) done(); else requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  c.addEventListener("click",enter);
  c.addEventListener("keydown",e=>{ if (e.key==="Enter"||e.key===" ") { e.preventDefault(); enter(); } });
  c.focus({preventScroll:true});
})();

/* 分頁 */
const TABS = ["name","char","flower","fav"];
function go(t){
  TABS.forEach(x => $("tab-"+x).hidden = x !== t);
  if (t === "name" && typeof renderLib === "function" && !$("libBlock").hidden) { limit = 12; newLibSeed(); renderLib(); }
  if (t === "flower" && !$("flowerInput").value.trim() && !flMonth) { newFlowerSeed(); renderFlowers(); }
  document.querySelectorAll("[data-tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t));
}
document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click",()=>{
  go(b.dataset.tab);
  const sec = $("tab-"+b.dataset.tab), y = sec.getBoundingClientRect().top + scrollY - navEl.offsetHeight - 8;
  if (scrollY > y) scrollTo(0,y);
}));

$("favCount").textContent = favTotal();
setupChips(); refresh(); renderFlowers(); renderFavs(); showRadical(); go("name");

/* 符合方式切換後重新整理 */
document.querySelectorAll('input[name="nmMode"]').forEach(r => r.addEventListener("change",refresh));
document.querySelectorAll('input[name="rmMode"]').forEach(r => r.addEventListener("change",doSearch));
document.querySelectorAll('input[name="flMode"]').forEach(r => r.addEventListener("change",renderFlowers));
document.querySelectorAll('input[name="fvMode"]').forEach(r => r.addEventListener("change",renderFavs));

/* 常用按鈕改成圖示＋短字 */
(() => {
  const q = sel => document.querySelector(sel);
  [["drawerClose","x","收起","收起條件"],["radClose","x","收起","收起部首"],["favClose","x","收起","收起分類"],
   ["resetBtn","reset","清除","清除所有條件"],["moreBtn","more","更多","看更多名字"],["charMore","more","更多","看更多字"],
   ["randChar","dice","隨機一字","隨機看一個字"],["randChar2","dice","隨機一字","隨機看一個字"],["randLib","grid","字庫","回到隨機排列的字庫"],
   ["radAll","reset","清除","清除選擇"],["clearUse","x","清空","全部取消"],["goUse","arrowR","去取名","拿去取名字"],
   ["useAll","check","全選","全選"],["useNone","uncheck","全不選","全取消"],
   ["pickAllCur","check","全選","全選這些字卡"],["pickNoneCur","uncheck","全不選","取消這些字卡"],
   ["randFlower","dice","隨機一種","隨機看一種花"],["randFlower2","dice","隨機一種","隨機看一種花"],["allFlower","grid","全部","看全部的花"],["flClose","x","收起","收起搜尋"],["flowerMore","more","更多","看更多花"],
   ["favAll","grid","全部","看全部收藏"],["favAll2","grid","全部","看全部收藏"],["copyFav","copy","複製","複製收藏清單"]
  ].forEach(([id,ic,t,l]) => setBtn($(id),ic,t,l));
  setBtn(q("#tab-name .sidebar .quick"),"dice","隨機生成","");
  setBtn(q("#nameForm .go"),"dice","隨機生成","隨機生成 6 個名字");
  setBtn(q('#radForm button[type="submit"]'),"search","","查詢");
})();
["radSyn","radRank"].forEach(id => $(id).addEventListener("change",doSearch));
["nmSyn","nmRank"].forEach(id => $(id).addEventListener("change",refresh));

/* 字卡：同一排的標題列一樣高（底線對齊） */
function alignHeads(box){
  const hs = [...box.querySelectorAll(".card > .cardhead")];
  hs.forEach(e => e.style.minHeight = "");
  const rows = new Map();
  hs.forEach(e => { const t = Math.round(e.getBoundingClientRect().top); if (!rows.has(t)) rows.set(t, []); rows.get(t).push(e); });
  rows.forEach(r => { if (r.length < 2) return; const mx = Math.max(...r.map(e => e.offsetHeight)); r.forEach(e => e.style.minHeight = mx + "px"); });
}
["charResults","favCharResults"].forEach(id => {
  const box = $(id); let q = 0;
  const run = () => { cancelAnimationFrame(q); q = requestAnimationFrame(() => alignHeads(box)); };
  new MutationObserver(run).observe(box, {childList:true});
  try { new ResizeObserver(run).observe(box); } catch {}
});

/* 說明（i）：一般是使用說明；作業本風格時是握筆和坐姿 */
(() => {
  const d = $("helpDlg");
  $("helpBtn").addEventListener("click", () => {
    const nb = root.dataset.style === "notebook";
    $("helpTitle").textContent = nb ? "學寫字的正確姿勢" : "使用說明";
    $("helpNormal").hidden = nb; $("helpNb").hidden = !nb;
    d.classList.toggle("nb", nb);
    if (d.showModal) d.showModal(); else d.setAttribute("open","");
    d.querySelector(".helpBody:not([hidden])").scrollTop = 0;
  });
  $("helpClose").addEventListener("click", () => d.close ? d.close() : d.removeAttribute("open"));
  d.addEventListener("click", e => { if (e.target === d) d.close(); });   /* 點外面關閉 */
})();

/* 作業本彩蛋：紅筆
   第一次按「隨機生成」→ 紅筆從按鈕直直掉到畫面最底下，彈一下後躺在底邊，可以直接撿起來畫。
   放下紅筆時 → 從滑鼠的位置飛回側欄，收在「清除」按鈕底下（之後也可以從那裡再拿出來）。 */
(() => {
  const SRC = "data:image/webp;base64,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";
  let state = "", floor = null, spot = null, mx = innerWidth / 2, my = innerHeight / 2;
  const isNb = () => root.dataset.style === "notebook";
  addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, {passive:true});
  addEventListener("pointerdown", e => { mx = e.clientX; my = e.clientY; }, {passive:true});
  const penImg = () => { const i = new Image(); i.src = SRC; i.alt = ""; i.draggable = false; return i; };
  function pickUp(){
    if (!(window.petRedPen && window.petRedPen())) return;
    state = "held";
    if (floor) { floor.remove(); floor = null; }
    if (spot) spot.classList.add("taken");
  }
  function drop(btn){
    state = "floor";
    floor = h("button",{type:"button",className:"redFloor","aria-label":"撿起紅筆",title:"撿起紅筆",on:{click:pickUp}});
    floor.append(penImg());
    const r = btn.getBoundingClientRect(), x = Math.min(innerWidth - 60, Math.max(40, r.left + r.width/2 - 8)), y0 = r.bottom - 30;
    Object.assign(floor.style,{left:x+"px",top:y0+"px"}); document.body.append(floor);
    const dy = innerHeight - 57 - y0;   /* 落到底邊：轉 78 度後筆身剛好碰到畫面下緣 */
    const anim = floor.animate([
      {transform:"translateY(0) rotate(0deg)", easing:"cubic-bezier(.5,0,1,.6)"},
      {transform:`translateY(${dy}px) rotate(70deg)`, offset:.62, easing:"ease-out"},
      {transform:`translateY(${dy-18}px) rotate(80deg)`, offset:.76, easing:"ease-in"},
      {transform:`translateY(${dy}px) rotate(76deg)`, offset:.88, easing:"ease-out"},
      {transform:`translateY(${dy-5}px) rotate(79deg)`, offset:.94, easing:"ease-in"},
      {transform:`translateY(${dy}px) rotate(78deg)`}
    ], {duration: matchMedia("(prefers-reduced-motion:reduce)").matches ? 1 : 1100});
    anim.onfinish = () => { if (!floor) return; floor.style.top = "auto"; floor.classList.add("rest"); };
  }
  /* 收回側欄：從滑鼠位置飛到「清除」底下；看不到的話就飛向側欄或「取名字」分頁 */
  function stow(){
    state = "stored";
    if (!spot) {
      spot = h("div",{className:"redSpot"});
      const pen = h("button",{type:"button",className:"redPen","aria-label":"拿出紅筆",title:"拿出紅筆",on:{click:pickUp}});
      pen.append(penImg()); spot.append(pen); $("resetBtn").after(spot);
    }
    spot.classList.add("taken"); spot.classList.remove("landed");
    const vis = el => { if (!el) return null; const r = el.getBoundingClientRect(); return r.width && r.height && r.bottom > 0 && r.top < innerHeight ? r : null; };
    const t = vis(spot) || vis($("nameForm")) || vis(document.querySelector("#tab-name .sidebar")) || vis(document.querySelector('[data-tab="name"]'));
    const g = penImg(); g.className = "redGhost"; Object.assign(g.style,{left:(mx-8)+"px",top:(my-40)+"px"}); document.body.append(g);
    const tx = t ? t.left + t.width/2 - mx : -mx, ty = t ? t.top + Math.min(t.height, 40)/2 - my : 0;
    g.animate([{transform:"translate(0,0) rotate(-40deg) scale(1)",opacity:1},{transform:`translate(${tx*.5}px,${ty*.5 - 60}px) rotate(200deg) scale(.9)`,opacity:1,offset:.5},{transform:`translate(${tx}px,${ty}px) rotate(438deg) scale(.5)`,opacity:.2}],
      {duration:700, easing:"ease-in-out", fill:"forwards"}).onfinish = () => { g.remove(); spot.classList.remove("taken"); spot.classList.add("landed"); };
  }
  document.querySelectorAll('#tab-name button[type="submit"]').forEach(b => b.addEventListener("click", () => { if (isNb() && !state) drop(b); }));
  window.addEventListener("huazi-redpen-back", () => { if (state === "held") stow(); });
  addEventListener("resize", () => { if (floor && floor.classList.contains("rest")) floor.style.left = Math.min(innerWidth - 60, parseFloat(floor.style.left)) + "px"; });
  new MutationObserver(() => {
    const nb = isNb();
    if (floor) floor.hidden = !nb;
    if (spot) spot.hidden = !nb;
    if (!nb && state === "held") document.getElementById("dbBack").click();
  }).observe(root,{attributes:true,attributeFilter:["data-style"]});
})();

/* 作業本彩蛋：把卡片拖給小人做小考（他大概是小六、國一的程度） */
const KNOWN_ZH = new Set("一丁七万丈三上下不丑且世丘丙丞丟並丨丫中丰串丶丸丹主乃久么之乍乎乏乖乘乙乜九乞也乳乾亂了予事二于云互五井些亞亡交亥亦亨享京亭亮人什仁仆仇今介仍仔仕他仗付仙代令以仨仰仲件价任份仿企伊伍伏伐休优伙伯估伴伶伸似伽但佈位低住佐佑佔何余佛作佟你佣佩佬佳併使侄來例侍侖供依侯侵侶侷便係促俄俊俏俗俘保俞俠信修俱俸俺倆倉個倍們倒倖候倚借倡倪倫倭值假偉偏偕做停健側偵偶偷偽傅傑傘備傢傣催傭傲傳債傷傻傾僅僉像僑僕僧僭僱僵價儀儁儂億儒儘償優儲儿兀允元兄充兆兇先光克兌免兒兔党兜入內全兩八公六兮共兵其具典兼冀冉冊再冒冠冢冤冥冪冬冰冶冷准凌凍凛凜凝几凡凱凶凸凹出函刀刁刃分切刈刊刑划列初判別刨利刪刮到制刷券刺刻剁剃則削剋剌前剛剝剩剪剮副割創剷剿劃劇劈劉劍劑力功加劣助努劫勁勃勇勒動勘務勛勝勞勢勤勳勵勸勺勻勾勿包匈化北匙匠匡匣匪匯匹匾匿區十千升午半卑卒卓協南博卜卞占卡卦卯印危即卵卷卸卹卻卿厂厄厚原厤厥厭厲去参參又叉及友反叔取受叛叢口古句另叨叩只叫召叭叮可台史右叶司叼吁吃各合吉吊吋同名后吏吐向君吞吟吠否吧含听吳吵吶吸吹吻吼吾呀呂呃呆呈告呎呢呦周味呵呷呸呼命咀咋和咒咕咖咚咦咧咨咩咪咬咯咱咳咸咽哀品哄哆哇哈哉哎員哥哦哨哩哪哭哲哺哼唄唇唉唐唔唬售唯唱唷唸啃啄商啊問啞啟啤啥啦啪啵啾喀喂善喇喉喊喔喘喙喚喜喝喪喫喬單喲喵喻嗅嗆嗎嗑嗒嗚嗜嗣嗨嗯嗶嗷嘆嘉嘍嘎嘔嘖嘗嘛嘟嘩嘰嘴嘶嘻嘿噁噓噗噠噢器噪噴噶噸噹嚇嚎嚐嚕嚥嚮嚴嚶嚷嚼囉囊囌囚四回因囧困固圈國圍園圓圖團圜土在圩圭地圳址坂均坊坎坏坐坑坡坤坦坨坪垂型垛垣垮埃埋城埔域埠執培基堂堅堆堡堤堪堯報場堵塊塌塑塔塗塘塚塞塢填塵境墊墓墜增墟墨墩墮墳壁壇壓壕壘壞壟壤壩士壬壯壹壺壽复夏夔夕外多夜夠夢夥大天太夫央夯失夷夸夾奇奈奉奎奏契奔奕套奚奧奪奮女奴奶奸她好如妃妄妍妓妖妙妝妞妥妮妲妳妹妻妾姆姊始姐姑姓委姚姜姝姦姨姬姿威娃娑娘娛娜娟娥娶娼婁婆婊婚婦婭婷媒媚媽嫁嫂嫌嫖嫡嫩嫻嬌嬪嬰嬴嬸孃子孔孕孖字存孛孜孝孟季孤学孩孫孰學孽宁它宅宇守安宋完宏宗官定宜客宣室宥宮宰害宴宵家容宿寀寄密寇富寒寓察寡寢實寧寨審寫寬寮寰寵寶寸寺寿封射将將專尉尊尋對導小少尖尚尤就尸尹尺尻尼尾尿局屁屄居屆屈屋屌屍屎屏屑展屠屢層履屬屯山岡岩岬岱岳岸峙峪峰峴島峻峽崇崎崑崔崖崗崙崩崽嵌嵐嶄嶺嶼嶽巖川州巡巢工左巧巨巫差己已巳巴巷巾巿市布帆希帕帖帘帛帝帥師席帳帶常帽幀幅幌幕幡幢幣幫干平年并幸幹幺幻幼幽幾广広庇床序底店庚府度座庫庭庵庶康庸廁廂廄廈廉廊廕廖廚廟廠廡廢廣廳延廷建廿弁弄弊式弒弓弔引弗弘弟弥弦弧弩弱張強彆彈彌彎彔彙彝形彥彦彩彪彫彬彭彰影彷役彼彿往征待很律後徐徑徒得徙從御復循微徳徵德徹徽心必忌忍忒志忘忙忠快念忽怎怒怕怜思怡急性怨怪恁恆恋恐恕恢恤恥恨恩恪恭息恰悅悉悍悔悖悟悠患您悲悶情惑惜惟惠惡想惹愁愈愉意愚愛感愣愷愿慄慈態慌慎慕慘慢慣慧慫慮慰慶慾憂憋憐憑憨憲憶懂應懞懟懲懵懶懷懸懼懿戀戈戎成我戒或戟截戮戰戲戳戴戶房所扁扇手才扎扑扒打扔托扛扣扭扮扯扳扶批找承技抄把抑抓投抖抗折披抬抱抵抹押抽拆拉拋拌拍拎拐拒拓拔拖拘拚招拜括拱拳拴拷拼拽拾拿持挂指按挑挖挨挪挫振挺挽捂捅捆捉捌捎捏捐捕捧捨据捱捲捶捷捻掀掃掄授掉掌掏掐排掘掙掛掠採探掣接控推掩措掰揀揉揍描提插揚換握揣揩揪揭揮援損搏搓搔搖搗搜搞搬搭搶搽摁摑摔摘摟摩摳摸摺摻撅撇撈撐撒撓撕撞撣撤撥撩撫撬播撮撰撲撾撿擁擄擅擇擊擋操擒擔據擠擢擣擦擬擰擱擲擴擺擾攀攆攏攔攜攝攢攤攥攪攬支收攸改攻放政故效敏救敕敖敗敘教敝敞敢散敦敬敲整敵敷數斃文斌斐斑斕斗料斜斡斤斥斧斬斯新斷方於施旁旂旅旋族旗无既日旦旨早旬旭旱旺旻昂昆昇昌明昏易昔星映春昨昭是時晃晉晏晒晚晦晨普景晴晶智晾暈暖暗暢暨暫暮暱暴曆曇曉曏曙曝曰曲更書曹曼曾替最會月有朋服朔朕朗望朝期木未末本札朮朱朴朵机杆杉李杏材村杖杜束杠来杭杯杰東杵松板枉析枕林枚果枝枯枰枴架柄柏某柑染柔柜查柬柯柱柳柴柵栓栖栗校株核根格栽桂桃框案桌桑桓桔桶桿梁梅梓梗條梟梢梨梭梯械梳梵棄棉棋棍棒棕棗棘棚棟棠棣棧森棱棲棵棺椅植椎椒椿楊楓楚楞楠業極楽概榛榜榦榨榭榮榴構槌槍槓槭槳槽樁樂樊樑樓標模樣樵樸樹樺樽橋橘橙機橡橫檀檔檢檯櫃櫓櫟櫻欄權欖欠次欣欲欸欺欽款歇歉歌歎歐歡止正此步武歧歩歪歲歳歷歸死歿殊殖殘殤殭殲段殷殺殼殿毀毅毆母每毒比毗毛毫毯氈氏氐民气氖気氟氣氦氧氨氪氫氮氯水永氾汀汁求汎汗汙汝汞江池汪汰決汽沃沅沈沉沐沒沖沙沫沮河油治沼沽沾沿況泄泉泊法泛泝泡波泣泥注泰泳泵洋洒洗洛洞津洩洪洲活派流浙浣浦浩浪浮浴海浸涂涅涇消涉涌涓涮液涵涼淇淋淌淑淖淘淚淡淨淩淪淫淮深淳混淹淺添淼清渚減渝渠渡渣渤渥渦測渭港渴游渾湊湖湘湧湯満源準溜溝溪溫溯溴溶溺溼滄滅滇滋滑滕滬滯滲滴滷滾滿漁漂漆漏演漠漢漩漫漲漸漿潁潑潔潘潛潤潭潮潰澀澄澆澗澡澤澱澳激濁濂濃濕濛濟濠濡濤濫濱濺濾瀋瀕瀛瀨瀬瀰瀾灃灌灑灘灝灣火灯灰灶灸灼災炎炒炕炙炫炭炮炳炸為烈烏烘烤烯烴焉焊焚無焦焰然煉煌煎煙煞煤照煩煮煲熄熊熏熔熙熟熬熱燃燈燉燒燕燙燜營燦燬燴燻爆爐爛爪爬爭爵父爸爹爺爽爾牆片版牌牙牛牟牠牡牢牧物牲特牽犁犬犯狀狂狄狐狗狠狩狹狼猛猜猴猶猿獃獄獅獎獨獲獵獸獺獻獾玄率玉王玖玩玫玲玻珀珂珊珍珠珪班珮現球琅理琉琊琛琦琪琱琳琴琿瑋瑕瑙瑛瑜瑞瑟瑤瑪璇璐璘璜璟璣璧環璽瓊瓜瓣瓦瓮瓶瓷甄甕甘甚甜生產甦用甩甫甭甯田由甲申男甸町界畏畔留畜畝畢略番畫異當疆疇疊疏疑疣疤疲疼疾病症痒痕痘痛痠痣痰痴瘀瘋瘤瘦瘸療癌癒癖癟癢癥癩癮癱癸登發白百皁皂的皆皇皓皖皮皺盂盃盆盈益盒盔盛盜盞盟盡監盤盧盪目盯盲直相盼盾省眉看真眠眨眯眶眼眾睇睏睜睡督睦睪睹睿瞄瞅瞎瞞瞧瞪瞭瞳矇矗矛矢矣知矩短矮矯石砂砌砍研砰砲破砷砸硃硅硌硒硫硬确硼碌碎碑碗碘碟碧碩碰碳確碼碾磁磅磐磕磚磨磯磷礁礎礙礦示礼社祀祂祇祈祐祕祖祝神祠祥票祭祺祿禁禍福禕禦禪禮禰禹禽禾禿秀私秋种科秒秘租秤秦秩移稀稅稈程稍稜稟種稱稻稽稿穀穆積穎穗穢穩穫穴究空穿突窄窖窗窟窩窮窯窺竄竇竊立站竜竟章童竭端競竹竿笑笙笛笠符笨第筆等筋筐筑筒答策箇箍箐箕算管箭箱節範篇築篤篩簇簡簧簽簾簿籃籌籍籠籤籲米籽粉粑粒粗粘粥粵粽精粿糊糕糖糗糞糟糠糧糯糰糶系糾紀約紅紈紋納紐紓純紗紙級紛素紡索紫紮累細紹終絃組絆結絕絞絡給絨統絲絳絹綁綏綑經綜綠維綱網綴綵綺綾綿緊緋緒緗線緣編緩緬緯練緹緻縛縣縫縮縱縷總績繁繃繆繐織繞繡繩繪繫繭繳繼纂續纍纏纔缸缺缽罈罐网罕罩罪置罰署罵罷羅羊羋羌美羞群羥義羯羶羹羽翁翅習翔翟翠翰翹翻翼耀老考者而耍耐耕耗耙耳耶耽耿聆聊聖聘聚聞聯聰聲聶職聽聾肅肆肇肉肋肌肏肖肘肚肛肝股肢肥肩肮肯育肺肽胃背胎胖胚胜胞胡胤胯胸胺能脂脅脆脈脊脖脣脩脫脹脾腊腌腎腐腔腕腦腫腰腳腸腹腺腿膏膚膛膜膝膠膨膩膳膻膽臀臂臉臘臚臟臣臥臨自臭至致臺臻與興舉舊舌舍舐舒舔舜舞舟航般舵舶舷船艇艘艙艦良艱色艾芒芙芝芥芬芭芮芯花芳芸芽苑苔苗苞苟若苦苯英苷苹苻茂范茄茅茗茜茨茲茵茶荃草荊荐荒荷莉莊莎莖莢莫菇菊菌菜華菱菲菴菸萊萌萍萬萱落葉著葛葡董葦葬葯葵葷蒂蒐蒙蒜蒞蒲蒸蒼蒿蓄蓆蓉蓋蓬蓮蔓蔔蔘蔚蔡蔣蔥蔭蕃蕉蕊蕓蕩蕭蕾薄薇薊薑薛薦薩薪薰薹藉藍藏藕藝藤藥藩藹藻蘇蘋蘚蘭蘸蘿虎虐處虛虜虞號虧虫虹虻蚊蚌蛆蛇蛋蛙蛛蛤蛹蛾蜀蜂蜆蜜蜡蝎蝕蝦蝶融螺蟒蟲蟹蟻蟾蠅蠍蠟蠢蠱蠶蠻血行衍術衕街衚衛衝衡衣表衫衰袁袋袍袖袜被裁裂裔裕裘裙補裝裡裴裸裹製複褐褒褪褲襄襠襪襬襯襲西要覆覈見規覓視親覺覽觀角解觸言訂計訊討訓託記訛訟訣訥訪設許訴訶診註証詐詔評詞詠詢試詩詭詰話該詳詹誅誇誌認誒誓誕誘語誠誡誤誥誦說誰課誼調談請諒論諡諤諦諧諫諭諮諱諷諸諾謀謁謂謊謎謙謚講謝謠謨謹譁證識譙譚譜譟警譯議譴護譽讀變讓讖讚讞谷豆豈豎豐豔象豪豫豬豹貂貌貓貝貞負財貢貧貨販貪貫責貯貳貴貶買貸費貼貿賀資賈賊賓賜賞賠賢賣賤賦質賬賭賴賺購賽贈贊贍贏贖贛赤赦赫走赴赶起趁超越趕趙趟趣趨足趴趾跋跌跑距跟跡跤跨跪路跳跺踊踏踐踞踢踩踰踴踹蹄蹈蹟蹤蹦蹬蹭蹲躉躍身躲躺車軋軌軍軒軟軸較載輓輔輕輛輝輥輩輪輯輸輻輿轄轉轎轟辛辟辣辦辨辭辮辯辰辱農迄迅迎近返迦迪迫迭述迴迷追退送适逃逆逍透逐途逕逗這通逛逝逞速造逢連逮週進逸逼逾遁遂遇遊運遍過道達違遙遛遜遞遠遣遥適遭遮遲遵遷選遺遼避邀邁還邊邏邑邢那邦邪邱邵邸郁郊郎郝郡郢部郭郵都鄂鄉鄒鄧鄭鄰鄴酉配酒酚酥酬酮酯酶酷酸醃醇醉醋醒醚醛醜醣醫醬醯釀釁采釉釋里重野量釐金釘釜針釣釦釩釷鈀鈉鈍鈔鈕鈞鈣鈦鈴鈷鈹鈾鉀鉅鉑鉗鉛鉤鉬鉻銀銅銖銘銜銫銬銳銷銻鋁鋅鋇鋒鋤鋪鋰鋸鋼錄錐錘錠錢錦錨錫錯錳錶鍊鍋鍍鍛鍰鍵鍼鍾鎂鎊鎔鎖鎘鎚鎢鎧鎬鎮鎳鏈鏐鏗鏟鏡鏢鏽鐘鐮鐳鐵鐸鑄鑑鑒鑫鑰鑲鑼鑽鑿長門閃閆閉開閏閑閒間閔閘閣閤閥閩閭閱閹閻闆闇闊闌闍闔闕闖關闡闢阮防阻阿陀附降限陝陞陡院陣除陪陰陳陵陶陷陸陽隅隆隊隋階隔隕隙際障隨險隱隴隶隸隻隼雀雁雄雅集雇雌雍雕雖雙雛雜雞離難雨雪雲零雷電需震霉霍霏霓霜霞霧露霸霾靈青靖静靚靜非靠靡面革靴靶鞋鞍鞏鞘鞠鞦鞭韆韋韓韜音韻響頁頂頃項順須頌預頑頒頓頗領頜頤頭頰頸頻顆題額顎顏顔願顛類顧顫顯風颱颳飄飆飛食飢飯飲飼飽飾餅養餌餐餓餘餡館餵饋饑饒饞首香馨馬馮馱馳駁駐駒駕駛駝駭駱駿騎騙騰騷驅驕驗驚驛驟驢骨骯骸髒體高髮鬆鬍鬚鬥鬧鬨鬱鬼魁魂魅魏魔魚魯鮑鮠鮪鮫鮮鯉鯊鯨鰓鰭鰻鱉鱗鱷鱸鳥鳩鳳鳴鴞鴨鴻鴿鵝鵬鵰鵲鶯鶴鷗鷲鷹鸞鹵鹹鹼鹽鹿麒麓麗麟麥麴麵麻麼黃黎黏黑黔默黛點黨黴鼎鼓鼕鼠鼻齊齋齒齡齣齲龍龐龔龕龜");
const KNOWN_EN = new Set(["april", "august", "david", "george", "hope", "james", "john", "june", "justice", "mark", "michael", "miles", "paul", "river", "summer", "true"]);
(() => {
  const isNb = () => root.dataset.style === "notebook";
  /* 拖一個格子 → 只考那個字；拖上面那一條（有顏色的地方）→ 整條拿去考 */
  const BAR = ".card[data-quiz] > .top";
  let drag = null;
  document.addEventListener("pointerdown", e => {
    if (!isNb() || e.button > 0) return;
    const bar = e.target.closest(BAR); if (!bar || e.target.closest("button:not(.tile)")) return;
    const tile = e.target.closest(".tile"), card = bar.closest(".card");
    const [country, all] = card.dataset.quiz.split("|");
    drag = {card, src: tile || bar, text: tile ? tile.textContent.trim() : all, country, x:e.clientX, y:e.clientY, on:false, ghost:null, id:e.pointerId};
    if (!tile) e.preventDefault();   /* 拖那一條時不要反白到頁面文字 */
  });
  document.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
      drag.on = true; document.body.classList.add("quizDragging"); getSelection()?.removeAllRanges();
      const r = drag.src.getBoundingClientRect(), g = drag.src.cloneNode(true);
      g.querySelectorAll("button:not(.tile)").forEach(x => x.remove());
      const box = document.createElement("div"); box.className = "quizGhost " + (drag.src.classList.contains("tile") ? "one" : "bar");
      box.append(g); Object.assign(box.style,{width:r.width+"px",left:"0px",top:"0px"});
      drag.k = drag.src.classList.contains("tile") ? 1.15 : .8;
      drag.ox = (e.clientX - r.left) * drag.k; drag.oy = (e.clientY - r.top) * drag.k;
      document.body.append(box); drag.ghost = box; drag.src.classList.add("quizFrom");
      document.getElementById("pet")?.classList.add("quiz-wait");
    }
    e.preventDefault();
    drag.ghost.style.transform = `translate(${e.clientX - drag.ox}px,${e.clientY - drag.oy}px) scale(${drag.k}) rotate(-4deg)`;
    const p = document.getElementById("pet").getBoundingClientRect();
    drag.over = e.clientX > p.left && e.clientX < p.right && e.clientY > p.top && e.clientY < p.bottom;
    drag.ghost.classList.toggle("over", drag.over);
  }, {passive:false});
  const end = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    document.getElementById("pet")?.classList.remove("quiz-wait"); document.body.classList.remove("quizDragging");
    if (!d.on) return;
    d.src.classList.remove("quizFrom");
    /* 拖動後不要觸發點字查詢 */
    const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; addEventListener("click", stop, {capture:true, once:true}); setTimeout(() => removeEventListener("click", stop, {capture:true}), 50);
    if (d.over && e.type === "pointerup" && window.petQuiz) {
      d.ghost.classList.add("eaten"); setTimeout(() => d.ghost.remove(), 400);
      window.petQuiz(gradeQuiz(d.country, d.text));
    } else { d.ghost.classList.add("drop"); setTimeout(() => d.ghost.remove(), 300); }
  };
  document.addEventListener("pointerup", end); document.addEventListener("pointercancel", end);
  /* 批改：中文、日文漢字一個字一個字看；英文只會很常見的；其他語言都看不懂 */
  window.gradeQuiz = (country, text) => {
    const han = [...text].filter(isHan);
    if (["tw","cn","hk","zh","jp"].includes(country) && han.length && han.length === [...text].length) {
      const known = han.filter(c => KNOWN_ZH.has(c));
      return {kind:"zh", text, chars:han, known, score: Math.round(known.length / han.length * 100), reading: han.map(c => CHARS.get(c)?.zhuyin?.split("／")[0] || "").join(" ")};
    }
    if (country === "en") { const ok = KNOWN_EN.has(text.toLowerCase()); return {kind:"en", text, score: ok ? 100 : 0}; }
    return {kind:"other", text, score:0};
  };
})();
