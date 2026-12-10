/* 名字庫：地區|名字|讀音|性別|年代|意義標籤|說明 */
const NAME_RAW = `
zh|清揚||u|classic|美麗優雅,光明希望|出自《詩經》「有美一人，清揚婉兮」，形容眉目清秀有神
zh|子衿||u|classic|智慧,美麗優雅|出自《詩經》「青青子衿」，有書卷氣
zh|靜姝||f|classic|美麗優雅,品德|取自《詩經》「靜女其姝」，文靜美好
zh|攸寧||u|classic|平安健康|出自《詩經》「君子攸寧」，安定平和
zh|思齊||u|classic|品德,智慧|《論語》「見賢思齊」，向好榜樣學習
zh|弘毅||m|classic|勇敢堅毅,成就|出自《論語》「士不可以不弘毅」
zh|修遠||m|classic|智慧,勇敢堅毅|出自《離騷》「路曼曼其修遠兮」
zh|維楨||u|classic|成就,品德|出自《詩經》「維周之楨」，國家的棟梁
zh|令儀||f|classic|美麗優雅,品德|出自《詩經》「令儀令色」，儀態美好
zh|若蘭||f|style|花草,美麗優雅|像蘭花一樣高雅
zh|芷若||f|style|花草,品德|取香草「芷」與「若」（杜若）的意象
zh|沐晴||u|style|自然,光明希望,快樂|沐浴在晴光裡
zh|知夏||u|style|自然,智慧|聰慧又有夏天的活力
zh|安然||u|style|平安健康,快樂|平安自在
zh|向陽||u|style|光明希望,花草,勇敢堅毅|朝著陽光，像向日葵
zh|昕悅||u|style|光明希望,快樂|像清晨一樣充滿喜悅
zh|禾安||u|style|自然,平安健康|樸實豐足、平安
zh|瑾瑜||u|classic|品德,珍愛祝福|兩字都指美玉，古書常以此比喻美德
zh|萱寧||f|style|花草,平安健康,快樂|忘憂又安寧
zh|柏睿||m|style|智慧,勇敢堅毅|像柏樹堅定，又有智慧
zh|宇軒||m|style|成就,美麗優雅|氣宇軒昂
zh|康澤||m|style|平安健康,珍愛祝福|健康，且能帶給人幫助
tw|金水||m|old|珍愛祝福|早年（約民國10年前後出生）常見
tw|金生||m|old|珍愛祝福|早年（約民國10年前後出生）常見
tw|正雄||m|old|品德,勇敢堅毅|民國20至30年代出生常見
tw|武雄||m|old|勇敢堅毅|民國20至30年代出生常見
tw|秀英||f|old|美麗優雅|早年常見的女性名字
tw|金龍||m|old,50|成就,珍愛祝福|早年及民國40年代熱門
tw|進財||m|50|成就,珍愛祝福|民國40年代熱門
tw|榮華||m|50|成就|民國40年代熱門
tw|麗華||f|50|美麗優雅|民國40年代熱門
tw|志明||m|60,70|智慧,勇敢堅毅|民國50、60年代熱門
tw|志成||m|60|成就|民國50年代熱門
tw|文雄||m|old,60|智慧,勇敢堅毅|早年及民國50年代熱門
tw|淑芬||f|60,70|品德,花草|民國50、60年代熱門
tw|美玲||f|60|美麗優雅|民國50年代熱門
tw|淑惠||f|60|品德|民國50年代熱門
tw|志偉||m|70,80|成就,勇敢堅毅|民國60、70年代熱門
tw|建宏||m|70|成就|民國60年代熱門
tw|雅惠||f|70|美麗優雅,品德|民國60年代熱門
tw|淑娟||f|70|品德,美麗優雅|民國60年代熱門
tw|家豪||m|80,90|成就,勇敢堅毅|民國70、80年代熱門
tw|志豪||m|80|勇敢堅毅,成就|民國70年代熱門
tw|雅婷||f|80,90|美麗優雅|民國70、80年代熱門
tw|怡君||f|80,90|快樂|民國70、80年代熱門
tw|雅雯||f|80|美麗優雅|民國70年代熱門
tw|冠宇||m|90|成就|民國80年代熱門
tw|冠廷||m|90,00|成就,品德|民國80、90年代熱門
tw|怡婷||f|90|快樂,美麗優雅|民國80年代熱門
tw|承恩||m|00,10|珍愛祝福,品德|民國90年代起熱門
tw|承翰||m|00|智慧,品德|民國90年代熱門
tw|宜蓁||f|00|自然,品德|民國90年代熱門
tw|欣妤||f|00|快樂,美麗優雅|民國90年代熱門
tw|詩涵||f|00|智慧,美麗優雅|民國90年代熱門
tw|宥廷||m|10|品德|民國100年代熱門
tw|品睿||m|10|智慧,品德|民國100年代熱門
tw|子睿||m|10|智慧|民國110年受喜愛
tw|恩碩||m|10|珍愛祝福,智慧|民國110年熱門
tw|品妍||f|10|美麗優雅,品德|民國100年代熱門
tw|子晴||f|10|光明希望,快樂|民國100年代熱門
tw|詠晴||f|10|光明希望,智慧|民國100年代熱門
tw|苡菲||f|10|花草,美麗優雅|民國110年受喜愛
tw|雨霏||f|10|自然,美麗優雅|民國110年受喜愛
jp|正一|しょういち Shōichi|m|old|品德|大正元年熱門；含年號「正」
jp|正子|まさこ Masako|f|old|品德|大正元年熱門
jp|和子|かずこ Kazuko|f|old,50|平安健康,品德|昭和前期長期熱門；「和」有和平之意
jp|和夫|かずお Kazuo|m|old|平安健康|昭和初期熱門
jp|翔太|しょうた Shōta|m|80,90|成就,勇敢堅毅|平成代表名；飛翔、壯大
jp|翔|しょう Shō|m|80,90,00|成就,光明希望|展翅高飛
jp|愛|あい Ai|f|80|珍愛祝福|愛
jp|美咲|みさき Misaki|f|90,00|花草,美麗優雅|美麗地綻放
jp|さくら|Sakura|f|00|花草,美麗優雅|櫻花
jp|葵|あおい Aoi|u|00,10|花草,光明希望|植物「葵」
jp|陽菜|ひな Hina|f|00,10|光明希望,自然|陽光與青菜（花草），溫暖有生機
jp|蓮|れん Ren|m|00,10|花草,品德|蓮花
jp|凛|りん Rin|f|10|勇敢堅毅,美麗優雅|凜然、端莊
jp|紬|つむぎ Tsumugi|f|10|美麗優雅,珍愛祝福|手織的綢布
jp|詩|うた Uta|f|10|智慧,美麗優雅|詩歌
jp|湊|みなと Minato|m|10|自然,珍愛祝福|港口，人們聚集之處
jp|結月|ゆづき Yuzuki|f|10|珍愛祝福,自然|連結與月亮
kr|민준|Min-jun（常見漢字：敏俊）|m|00,10|智慧,成就|聰敏俊秀；實際意思依所選漢字而定
kr|서준|Seo-jun（常見漢字：瑞俊）|m|10|成就,珍愛祝福|吉祥俊秀；依漢字而定
kr|도윤|Do-yun|m|10|品德|意思依所選漢字而定
kr|지훈|Ji-hun（常見漢字：智勳）|m|80,90|智慧,成就|智慧與功勳；依漢字而定
kr|서연|Seo-yeon（常見漢字：瑞妍）|f|00|美麗優雅,珍愛祝福|吉祥美麗；依漢字而定
kr|하윤|Ha-yun|f|10|珍愛祝福|意思依所選漢字而定
kr|지우|Ji-u|u|00,10|智慧|男女皆可；依漢字而定
kr|하늘|Ha-neul|u|style|自然,光明希望|固有詞，「天空」
kr|아름|A-reum|f|style|美麗優雅|固有詞，取「美麗」之意
en|James|詹姆斯|m|old,50,60|珍愛祝福|源自希伯來名 Jacob 的演變，常解為「跟隨者、取代者」；1950年代美國熱門
en|Michael|麥可|m|50,60,70,80,90|勇敢堅毅|希伯來語「誰能像神」；美國多個年代熱門
en|Mary|瑪莉|f|old,50|珍愛祝福|語源說法多種；美國早年熱門
en|Linda|琳達|f|old,50|美麗優雅|常連結西班牙語「漂亮」；1940–50年代熱門
en|Susan|蘇珊|f|50,60|花草|希伯來語「百合」
en|Lisa|麗莎|f|60|品德|Elizabeth 的簡稱，「神的誓約」
en|David|大衛|m|50,60,70,80|珍愛祝福|「蒙愛的」
en|Jennifer|珍妮佛|f|70,80|美麗優雅|威爾斯名 Guinevere 的演變，「白皙、美好」
en|Amy|艾咪|f|70|珍愛祝福|「被愛的」
en|Christopher|克里斯多福|m|70,80,90|勇敢堅毅|希臘語「背負基督者」
en|Jessica|潔西卡|f|80,90|智慧|常解為「有遠見的」
en|Amanda|阿曼達|f|80|珍愛祝福|拉丁語「值得被愛」
en|Matthew|馬修|m|80,90,00|珍愛祝福|「神的禮物」
en|Sarah|莎拉|f|80,90|成就,美麗優雅|希伯來語「公主」
en|Emily|艾蜜莉|f|90,00|勇敢堅毅|拉丁家族名，常解為「勤奮」
en|Jacob|雅各|m|90,00,10|勇敢堅毅|「抓住腳跟者」
en|Hannah|漢娜|f|00|珍愛祝福,品德|「恩典」
en|Emma|艾瑪|f|00,10|成就|古日耳曼語「完整、廣大」
en|Olivia|奧莉維亞|f|00,10|自然,平安健康|常連結「橄欖樹」，象徵和平
en|Sophia|蘇菲亞|f|10|智慧|希臘語「智慧」
en|Noah|諾亞|m|10|平安健康|「安息、安慰」
en|Liam|利安|m|10|勇敢堅毅|William 的愛爾蘭簡稱，「堅定的保護者」
en|Ava|艾娃|f|10|平安健康|常解為「生命」或「鳥」
en|Lily|莉莉|f|style|花草,美麗優雅|百合花
en|Iris|艾莉絲|f|style|花草,光明希望|鳶尾花；希臘神話彩虹女神
en|Violet|薇爾莉特|f|style|花草,品德|紫羅蘭
en|River|瑞佛|u|style|自然|河流
en|Sage|賽吉|u|style|智慧,自然|鼠尾草；也有「智者」之意
en|Rowan|羅溫|u|style|自然,勇敢堅毅|花楸樹
en|Quinn|昆恩|u|style|智慧|愛爾蘭姓氏，常解為「首領、智慧」
en|Alex|艾力克斯|u|style|勇敢堅毅|Alexander／Alexandra 簡稱，「守護者」
fr|Claire|克萊兒|f|style|光明希望|「明亮、清澈」
fr|Chloé|克蘿伊|f|style|自然|希臘語「嫩芽」
fr|Louis|路易|m|style|成就,勇敢堅毅|「著名的戰士」
fr|Lucas|盧卡|m|style|光明希望|常連結「光」
fr|Camille|卡蜜兒|u|style|品德|源自古羅馬家族名，男女皆用
de|Felix|菲利克斯|m|style|快樂,珍愛祝福|拉丁語「幸運、快樂」
de|Greta|葛瑞塔|f|style|珍愛祝福|Margarete 簡稱，「珍珠」
de|Sophie|蘇菲|f|style|智慧|「智慧」
es|Lucía|露西亞|f|style|光明希望|「光」
es|Esperanza|埃絲佩蘭薩|f|style|光明希望|「希望」
es|Alejandro|亞歷杭德羅|m|style|勇敢堅毅|「人們的守護者」
es|Cruz|克魯茲|u|style|珍愛祝福|「十字架」
it|Aurora|奧蘿拉|f|style|光明希望,自然|「黎明」
it|Leonardo|李奧納多|m|style|勇敢堅毅|「如獅般勇敢」
it|Andrea|安德烈亞|u|style|勇敢堅毅|「勇氣、男子氣概」；在義大利多為男名
en|Evangeline|伊凡潔琳|f|style|珍愛祝福,光明希望|希臘語詞根「好消息」
en|Elowen|艾洛文|f|style|自然|康沃爾語「榆樹」
en|Wren|芮恩|u|style|自然|鷦鷯（一種小鳥）
en|Lysander|萊山德|m|style|勇敢堅毅|希臘語，常解為「解放」
en|Alaric|阿拉里克|m|style|成就|古日耳曼語，常解為「萬人的統治者」
jp|紫苑|しおん Shion|u|style|花草|紫菀花
jp|琥珀|こはく Kohaku|u|style|自然,珍愛祝福|寶石琥珀
jp|伊織|いおり Iori|u|style|美麗優雅|傳統人名，漢字多取音與雅意
jp|千景|ちかげ Chikage|u|style|自然|千種風景
jp|朔|さく Saku|m|style|光明希望|農曆初一、新的開始
kr|가온|Ga-on|u|style|品德|固有詞，常解為「中心」
kr|라온|Ra-on|u|style|快樂|固有詞，常解為「快樂的」
kr|윤슬|Yun-seul|f|style|自然,光明希望|固有詞，水面上閃動的波光
ru|Анна|Anna 安娜|f|style|珍愛祝福|「恩典」
ru|София|Sofiya 索菲亞|f|style|智慧|「智慧」
ru|Надежда|Nadezhda 娜傑日達|f|style|光明希望|「希望」
ru|Вера|Vera 薇拉|f|style|品德|「信念」
ru|Александр|Aleksandr 亞歷山大|m|style|勇敢堅毅|「守護者」
ru|Дмитрий|Dmitry 德米特里|m|style|自然|源自希臘農業女神 Demeter
nd|Astrid|阿斯特麗德|f|style|美麗優雅|古北歐語，常解為「神所愛的美」
nd|Freya|芙蕾亞|f|style|美麗優雅|北歐神話女神名
nd|Liv|麗芙|f|style|平安健康|與「生命、保護」相關
nd|Linnea|林內雅|f|style|花草|北極花
nd|Björn|比約恩|m|style|勇敢堅毅|「熊」
nd|Erik|艾瑞克|m|style|成就|常解為「永遠的統治者」
en|William|威廉|m|style|勇敢堅毅|古日耳曼語「意志」加「保護」
en|Elizabeth|伊莉莎白|f|style|珍愛祝福|希伯來語「神的誓約」
en|Robert|羅伯特|m|style|成就,光明希望|「光輝的名聲」
en|Richard|理查|m|style|勇敢堅毅,氣勢霸氣|「勇猛的統治者」
en|Charles|查爾斯|m|style|勇敢堅毅|古日耳曼語「自由人」
en|Thomas|湯瑪斯|m|style|珍愛祝福|亞蘭語「雙生子」
en|George|喬治|m|style|自然|希臘語「農夫」
en|Edward|愛德華|m|style|成就|古英語「財富的守護者」
en|Henry|亨利|m|style|成就|「家園的統治者」
en|Arthur|亞瑟|m|style|勇敢堅毅,古風詩意|傳說國王名，常解為「熊」
en|Alice|愛麗絲|f|style|品德|「高貴」
en|Grace|葛瑞絲|f|style|美麗優雅,品德|「優雅、恩典」
en|Charlotte|夏洛特|f|style|勇敢堅毅|Charles 的女性形，「自由人」
en|Amelia|艾蜜莉亞|f|style|勇敢堅毅|常解為「勤勞」
en|Margaret|瑪格麗特|f|style|珍愛祝福|「珍珠」
en|Victoria|維多莉亞|f|style|成就,氣勢霸氣|拉丁語「勝利」
en|Lucy|露西|f|style|光明希望|「光」
en|Rose|蘿絲|f|style|花草|玫瑰
en|Hope|荷普|f|style|光明希望|「希望」
en|Faith|菲絲|f|style|品德|「信念」
en|Joy|喬伊|f|style|快樂|「喜悅」
en|Daisy|黛西|f|style|花草,快樂|雛菊
en|Jasmine|茉莉|f|style|花草|茉莉花
en|Hazel|海瑟爾|f|style|自然|榛樹
en|Ivy|艾薇|f|style|花草,勇敢堅毅|常春藤
en|Holly|荷莉|f|style|花草|冬青
en|Willow|薇洛|f|style|自然|柳樹
en|Autumn|奧騰|f|style|自然|秋天
en|Summer|桑默|f|style|自然,快樂|夏天
en|Stella|史黛拉|f|style|光明希望|拉丁語「星星」
en|Luna|露娜|f|style|自然,清冷神秘|拉丁語「月亮」
en|Skye|絲凱|f|style|自然|蘇格蘭天空島名，音同「天空」
en|Brooke|布魯克|f|style|自然|「小溪」
en|Ruby|露比|f|style|珍愛祝福|紅寶石
en|Jade|潔德|u|style|珍愛祝福|玉石
en|Amber|安柏|f|style|自然,珍愛祝福|琥珀
en|Benjamin|班傑明|m|style|珍愛祝福|希伯來語「右手之子」
en|Samuel|山繆|m|style|珍愛祝福|常解為「神已垂聽」
en|Nathan|奈森|m|style|珍愛祝福|希伯來語「賜予」
en|Isaac|艾薩克|m|style|快樂|希伯來語「笑」
en|Gabriel|加百列|m|style|勇敢堅毅|常解為「神的勇士」
en|Raphael|拉斐爾|m|style|平安健康|「神治癒」
en|Theodore|西奧多|m|style|珍愛祝福|希臘語「神的禮物」
en|Leo|里歐|m|style|勇敢堅毅,氣勢霸氣|拉丁語「獅子」
en|Max|麥克斯|u|style|成就|拉丁語「最偉大」的簡稱
en|Victor|維克多|m|style|成就|「勝利者」
en|Ethan|伊森|m|style|勇敢堅毅|希伯來語「堅定」
en|Dylan|狄倫|u|style|自然|威爾斯神話人物，常連結「大海」
en|Aiden|艾登|m|style|氣勢霸氣|愛爾蘭語「小火焰」
en|Finn|芬恩|m|style|光明希望|愛爾蘭語「白皙、明亮」
en|Ocean|歐遜|u|style|自然|海洋
en|Storm|史東姆|u|style|自然,氣勢霸氣|暴風雨
en|Winter|溫特|u|style|自然,清冷神秘|冬天
en|Haven|海芬|u|style|平安健康|「避風港」
en|Seraphina|瑟拉菲娜|f|style|清冷神秘,古風詩意|源自「熾天使」
en|Persephone|波瑟芬妮|f|style|清冷神秘|希臘神話冥界王后
en|Ophelia|歐菲莉亞|f|style|古風詩意|常解為「幫助」；莎劇悲劇角色
en|Cordelia|寇蒂莉亞|f|style|古風詩意,品德|莎劇《李爾王》忠誠的女兒
en|Lilith|莉莉絲|f|style|清冷神秘,氣勢霸氣|傳說中的暗夜女性
en|Morgana|摩根娜|f|style|清冷神秘|亞瑟王傳說的女巫
en|Nyx|妮克絲|f|style|清冷神秘|希臘夜之女神
en|Selene|瑟琳|f|style|清冷神秘,自然|希臘月亮女神
en|Calliope|卡萊歐佩|f|style|古風詩意|史詩繆思，「美妙的聲音」
en|Thalia|塔莉亞|f|style|快樂|喜劇繆思，「繁盛」
en|Isadora|伊莎朵拉|f|style|珍愛祝福|「女神 Isis 的禮物」
en|Anastasia|安娜塔西亞|f|style|光明希望|希臘語「復活」
en|Beatrice|碧翠絲|f|style|珍愛祝福,古風詩意|常解為「帶來幸福的人」
en|Sylvia|希薇亞|f|style|自然|拉丁語「森林」
en|Octavia|歐塔薇亞|f|style|氣勢霸氣|拉丁語「第八」
en|Rosalind|羅莎琳|f|style|美麗優雅|常連結「美麗的玫瑰」
en|Mara|瑪拉|f|style|清冷神秘|希伯來語「苦」
en|Dolores|桃樂絲|f|style|清冷神秘|西班牙語「悲傷」
en|Nova|諾瓦|f|style|光明希望|「新星」
en|Astra|雅絲翠|f|style|光明希望|「星星」
en|Solace|索莉絲|u|style|平安健康|「慰藉」
en|Reverie|瑞佛莉|f|style|古風詩意|「白日夢」
en|Ember|安珀兒|f|style|氣勢霸氣,清冷神秘|「餘燼」
en|Raven|瑞雯|u|style|清冷神秘|渡鴉
en|Onyx|歐尼克斯|u|style|清冷神秘|黑瑪瑙類寶石
en|Sable|賽博|u|style|清冷神秘|黑貂，也指黑色
en|Lark|拉克|u|style|自然,快樂|雲雀
en|Juniper|朱妮佩|f|style|自然|杜松
en|Briar|布萊爾|u|style|自然,勇敢堅毅|荊棘
en|Marigold|瑪麗歌德|f|style|花草|金盞花
en|Sapphire|薩菲爾|f|style|珍愛祝福|藍寶石
en|Opal|歐珀|f|style|珍愛祝福|蛋白石
en|Vesper|薇絲珀|u|style|清冷神秘|拉丁語「傍晚、晚星」
en|Orion|奧萊恩|m|style|氣勢霸氣,自然|獵戶座
en|Atlas|阿特拉斯|m|style|氣勢霸氣,勇敢堅毅|希臘神話扛天的巨神
en|Evander|伊凡德|m|style|品德|希臘語「好人」
en|Cassius|卡西烏斯|m|style|古風詩意|古羅馬家族名
en|Lucian|路西安|m|style|光明希望|源自拉丁語「光」
en|Dorian|多利安|m|style|古風詩意,清冷神秘|因小說《格雷的畫像》知名
en|Leander|里安德|m|style|勇敢堅毅|希臘語「獅子般的人」
en|Percival|帕西瓦|m|style|古風詩意,勇敢堅毅|亞瑟王傳說騎士
en|Tristan|崔斯坦|m|style|古風詩意|傳說騎士，常連結「憂傷」
en|Gideon|基甸|m|style|勇敢堅毅|聖經勇士名
en|Silas|賽拉斯|m|style|自然|常連結「森林」
en|Caspian|賈斯潘|m|style|自然,氣勢霸氣|裏海
en|Zephyr|澤菲爾|u|style|自然|希臘西風之神
en|Phoenix|菲尼克斯|u|style|氣勢霸氣,光明希望|不死鳥
en|Ash|艾許|u|style|自然,清冷神秘|梣樹；也有「灰燼」之意
jp|大和|やまと Yamato|m|style|氣勢霸氣|日本古稱
jp|陽翔|はると Haruto|m|style|光明希望|陽光與飛翔
jp|樹|いつき Itsuki|u|style|自然|樹木
jp|朝陽|あさひ Asahi|u|style|光明希望|早晨的太陽
jp|颯太|そうた Sōta|m|style|勇敢堅毅|爽朗如風
jp|大輝|だいき Daiki|m|style|光明希望,成就|大放光芒
jp|健太|けんた Kenta|m|style|平安健康|健康壯大
jp|拓海|たくみ Takumi|m|style|勇敢堅毅,自然|開拓大海
jp|海斗|かいと Kaito|m|style|自然|海與星斗
jp|陸|りく Riku|m|style|自然,勇敢堅毅|陸地
jp|律|りつ Ritsu|u|style|品德|規律、旋律
jp|蒼|あおい Aoi|m|style|自然|蒼青色
jp|奏|かなで Kanade|u|style|古風詩意|演奏
jp|直樹|なおき Naoki|m|style|品德|正直如樹
jp|達也|たつや Tatsuya|m|style|成就|通達
jp|誠|まこと Makoto|m|style|品德|真誠
jp|結衣|ゆい Yui|f|style|珍愛祝福|連結
jp|花子|はなこ Hanako|f|style|花草|花
jp|由美|ゆみ Yumi|f|style|美麗優雅|美
jp|明美|あけみ Akemi|f|style|光明希望,美麗優雅|明亮美麗
jp|愛美|まなみ Manami|f|style|珍愛祝福|愛與美
jp|七海|ななみ Nanami|f|style|自然|七片海洋
jp|心春|こはる Koharu|f|style|快樂|心裡的春天
jp|琴音|ことね Kotone|f|style|古風詩意|琴聲
jp|彩花|あやか Ayaka|f|style|花草|彩色的花
jp|千尋|ちひろ Chihiro|u|style|自然|極深極廣
jp|澪|みお Mio|f|style|自然|水路航道
jp|栞|しおり Shiori|f|style|智慧|書籤、指路記號
jp|楓|かえで Kaede|u|style|自然|楓樹
jp|菫|すみれ Sumire|f|style|花草|紫花地丁（堇菜）
jp|茜|あかね Akane|f|style|美麗優雅|茜草色、暗紅
jp|雫|しずく Shizuku|f|style|自然|水滴
jp|遥|はるか Haruka|u|style|自然,光明希望|遙遠
jp|朧|おぼろ Oboro|u|style|清冷神秘|朦朧
jp|霞|かすみ Kasumi|f|style|自然,清冷神秘|霞靄
jp|小夜|さよ Sayo|f|style|清冷神秘,古風詩意|夜晚
jp|刹那|せつな Setsuna|u|style|清冷神秘|一瞬間
jp|零|れい Rei|u|style|清冷神秘|零
jp|響|ひびき Hibiki|u|style|古風詩意|聲響
jp|暁|あかつき Akatsuki|u|style|光明希望,氣勢霸氣|拂曉
jp|迅|じん Jin|m|style|氣勢霸氣|迅速
jp|伊吹|いぶき Ibuki|u|style|自然|氣息
jp|翠|みどり Midori|f|style|自然|翠綠
jp|瑠璃|るり Ruri|f|style|珍愛祝福,清冷神秘|琉璃、青金石
jp|時雨|しぐれ Shigure|u|style|自然,古風詩意|秋冬的陣雨
jp|氷雨|ひさめ Hisame|u|style|清冷神秘|冰冷的雨
jp|吹雪|ふぶき Fubuki|u|style|自然,清冷神秘|暴風雪
jp|白夜|びゃくや Byakuya|m|style|清冷神秘|不暗的夜
jp|椿|つばき Tsubaki|f|style|花草|山茶花
jp|彼方|かなた Kanata|u|style|清冷神秘|遠方
jp|燈|あかり Akari|f|style|光明希望|燈火
jp|鈴音|すずね Suzune|f|style|古風詩意|鈴聲
jp|弓弦|ゆづる Yuzuru|m|style|古風詩意|弓的弦
jp|神楽|かぐら Kagura|u|style|古風詩意,清冷神秘|祭神樂舞
jp|桔梗|ききょう Kikyō|f|style|花草,古風詩意|桔梗花
jp|千鶴|ちづる Chizuru|f|style|珍愛祝福|千隻鶴
jp|雅|みやび Miyabi|u|style|美麗優雅|風雅
jp|凪|なぎ Nagi|u|style|平安健康,自然|風平浪靜
jp|宵|よい Yoi|u|style|清冷神秘|傍晚入夜
jp|司|つかさ Tsukasa|u|style|成就|掌管
jp|巴|ともえ Tomoe|f|style|古風詩意,勇敢堅毅|漩渦紋樣
jp|柊|しゅう Shū|m|style|自然|柊樹
jp|玲央|れお Reo|m|style|氣勢霸氣|常取「獅子 Leo」之音
fr|Marie|瑪麗|f|style|珍愛祝福|法國傳統名
fr|Jeanne|珍妮|f|style|珍愛祝福|「神是仁慈的」
fr|Manon|瑪儂|f|style|珍愛祝福|Marie 的暱稱形式
fr|Inès|伊內絲|f|style|品德|源自 Agnès，「純潔」
fr|Alice|艾莉絲|f|style|品德|「高貴」
fr|Juliette|茱麗葉|f|style|古風詩意|Julie 的暱稱形式
fr|Zoé|佐伊|f|style|平安健康|希臘語「生命」
fr|Margaux|瑪歌|f|style|珍愛祝福|「珍珠」
fr|Amélie|艾蜜莉|f|style|勇敢堅毅|常解為「勤勞」
fr|Océane|歐仙|f|style|自然|「海洋」
fr|Aurore|奧蘿爾|f|style|光明希望|「黎明」
fr|Violette|薇奧蕾特|f|style|花草|紫羅蘭
fr|Noémie|諾艾米|f|style|快樂|希伯來語「愉快」
fr|Victoire|維克圖瓦|f|style|成就|「勝利」
fr|Pierre|皮耶|m|style|勇敢堅毅|「石頭」
fr|Paul|保羅|m|style|品德|拉丁語「小」，引申謙遜
fr|Hugo|雨果|m|style|智慧|古日耳曼語「心智」
fr|Jules|朱爾|m|style|古風詩意|古羅馬家族名
fr|Théo|泰歐|m|style|珍愛祝福|源自希臘語「神」
fr|Antoine|安托萬|m|style|品德|古羅馬家族名
fr|Nicolas|尼古拉|m|style|成就|「人民的勝利」
fr|Alexandre|亞歷山大|m|style|勇敢堅毅|「守護者」
fr|Maxime|馬克西姆|u|style|成就|「最偉大」
fr|Clément|克萊蒙|m|style|品德|「溫和寬厚」
fr|Étienne|艾蒂安|m|style|成就|「冠冕」
fr|Julien|朱利安|m|style|古風詩意|Julius 衍生名
fr|Céleste|瑟蕾斯特|u|style|清冷神秘,美麗優雅|「天上的」
fr|Colombe|可倫布|f|style|平安健康|「鴿子」
fr|Rosalie|羅莎莉|f|style|花草|玫瑰
fr|Capucine|卡普欣|f|style|花草|金蓮花
fr|Églantine|艾格蘭婷|f|style|花草,古風詩意|野薔薇
fr|Garance|嘉蘭絲|f|style|花草|茜草
fr|Ondine|翁汀|f|style|清冷神秘,自然|水之精靈
fr|Mélusine|梅露辛|f|style|清冷神秘|傳說中的水妖仙女
fr|Séraphine|瑟拉菲娜|f|style|清冷神秘|「熾天使」
fr|Blanche|布蘭雪|f|style|清冷神秘|「白色」
fr|Clémence|克蕾蒙絲|f|style|品德|「寬厚」
fr|Constance|康絲坦絲|f|style|勇敢堅毅|「堅定」
fr|Fleur|芙勒|f|style|花草|「花」
fr|Aimée|艾美|f|style|珍愛祝福|「被愛的」
fr|Éléonore|艾蕾諾爾|f|style|古風詩意|中世紀王后常用名
fr|Geneviève|珍薇耶芙|f|style|古風詩意|巴黎主保聖女名
fr|Aurélien|奧雷利安|m|style|光明希望|源自拉丁語「金色」
fr|Florian|弗洛里安|m|style|花草|源自「花」
fr|Sylvain|席爾凡|m|style|自然|「森林」
fr|Gaspard|加斯帕|m|style|古風詩意|常解為「司庫」
fr|Balthazar|巴爾塔札|m|style|氣勢霸氣|傳說東方三賢士之一
fr|Lancelot|蘭斯洛|m|style|古風詩意,勇敢堅毅|圓桌騎士
fr|Lucien|呂西安|m|style|光明希望|源自「光」
fr|Valentin|瓦倫丁|m|style|勇敢堅毅|拉丁語「強健」
fr|Ange|安傑|m|style|清冷神秘|「天使」
fr|Rémi|雷米|m|style|勇敢堅毅|拉丁語「划槳者」
ru|Мария|Mariya 瑪麗亞|f|style|珍愛祝福|俄國傳統名
ru|Екатерина|Ekaterina 葉卡捷琳娜|f|style|品德|常解為「純潔」
ru|Ольга|Olga 奧爾加|f|style|品德|北歐語源「神聖」
ru|Татьяна|Tatyana 塔季揚娜|f|style|古風詩意|因普希金作品女主角知名
ru|Наталья|Natalya 娜塔莉亞|f|style|珍愛祝福|與「誕生日」相關
ru|Елена|Elena 葉蓮娜|f|style|光明希望|常解為「光」
ru|Ирина|Irina 伊琳娜|f|style|平安健康|希臘語「和平」
ru|Светлана|Svetlana 斯維特蘭娜|f|style|光明希望|「光明」
ru|Людмила|Lyudmila 柳德米拉|f|style|珍愛祝福|「受人們喜愛」
ru|Анастасия|Anastasiya 阿納斯塔西婭|f|style|光明希望|「復活」
ru|Виктория|Viktoriya 維多利亞|f|style|成就|「勝利」
ru|Лилия|Liliya 莉莉婭|f|style|花草|百合
ru|Зоя|Zoya 卓雅|f|style|平安健康|「生命」
ru|Иван|Ivan 伊凡|m|style|珍愛祝福|「神是仁慈的」
ru|Андрей|Andrey 安德烈|m|style|勇敢堅毅|「勇敢、男子氣概」
ru|Алексей|Aleksey 阿列克謝|m|style|勇敢堅毅|「保護者」
ru|Михаил|Mikhail 米哈伊爾|m|style|勇敢堅毅|「誰能像神」
ru|Павел|Pavel 帕維爾|m|style|品德|「小」，引申謙遜
ru|Пётр|Pyotr 彼得|m|style|勇敢堅毅|「石頭」
ru|Олег|Oleg 奧列格|m|style|品德|北歐語源「神聖」
ru|Юрий|Yuriy 尤里|m|style|自然|George 的俄語形式，「農夫」
ru|Фёдор|Fyodor 費奧多爾|m|style|珍愛祝福|「神的禮物」
ru|Константин|Konstantin 康斯坦丁|m|style|勇敢堅毅|「堅定」
ru|Лев|Lev 列夫|m|style|氣勢霸氣|「獅子」
ru|Роман|Roman 羅曼|m|style|古風詩意|「羅馬人」
ru|Виктор|Viktor 維克多|m|style|成就|「勝利者」
ru|Василиса|Vasilisa 瓦西麗莎|f|style|古風詩意,氣勢霸氣|「女王」；童話常見女主角
ru|Мирослава|Miroslava 米羅斯拉娃|f|style|平安健康,成就|「和平」加「榮耀」
ru|Злата|Zlata 茲拉塔|f|style|珍愛祝福|「黃金」
ru|Снежана|Snezhana 斯涅扎娜|f|style|清冷神秘,自然|與「雪」相關
ru|Заряна|Zaryana 札里亞娜|f|style|光明希望|與「朝霞」相關
ru|Агата|Agata 阿加塔|f|style|品德|希臘語「善良」
ru|Ярослава|Yaroslava 雅羅斯拉娃|f|style|氣勢霸氣|「熾烈」加「榮耀」
ru|Ярослав|Yaroslav 雅羅斯拉夫|m|style|氣勢霸氣|「熾烈」加「榮耀」
ru|Святослав|Svyatoslav 斯維亞托斯拉夫|m|style|氣勢霸氣|「神聖」加「榮耀」
ru|Всеволод|Vsevolod 弗謝沃洛德|m|style|氣勢霸氣|「統御一切」
ru|Ростислав|Rostislav 羅斯季斯拉夫|m|style|成就|「榮耀增長」
ru|Мстислав|Mstislav 姆斯季斯拉夫|m|style|氣勢霸氣,清冷神秘|「復仇」加「榮耀」
ru|Мирон|Miron 米龍|m|style|平安健康|常連結「和平」或香料「沒藥」
ru|Тимофей|Timofey 季莫費|m|style|品德|「敬神」
ru|Руслан|Ruslan 魯斯蘭|m|style|勇敢堅毅,古風詩意|因普希金長詩知名
zh|墨淵||m|style|清冷神秘,氣勢霸氣|墨色深淵，沉默而深不可測
zh|夜闌||u|style|清冷神秘,古風詩意|夜將盡的時分
zh|霜華||f|style|清冷神秘,美麗優雅|霜的光彩
zh|雲棲||u|style|自然,古風詩意|棲身雲間
zh|洛璃||f|style|美麗優雅,古風詩意|洛水般古雅，琉璃般剔透
zh|清歡||u|style|快樂,古風詩意|清淡而真實的歡喜
zh|疏影||f|classic|花草,古風詩意|出自林逋詠梅詩「疏影橫斜水清淺」
zh|驚鴻||u|classic|美麗優雅,氣勢霸氣|取自《洛神賦》「翩若驚鴻」
zh|扶搖||u|classic|氣勢霸氣,古風詩意|出自《莊子》「摶扶搖而上者九萬里」
zh|懷瑾||u|classic|品德|出自《楚辭》「懷瑾握瑜兮」
zh|如晦||m|classic|清冷神秘,勇敢堅毅|出自《詩經》「風雨如晦」
zh|望舒||u|classic|清冷神秘,古風詩意|《楚辭》中為月亮駕車的神
zh|青鸞||f|style|古風詩意,珍愛祝福|傳說中的青色神鳥
zh|燼寒||m|style|清冷神秘|餘燼與寒意，適合經歷滄桑的角色
zh|凌霄||u|style|氣勢霸氣,花草|直上雲霄，也是花名
zh|折梅||u|style|花草,古風詩意|折梅寄思念
zh|聽瀾||u|style|自然,古風詩意|靜聽波濤
zh|知微||u|style|智慧|從細微處看清事理
zh|長庚||m|style|光明希望,古風詩意|傍晚西方天空的金星
zh|青蘅||f|style|花草,清冷神秘|青色香草
zh|暮雪||f|style|清冷神秘,自然|傍晚的雪
zh|寒江||m|style|清冷神秘,古風詩意|寒冷的江面
zh|星回||u|style|光明希望,古風詩意|星辰運轉回返
zh|歸晚||u|style|古風詩意|晚歸，有等待的故事感
zh|玄霄||m|style|清冷神秘,氣勢霸氣|深黑高遠的天空
zh|朝歌||u|style|古風詩意,氣勢霸氣|古都城名，也像清晨的歌
de|Paul|保羅|m|style|品德|拉丁語「小」，引申謙遜
de|Emil|艾米爾|m|style|勇敢堅毅|常解為「勤奮」
de|Anna|安娜|f|style|珍愛祝福|「恩典」
es|Mateo|馬特奧|m|style|珍愛祝福|「神的禮物」
es|Pablo|巴勃羅|m|style|品德|拉丁語「小」，引申謙遜
it|Marco|馬可|m|style|勇敢堅毅|源自羅馬戰神 Mars
it|Luca|盧卡|m|style|光明希望|常連結「光」
zh|采薇||f|classic|花草,古風詩意|出自《詩經》「采薇采薇」，清新堅韌
zh|蒹葭||f|classic|自然,古風詩意|出自《詩經》「蒹葭蒼蒼」
zh|伊人||f|classic|美麗優雅,古風詩意|出自《詩經》「所謂伊人，在水一方」
zh|舜華||f|classic|花草,美麗優雅|出自《詩經》「顏如舜華」，容貌如木槿花
zh|舜英||f|classic|花草,美麗優雅|出自《詩經》「顏如舜英」
zh|灼華||f|classic|花草,美麗優雅|出自《詩經》「桃之夭夭，灼灼其華」
zh|蓁蓁||f|classic|花草,自然|出自《詩經》「其葉蓁蓁」，枝葉茂盛
zh|婉清||f|classic|美麗優雅,品德|取自《詩經》「清揚婉兮」
zh|美清||f|classic|美麗優雅|取自《詩經》「猗嗟名兮，美目清兮」
zh|窈窕||f|classic|美麗優雅,古風詩意|出自《詩經》「窈窕淑女」
zh|琴瑟||u|classic|珍愛祝福,古風詩意|出自《詩經》「琴瑟友之」
zh|瓊琚||u|classic|珍愛祝福,古風詩意|出自《詩經》「報之以瓊琚」
zh|瓊瑤||f|classic|珍愛祝福,美麗優雅|出自《詩經》「報之以瓊瑤」
zh|佩玖||u|classic|珍愛祝福|出自《詩經》「貽我佩玖」
zh|如琢||u|classic|品德,智慧|出自《詩經》「如琢如磨」，不斷修養
zh|如磨||u|classic|品德,智慧|出自《詩經》「如切如磋，如琢如磨」
zh|瑟僩||m|classic|品德|出自《詩經》「瑟兮僩兮」，莊嚴威武
zh|斐然||u|classic|智慧,成就|形容文采或成績顯著；《詩經》有「有匪君子」
zh|清如||u|classic|品德,美麗優雅|清澈如水之意
zh|鶴鳴||m|classic|品德,古風詩意|出自《詩經》「鶴鳴于九皋」，賢者聲名遠播
zh|鳴鸞||u|classic|珍愛祝福,古風詩意|鸞鈴和鳴
zh|鹿鳴||u|classic|快樂,古風詩意|出自《詩經》「呦呦鹿鳴」
zh|嘉樂||u|classic|快樂,品德|出自《詩經》「嘉樂君子」
zh|燕婉||f|classic|美麗優雅,快樂|出自《詩經》「燕婉之求」，安詳和順
zh|昭明||u|classic|光明希望,成就|出自《詩經》「昭明有融」
zh|景行||m|classic|品德,勇敢堅毅|出自《詩經》「高山仰止，景行行止」
zh|高岡||m|classic|氣勢霸氣,自然|出自《詩經》「陟彼高岡」
zh|鳳鳴||u|classic|成就,氣勢霸氣|出自《詩經》「鳳皇鳴矣，于彼高岡」
zh|梧生||m|classic|自然,古風詩意|取自《詩經》「梧桐生矣，于彼朝陽」
zh|朝陽||u|classic|光明希望|出自《詩經》「于彼朝陽」
zh|永懷||u|classic|珍愛祝福|出自《詩經》「維以不永懷」
zh|思無邪||u|classic|品德,古風詩意|《論語》引《詩》「思無邪」，心思純正
zh|德音||f|classic|品德,美麗優雅|出自《詩經》「德音孔昭」
zh|柔嘉||f|classic|品德,美麗優雅|出自《詩經》「柔嘉維則」
zh|明哲||m|classic|智慧|出自《詩經》「既明且哲」
zh|敬止||m|classic|品德|出自《詩經》「於緝熙敬止」
zh|緝熙||u|classic|光明希望|出自《詩經》「於緝熙敬止」，光明
zh|穆清||u|classic|品德,清冷神秘|出自《詩經》「穆如清風」
zh|清風||u|classic|品德,自然|出自《詩經》「穆如清風」
zh|靜好||f|classic|平安健康,美麗優雅|出自《詩經》「琴瑟在御，莫不靜好」
zh|如茵||f|classic|自然,美麗優雅|綠草如茵
zh|子佩||u|classic|古風詩意,智慧|出自《詩經》「青青子佩」
zh|悠悠||u|classic|自然,古風詩意|出自《詩經》「悠悠我心」
zh|蘭澤||u|classic|花草,自然|取自《古詩十九首》「蘭澤多芳草」
zh|皎皎||f|classic|光明希望,清冷神秘|出自《古詩十九首》「皎皎河漢女」
zh|盈盈||f|classic|美麗優雅|出自《古詩十九首》「盈盈一水間」
zh|正則||m|classic|品德,古風詩意|《離騷》「名余曰正則兮」
zh|靈均||m|classic|智慧,古風詩意|《離騷》「字余曰靈均」
zh|內美||u|classic|品德|出自《離騷》「紛吾既有此內美兮」
zh|秋蘭||f|classic|花草,古風詩意|出自《離騷》「紉秋蘭以為佩」
zh|木蘭||f|classic|勇敢堅毅,花草|出自《離騷》「朝搴阰之木蘭兮」；也是代父從軍的女子名
zh|芳菲||f|classic|花草,美麗優雅|出自《離騷》常見意象，花草芬芳
zh|若英||f|classic|花草,古風詩意|出自《九歌》「華采衣兮若英」
zh|連蜷||u|classic|古風詩意,清冷神秘|出自《九歌》「靈連蜷兮既留」
zh|杜若||f|classic|花草,清冷神秘|《九歌》中的香草
zh|辛夷||u|classic|花草,古風詩意|《九歌》中的香木
zh|蘭旌||u|classic|古風詩意|出自《九歌》「蓀橈兮蘭旌」
zh|雲中||u|classic|自然,清冷神秘|取自《九歌・雲中君》
zh|東君||m|classic|光明希望,氣勢霸氣|《九歌》中的日神
zh|少司||u|classic|清冷神秘|取自《九歌・少司命》
zh|青雲||m|classic|成就,氣勢霸氣|出自《滕王閣序》「不墜青雲之志」
zh|秋水||f|classic|自然,美麗優雅|出自《滕王閣序》「秋水共長天一色」
zh|長天||m|classic|自然,氣勢霸氣|出自《滕王閣序》「秋水共長天一色」
zh|落霞||f|classic|自然,美麗優雅|出自《滕王閣序》「落霞與孤鶩齊飛」
zh|滄海||m|classic|自然,氣勢霸氣|出自曹操《觀滄海》
zh|星漢||u|classic|自然,氣勢霸氣|出自《觀滄海》「星漢燦爛」
zh|子寧||u|classic|平安健康,古風詩意|取自《詩經》「子寧不嗣音」
zh|暗香||f|classic|花草,清冷神秘|出自林逋詠梅「暗香浮動月黃昏」
zh|聽雨||u|classic|自然,古風詩意|常見詩詞意象
zh|流螢||f|classic|自然,光明希望|出自杜牧《秋夕》「輕羅小扇撲流螢」
zh|無雙||u|classic|氣勢霸氣,成就|成語「天下無雙」
zh|遊龍||m|classic|氣勢霸氣|出自《洛神賦》「婉若遊龍」
zh|輕雲||f|classic|自然,美麗優雅|出自《洛神賦》「若輕雲之蔽月」
zh|流風||u|classic|自然,古風詩意|出自《洛神賦》「若流風之迴雪」
zh|回雪||f|classic|自然,清冷神秘|出自《洛神賦》「若流風之迴雪」
zh|明月||u|classic|自然,光明希望|詩詞中最常見的意象之一
zh|清輝||u|classic|光明希望,清冷神秘|月光清亮
zh|羲和||u|classic|光明希望,氣勢霸氣|神話中駕日車的神
zh|扶光||u|classic|光明希望,古風詩意|日光的雅稱
zh|青女||f|classic|清冷神秘,自然|神話中掌霜雪的女神
zh|素娥||f|classic|清冷神秘,美麗優雅|月中仙子別稱
zh|玉衡||u|classic|智慧,古風詩意|北斗第五星
zh|天樞||m|classic|氣勢霸氣,智慧|北斗第一星
zh|瑤光||f|classic|光明希望,清冷神秘|北斗第七星
zh|開陽||m|classic|光明希望|北斗第六星
zh|天璇||f|classic|清冷神秘|北斗第二星
zh|啟明||m|classic|光明希望|清晨的金星
zh|君則||m|style|品德,成就|可作榜樣的君子
zh|臨淵||m|style|智慧,清冷神秘|取意「臨淵羨魚」，沉靜深思
zh|照晚||u|style|光明希望,清冷神秘|照亮傍晚
zh|昭寧||u|style|光明希望,平安健康|明亮安寧
zh|懷瑜||u|style|品德,珍愛祝福|懷抱美德
zh|握瑾||u|style|品德,珍愛祝福|取自「懷瑾握瑜」
zh|星河||u|style|自然,美麗優雅|銀河
zh|星闌||u|style|清冷神秘,古風詩意|夜將盡、星漸稀
zh|晚棠||f|style|花草,古風詩意|遲開的海棠
zh|南梔||f|style|花草|南方的梔子花
zh|青黛||f|style|美麗優雅,古風詩意|畫眉的青黑色
zh|素問||f|style|智慧,古風詩意|取自古醫書《素問》
zh|清越||u|style|品德,古風詩意|聲音清亮
zh|霜降||u|style|清冷神秘,自然|二十四節氣之一
zh|白露||f|style|自然,清冷神秘|二十四節氣之一
zh|驚蟄||m|style|勇敢堅毅,自然|二十四節氣之一，萬物甦醒
zh|清明||u|style|光明希望,品德|節氣名，清澈明朗
zh|小滿||f|style|快樂,平安健康|節氣名，知足
zh|芒種||m|style|勇敢堅毅,自然|節氣名，勤勉耕耘
zh|立夏||u|style|自然,光明希望|節氣名
zh|逾明||m|style|光明希望|越來越明亮
zh|不言||u|style|清冷神秘,品德|取自「桃李不言」
zh|無咎||m|style|平安健康,古風詩意|《易經》常見語，沒有災禍
zh|既濟||m|style|成就,古風詩意|《易經》卦名，事已成
zh|元亨||m|style|成就|《易經》「元亨利貞」
zh|利貞||u|style|成就,品德|《易經》「元亨利貞」
zh|含章||u|style|智慧,品德|《易經》「含章可貞」
zh|厚載||m|style|品德,氣勢霸氣|《易經》「君子以厚德載物」
zh|自強||m|style|勇敢堅毅|《易經》「君子以自強不息」
zh|見龍||m|style|氣勢霸氣|《易經》「見龍在田」
zh|鳴謙||m|style|品德|《易經》謙卦「鳴謙」
zh|未央||f|style|平安健康,古風詩意|未盡、長久
zh|長樂||u|style|快樂,古風詩意|長久快樂
zh|長安||u|style|平安健康|長久平安
zh|照夜||u|style|光明希望,清冷神秘|照亮黑夜
zh|燼雪||u|style|清冷神秘,氣勢霸氣|餘燼與白雪
zh|霜寒||m|style|清冷神秘,氣勢霸氣|冷冽鋒利
zh|寒川||m|style|清冷神秘,自然|寒冷的河流
zh|墨白||m|style|清冷神秘,古風詩意|黑與白
zh|硯秋||u|style|智慧,古風詩意|硯台與秋意
zh|雲深||u|style|清冷神秘,自然|雲霧深處
zh|不渝||u|style|品德,勇敢堅毅|始終不變
zh|辭樹||u|style|清冷神秘,古風詩意|花落離枝
zh|扶蘇||m|style|花草,古風詩意|枝葉茂盛的樹
zh|折枝||f|style|花草,古風詩意|折下花枝
zh|觀瀾||m|style|智慧,自然|《孟子》「必觀其瀾」
zh|江離||f|style|花草,清冷神秘|《離騷》中的香草
zh|重華||m|style|氣勢霸氣,古風詩意|舜帝之名號
zh|九歌||u|style|古風詩意|《楚辭》篇名
zh|雲岫||u|style|自然,清冷神秘|雲霧繚繞的山峰
zh|煙嵐||f|style|自然,清冷神秘|山間霧氣
zh|司晨||m|style|光明希望|掌管清晨
zh|燃犀||m|style|智慧,清冷神秘|典故「燃犀」，洞察幽微
zh|朝暮||u|style|珍愛祝福,古風詩意|早晚相伴
zh|念安||u|style|平安健康,珍愛祝福|心念平安
zh|歲寧||u|style|平安健康|歲歲安寧
zh|時雨||u|style|自然,珍愛祝福|及時之雨
zh|星野||u|style|自然|星空下的原野
zh|知秋||u|style|智慧,自然|一葉知秋
zh|南喬||u|style|自然,古風詩意|《詩經》「南有喬木」
zh|西洲||u|style|古風詩意,自然|取自南朝樂府《西洲曲》
zh|南枝||f|style|花草,古風詩意|向南的花枝
zh|青梧||u|style|自然,古風詩意|青翠的梧桐
zh|寒酥||f|style|清冷神秘,自然|雪的雅稱
zh|玉塵||f|style|清冷神秘,古風詩意|雪的雅稱
zh|嬋娟||f|style|美麗優雅,古風詩意|月亮的雅稱
zh|冰輪||u|style|清冷神秘|月亮的雅稱
zh|金烏||m|style|光明希望,氣勢霸氣|太陽的別稱
zh|風眠||u|style|自然,清冷神秘|在風中入眠
zh|鶴歸||m|style|清冷神秘,古風詩意|仙鶴歸來
zh|孤鴻||m|style|清冷神秘|離群的大雁
zh|蕭瑟||u|style|清冷神秘|秋風聲
zh|破軍||m|style|氣勢霸氣|星名
zh|貪狼||m|style|氣勢霸氣,清冷神秘|星名
zh|七殺||u|style|氣勢霸氣,清冷神秘|星名（適合虛構角色）
zh|紫微||m|style|氣勢霸氣,成就|星名
zh|天璣||u|style|智慧,清冷神秘|北斗第三星
zh|承影||m|style|清冷神秘,氣勢霸氣|傳說中的古劍
zh|含光||u|style|光明希望,清冷神秘|傳說中的古劍
zh|龍淵||m|style|氣勢霸氣|傳說中的古劍
zh|太阿||m|style|氣勢霸氣|傳說中的古劍
zh|赤霄||m|style|氣勢霸氣|傳說中的古劍
zh|湛盧||m|style|氣勢霸氣,清冷神秘|傳說中的古劍
zh|純鈞||m|style|氣勢霸氣|傳說中的古劍
zh|巨闕||m|style|氣勢霸氣|傳說中的古劍
zh|莫邪||f|style|氣勢霸氣,勇敢堅毅|古代鑄劍師之名、劍名
zh|干將||m|style|氣勢霸氣,勇敢堅毅|古代鑄劍師之名、劍名
zh|焦尾||u|style|古風詩意|古琴名
zh|綠綺||f|style|古風詩意,美麗優雅|古琴名
zh|繞梁||u|style|古風詩意|古琴名，餘音繞梁
zh|號鐘||m|style|氣勢霸氣,古風詩意|古琴名
tw|美惠||f|50,60|品德|民國40–50年代常見
tw|美麗||f|50|美麗優雅|民國40年代常見
tw|秀琴||f|old,50|美麗優雅,古風詩意|早期常見
tw|秀美||f|old,50,60|美麗優雅|早期常見
tw|美玉||f|old,50|珍愛祝福|早期常見
tw|玉蘭||f|old,50|花草|早期常見
tw|月娥||f|old|美麗優雅|早期常見
tw|阿滿||f|old|快樂|早期常見乳名
tw|春嬌||f|old,50|美麗優雅|早期常見
tw|麗卿||f|50,60|美麗優雅|民國40–50年代常見
tw|淑貞||f|50,60|品德|民國40–50年代常見
tw|淑美||f|50,60|品德,美麗優雅|民國40–50年代常見
tw|淑華||f|60,70|品德|民國50–60年代常見
tw|淑玲||f|60,70|品德|民國50–60年代常見
tw|淑慧||f|60,70|品德,智慧|民國50–60年代常見
tw|美鳳||f|50,60|美麗優雅|民國40–50年代常見
tw|素貞||f|50|品德|早期常見
tw|素珍||f|old,50|珍愛祝福|早期常見
tw|美珠||f|50,60|珍愛祝福|民國40–50年代常見
tw|雅玲||f|60,70|美麗優雅|民國50–60年代常見
tw|慧玲||f|60,70|智慧|民國50–60年代常見
tw|惠雯||f|70|品德|民國60年代常見
tw|佩君||f|70|品德|民國60年代常見
tw|佩珊||f|70,80|美麗優雅|民國60–70年代常見
tw|怡芬||f|70|快樂|民國60年代常見
tw|靜怡||f|70,80|平安健康,快樂|民國60–70年代常見
tw|欣怡||f|80|快樂|民國70年代熱門
tw|雅筑||f|80,90|美麗優雅|民國70–80年代常見
tw|郁婷||f|80|美麗優雅|民國70年代常見
tw|詩婷||f|80|智慧,美麗優雅|民國70年代常見
tw|佳穎||f|80,90|智慧|民國70年代常見
tw|鈺婷||f|80|珍愛祝福|民國70年代常見
tw|筱涵||f|80,90|智慧|民國70–80年代常見
tw|宜庭||f|90|美麗優雅|民國80年代常見
tw|思妤||f|90|智慧,美麗優雅|民國80年代常見
tw|雨萱||f|90|花草,自然|民國80年代常見
tw|子萱||f|90,00|花草|民國80–90年代熱門
tw|思穎||f|90|智慧|民國80年代常見
tw|姿妤||f|90|美麗優雅|民國80年代常見
tw|品妤||f|00,10|品德,美麗優雅|民國90年代起熱門
tw|羽彤||f|00|快樂|民國90年代常見
tw|語彤||f|00|智慧|民國90年代常見
tw|芯語||f|00,10|智慧|民國90年代起常見
tw|禹彤||f|10|快樂|民國100年後常見
tw|苡晴||f|10|光明希望|民國100年後常見
tw|詠萱||f|10|快樂,花草|民國100年後常見
tw|宥蓁||f|10|自然|民國100年後常見
tw|芯瑜||f|10|珍愛祝福|民國100年後常見
tw|苡安||f|10|平安健康|民國100年後常見
tw|品蓁||f|10|品德,自然|民國100年後常見
tw|語安||f|10|平安健康|民國100年後常見
tw|清水||m|old|品德|早期常見
tw|添財||m|old|成就|早期常見
tw|建國||m|50|成就|民國40年代常見
tw|國雄||m|50|勇敢堅毅|民國40年代常見
tw|明雄||m|50,60|光明希望|民國40–50年代常見
tw|志雄||m|50,60|勇敢堅毅|民國40–50年代常見
tw|文祥||m|50,60|珍愛祝福|民國40–50年代常見
tw|俊宏||m|60,70|成就|民國50–60年代常見
tw|建志||m|60,70|勇敢堅毅|民國50–60年代常見
tw|文彬||m|60|智慧|民國50年代常見
tw|俊傑||m|60,70|成就|民國50–60年代常見
tw|家銘||m|70|珍愛祝福|民國60年代常見
tw|信宏||m|70|品德|民國60年代常見
tw|彥廷||m|80|智慧|民國70年代常見
tw|柏翰||m|80,90|智慧|民國70–80年代熱門
tw|宗翰||m|70,80|智慧|民國60–70年代常見
tw|家瑋||m|80|珍愛祝福|民國70年代常見
tw|宇軒||m|90|氣勢霸氣|民國80年代熱門
tw|宥翔||m|00,10|成就|民國90年代起常見
tw|柏宇||m|90,00|氣勢霸氣|民國80–90年代常見
tw|秉諺||m|00|品德|民國90年代常見
tw|宸睿||m|10|智慧|民國100年後常見
tw|睿恩||m|10|智慧,珍愛祝福|民國100年後常見
tw|宇恩||m|10|珍愛祝福|民國100年後常見
tw|芮安||f|10|平安健康|民國100年後常見
cn|建華||m|50,60|成就|中國大陸中期常見
cn|建軍||m|50,60|勇敢堅毅|中國大陸中期常見
cn|衛東||m|60|勇敢堅毅|中國大陸1960年代常見
cn|紅梅||f|60,70|花草,勇敢堅毅|中國大陸常見
cn|秀蘭||f|old,50|花草|中國大陸早期常見
cn|桂英||f|old,50|花草|中國大陸早期常見
cn|玉珍||f|old,50|珍愛祝福|中國大陸早期常見
cn|志強||m|60,70,80|勇敢堅毅|中國大陸常見
cn|曉明||m|70,80|光明希望,智慧|中國大陸常見
cn|曉紅||f|60,70|光明希望|中國大陸常見
cn|麗娟||f|60,70|美麗優雅|中國大陸常見
cn|海燕||f|60,70|自然,勇敢堅毅|中國大陸常見
cn|曉燕||f|70,80|自然|中國大陸常見
cn|偉||m|60,70,80,90|成就|中國大陸常見單名
cn|磊||m|70,80,90|勇敢堅毅|中國大陸常見單名
cn|勇||m|60,70,80|勇敢堅毅|中國大陸常見單名
cn|芳||f|60,70,80|花草|中國大陸常見單名
cn|娜||f|70,80|美麗優雅|中國大陸常見單名
cn|靜||f|70,80,90|平安健康|中國大陸常見單名
cn|敏||f|60,70,80|智慧|中國大陸常見單名
cn|婷婷||f|80,90|美麗優雅|中國大陸常見
cn|佳琪||f|80,90|珍愛祝福|中國大陸常見
cn|浩然||m|90,00|勇敢堅毅,品德|中國大陸常見
cn|子軒||m|00,10|氣勢霸氣|中國大陸熱門
cn|梓涵||f|00,10|智慧|中國大陸熱門
cn|梓萱||f|00,10|花草|中國大陸熱門
cn|欣妍||f|00,10|快樂,美麗優雅|中國大陸熱門
cn|雨桐||f|00,10|自然|中國大陸熱門
cn|浩宇||m|00,10|氣勢霸氣|中國大陸熱門
cn|沐宸||m|10|自然,氣勢霸氣|中國大陸熱門
cn|一諾||u|10|品德|中國大陸熱門
cn|依諾||f|10|品德|中國大陸熱門
cn|奕辰||m|10|成就|中國大陸熱門
cn|沐陽||m|10|自然,光明希望|中國大陸熱門
cn|若汐||f|10|自然,美麗優雅|中國大陸熱門
cn|詩涵||f|00,10|智慧|中國大陸常見
cn|雅琴||f|60,70|美麗優雅|中國大陸常見
cn|國慶||m|50,60|快樂|中國大陸常見
cn|春梅||f|50,60|花草|中國大陸常見
cn|雪梅||f|60,70|花草,清冷神秘|中國大陸常見
cn|子涵||u|00,10|智慧|中國大陸熱門
hk|志明||m|60,70,80|光明希望|香港常見
hk|嘉欣||f|80,90|快樂,品德|香港常見
hk|詠詩||f|80,90|智慧|香港常見
hk|穎欣||f|80,90|智慧,快樂|香港常見
hk|嘉儀||f|70,80|美麗優雅|香港常見
hk|美儀||f|60,70|美麗優雅|香港常見
hk|美玲||f|60,70|美麗優雅|香港常見
hk|家豪||m|80,90|勇敢堅毅|香港常見
hk|俊傑||m|70,80|成就|香港常見
hk|偉文||m|60,70|智慧,成就|香港常見
hk|家明||m|70,80|光明希望|香港常見
hk|浩然||m|90,00|品德|香港常見
hk|梓軒||m|00,10|氣勢霸氣|香港熱門
hk|梓晴||f|00,10|光明希望|香港熱門
hk|樂兒||f|00,10|快樂|香港常見
hk|芷晴||f|90,00|花草,光明希望|香港常見
hk|詩詠||f|90|智慧|香港常見
hk|卓琳||f|00|成就,珍愛祝福|香港常見
hk|俊熙||m|00,10|光明希望|香港常見
hk|子朗||m|00|光明希望|香港常見
hk|浩賢||m|90|品德|香港常見
hk|嘉豪||m|80,90|勇敢堅毅|香港常見
hk|凱琳||f|90|快樂|香港常見
hk|寶珠||f|old,50|珍愛祝福|香港早期常見
hk|麗珍||f|50,60|美麗優雅|香港早期常見
jp|清|きよし Kiyoshi|m|old|品德|常見的日本名字寫法
jp|茂|しげる Shigeru|m|old,50|自然|草木茂盛
jp|実|みのる Minoru|m|old,50|成就|結實收穫
jp|勇|いさむ Isamu|m|old,50|勇敢堅毅|勇敢
jp|博|ひろし Hiroshi|m|old,50,60|智慧|廣博
jp|隆|たかし Takashi|m|50,60|成就|興隆
jp|修|おさむ Osamu|m|old,50|智慧,品德|修養
jp|稔|みのる Minoru|m|old|成就|穀物成熟
jp|弘|ひろし Hiroshi|m|old,50|成就|寬廣
jp|豊|ゆたか Yutaka|m|old,50|成就|豐足
jp|進|すすむ Susumu|m|old,50|勇敢堅毅|前進
jp|勝|まさる Masaru|m|old|勇敢堅毅,成就|勝利
jp|幸子|さちこ Sachiko|f|old,50|快樂,珍愛祝福|「幸」幸福
jp|節子|せつこ Setsuko|f|old|品德|節操
jp|文子|ふみこ Fumiko|f|old|智慧|文采
jp|芳子|よしこ Yoshiko|f|old|花草,美麗優雅|芬芳
jp|千代子|ちよこ Chiyoko|f|old|平安健康|「千代」長久
jp|恵子|けいこ Keiko|f|50|智慧,珍愛祝福|恩惠、聰慧
jp|洋子|ようこ Yōko|f|50|自然|海洋
jp|京子|きょうこ Kyōko|f|50|美麗優雅|京城
jp|裕子|ゆうこ Yūko|f|60|成就|寬裕
jp|由美子|ゆみこ Yumiko|f|60|美麗優雅|常見的日本名字寫法
jp|直美|なおみ Naomi|f|70|品德,美麗優雅|正直美好
jp|智子|ともこ Tomoko|f|60,70|智慧|智慧
jp|陽子|ようこ Yōko|f|70|光明希望|陽光
jp|浩二|こうじ Kōji|m|60|成就|廣大
jp|健一|けんいち Ken'ichi|m|60,70|平安健康|健康
jp|大介|だいすけ Daisuke|m|70,80|成就|常見的日本名字寫法
jp|哲也|てつや Tetsuya|m|60,70|智慧|明哲
jp|和也|かずや Kazuya|m|70,80|平安健康|和睦
jp|亮|りょう Ryō|m|70,80|光明希望|明亮
jp|拓也|たくや Takuya|m|70,80|勇敢堅毅|開拓
jp|大樹|だいき Daiki|m|80,90|自然,成就|大樹
jp|大翔|ひろと Hiroto|m|00,10|成就|大展翅膀
jp|悠真|ゆうま Yūma|m|00,10|平安健康,品德|從容真誠
jp|颯真|そうま Sōma|m|10|勇敢堅毅|颯爽真誠
jp|結翔|ゆいと Yuito|m|10|珍愛祝福,成就|連結與飛翔
jp|暖|はる Haru|u|10|光明希望,快樂|溫暖
jp|麻衣|まい Mai|f|80|美麗優雅|常見的日本名字寫法
jp|舞|まい Mai|f|80|美麗優雅,快樂|舞蹈
jp|美月|みづき Mizuki|f|90,00|美麗優雅,清冷神秘|美麗的月亮
jp|優花|ゆうか Yūka|f|90,00|花草,品德|溫柔的花
jp|結愛|ゆあ Yua|f|00,10|珍愛祝福|連結愛
jp|結菜|ゆいな Yuina|f|10|珍愛祝福,花草|常見的日本名字寫法
jp|芽依|めい Mei|f|10|花草|嫩芽
jp|咲良|さくら Sakura|f|10|花草,快樂|美好地綻放
jp|莉子|りこ Riko|f|00,10|花草|茉莉
jp|真央|まお Mao|f|90|品德|正中、真誠
jp|碧|あおい Aoi|u|10|自然,清冷神秘|碧綠
jp|翼|つばさ Tsubasa|u|90|成就,勇敢堅毅|翅膀
jp|光|ひかる Hikaru|u|style|光明希望|光芒
jp|薫|かおる Kaoru|u|style|花草,古風詩意|香氣
jp|忍|しのぶ Shinobu|u|style|勇敢堅毅,清冷神秘|忍耐
jp|葉月|はづき Hazuki|f|style|自然,古風詩意|八月的古名
jp|弥生|やよい Yayoi|f|old,style|花草,古風詩意|三月的古名
jp|皐月|さつき Satsuki|f|style|花草,古風詩意|五月的古名
jp|睦月|むつき Mutsuki|u|style|珍愛祝福,古風詩意|一月的古名
jp|卯月|うづき Uzuki|f|style|花草,古風詩意|四月的古名
jp|水無月|みなづき Minazuki|u|style|清冷神秘,古風詩意|六月的古名
jp|文月|ふづき Fuzuki|f|style|智慧,古風詩意|七月的古名
jp|長月|ながつき Nagatsuki|u|style|清冷神秘,古風詩意|九月的古名
jp|神無月|かんなづき Kannazuki|u|style|清冷神秘,古風詩意|十月的古名
jp|霜月|しもつき Shimotsuki|u|style|清冷神秘,古風詩意|十一月的古名
jp|師走|しわす Shiwasu|m|style|古風詩意|十二月的古名
jp|如月|きさらぎ Kisaragi|u|style|清冷神秘,古風詩意|二月的古名
jp|朔夜|さくや Sakuya|u|style|清冷神秘|新月之夜
jp|夜一|よいち Yoichi|m|style|清冷神秘|常見的日本名字寫法
jp|月詠|つくよみ Tsukuyomi|u|style|清冷神秘,古風詩意|神話中的月神
jp|天照|あまてらす Amaterasu|f|style|光明希望,古風詩意|神話中的太陽神
jp|斎|いつき Itsuki|u|style|清冷神秘,古風詩意|潔淨奉神
jp|玲|れい Rei|f|style|美麗優雅,清冷神秘|玉聲清澈
jp|冴|さえ Sae|f|style|清冷神秘,智慧|清澈敏銳
jp|渚|なぎさ Nagisa|u|style|自然|海岸邊
jp|汐里|しおり Shiori|f|style|自然|潮汐之鄉
jp|霙|みぞれ Mizore|f|style|清冷神秘,自然|雨雪
jp|雪乃|ゆきの Yukino|f|style|清冷神秘,自然|雪
jp|雪菜|せつな Setsuna|f|style|清冷神秘|雪中的菜花
jp|刻|とき Toki|u|style|清冷神秘|時間
jp|灯里|あかり Akari|f|style|光明希望|燈火之鄉
jp|明里|あかり Akari|f|style|光明希望|明亮的故里
jp|輝|ひかる Hikaru|m|style|光明希望,成就|光輝
jp|煌|こう Kō|m|style|光明希望,氣勢霸氣|輝煌
jp|燎|りょう Ryō|m|style|氣勢霸氣|燎原之火
jp|焔|ほむら Homura|u|style|氣勢霸氣,清冷神秘|火焰
jp|烈|れつ Retsu|m|style|勇敢堅毅,氣勢霸氣|剛烈
jp|剣|つるぎ Tsurugi|m|style|勇敢堅毅,氣勢霸氣|劍
jp|刀真|とうま Tōma|m|style|勇敢堅毅|刀與真誠
jp|斗真|とうま Tōma|m|00,10|勇敢堅毅,品德|北斗與真實
jp|龍之介|りゅうのすけ Ryūnosuke|m|old,style|氣勢霸氣,古風詩意|龍
jp|虎太郎|こたろう Kotarō|m|style|勇敢堅毅,古風詩意|如虎般勇健
jp|小太郎|こたろう Kotarō|m|style|古風詩意,快樂|古風男名
jp|宗一郎|そういちろう Sōichirō|m|style|成就,古風詩意|本家長子之風
jp|清十郎|せいじゅうろう Seijūrō|m|style|清冷神秘,古風詩意|古風劍客感
jp|左近|さこん Sakon|m|style|古風詩意|古代官職名
jp|右京|うきょう Ukyō|m|style|古風詩意|古代官職、地名
jp|弥彦|やひこ Yahiko|m|style|古風詩意|常見的日本名字寫法
jp|静流|しずる Shizuru|u|style|清冷神秘,自然|靜靜流動
jp|静香|しずか Shizuka|f|style|美麗優雅,平安健康|安靜芬芳
jp|清香|さやか Sayaka|f|style|清冷神秘,花草|清新香氣
jp|紗夜|さや Saya|f|style|清冷神秘,美麗優雅|薄紗般的夜
jp|小春|こはる Koharu|f|style|光明希望,快樂|小陽春
jp|千夏|ちなつ Chinatsu|f|style|自然,快樂|千個夏天
jp|千秋|ちあき Chiaki|u|style|平安健康,古風詩意|長久歲月
jp|冬弥|とうや Tōya|m|style|清冷神秘|冬天
jp|冬華|ふゆか Fuyuka|f|style|花草,清冷神秘|冬之花
jp|春樹|はるき Haruki|m|style|自然,光明希望|春天的樹
jp|夏目|なつめ Natsume|u|style|自然|夏天的眼
jp|紫音|しおん Shion|u|style|清冷神秘,美麗優雅|紫色之音
jp|詩音|しおん Shion|u|style|智慧,美麗優雅|詩與聲音
jp|響子|きょうこ Kyōko|f|style|美麗優雅|迴響
jp|鈴|すず Suzu|f|style|快樂,美麗優雅|鈴鐺
jp|華恋|かれん Karen|f|style|花草,珍愛祝福|花一般的戀
jp|可憐|かれん Karen|f|style|美麗優雅|惹人憐愛
jp|花音|かのん Kanon|f|style|花草,美麗優雅|花之音
jp|桃花|ももか Momoka|f|style|花草,快樂|桃花
jp|百合|ゆり Yuri|f|style|花草,品德|百合
jp|紅葉|もみじ Momiji|f|style|自然,古風詩意|秋天紅葉
jp|柊平|しゅうへい Shūhei|m|style|自然,平安健康|柊樹與平安
jp|蓮司|れんじ Renji|m|style|花草,品德|蓮
jp|朔太郎|さくたろう Sakutarō|m|style|古風詩意|常見的日本名字寫法
jp|怜|れい Rei|u|style|智慧,清冷神秘|伶俐
jp|慧|けい Kei|u|style|智慧|智慧
jp|悟|さとる Satoru|m|style|智慧|領悟
jp|聡|さとし Satoshi|m|style|智慧|聰穎
jp|司郎|しろう Shirō|m|style|古風詩意|常見的日本名字寫法
jp|白|はく Haku|u|style|清冷神秘|潔白
jp|黒羽|くろは Kuroha|u|style|清冷神秘|黑色羽毛
jp|銀|ぎん Gin|m|style|清冷神秘|銀
jp|紅|くれない Kurenai|f|style|氣勢霸氣,清冷神秘|深紅
jp|緋色|ひいろ Hiiro|u|style|氣勢霸氣|緋紅色
jp|瑠衣|るい Rui|u|style|美麗優雅|琉璃
jp|瑠璃子|るりこ Ruriko|f|style|美麗優雅,古風詩意|青金石
jp|珊瑚|さんご Sango|f|style|自然,美麗優雅|珊瑚
jp|真珠|しんじゅ Shinju|f|style|美麗優雅,珍愛祝福|珍珠
jp|翡翠|ひすい Hisui|u|style|清冷神秘,美麗優雅|翠玉
jp|水晶|すいしょう Suishō|u|style|清冷神秘|水晶
jp|天音|あまね Amane|u|style|美麗優雅,清冷神秘|天上之音
jp|周|あまね Amane|u|style|品德|普遍周全
jp|伊月|いつき Itsuki|m|style|清冷神秘|常見的日本名字寫法
jp|千隼|ちはや Chihaya|m|style|勇敢堅毅|迅捷之鷹
jp|隼人|はやと Hayato|m|style|勇敢堅毅|如隼般敏捷
jp|鷹也|たかや Takaya|m|style|勇敢堅毅,氣勢霸氣|鷹
jp|鷲尾|わしお Washio|m|style|氣勢霸氣|常見的日本名字寫法
jp|獅童|しどう Shidō|m|style|氣勢霸氣|獅子
jp|龍牙|りゅうが Ryūga|m|style|氣勢霸氣|龍之牙
jp|嵐|あらし Arashi|m|style|氣勢霸氣,自然|暴風雨
jp|雷斗|らいと Raito|m|style|氣勢霸氣|雷
jp|颯|はやて Hayate|m|10,style|勇敢堅毅,自然|疾風
jp|疾風|はやて Hayate|m|style|勇敢堅毅,自然|疾風
jp|武蔵|むさし Musashi|m|style|勇敢堅毅,古風詩意|古地名、劍豪之名
jp|信長|のぶなが Nobunaga|m|style|氣勢霸氣,古風詩意|戰國名將之名
jp|政宗|まさむね Masamune|m|style|氣勢霸氣,古風詩意|戰國名將之名
jp|幸村|ゆきむら Yukimura|m|style|勇敢堅毅,古風詩意|歷史人物通稱
jp|巴御前|ともえ Tomoe|f|style|勇敢堅毅,古風詩意|平安末期女武者
jp|静御前|しずか Shizuka|f|style|美麗優雅,古風詩意|歷史上的舞姬
jp|小町|こまち Komachi|f|style|美麗優雅,古風詩意|美人的代稱
jp|かぐや|かぐや Kaguya|f|style|清冷神秘,古風詩意|竹取物語的公主
jp|紫|ゆかり Yukari|f|style|清冷神秘,古風詩意|紫色、緣分
jp|縁|ゆかり Yukari|f|style|珍愛祝福|緣分
jp|絆|きずな Kizuna|u|style|珍愛祝福|羈絆
jp|望|のぞみ Nozomi|u|style|光明希望|希望
jp|希|のぞみ Nozomi|f|style|光明希望|希望
jp|叶|かなえ Kanae|f|style|光明希望,珍愛祝福|實現願望
jp|祈|いのり Inori|f|style|珍愛祝福,清冷神秘|祈禱
jp|唯|ゆい Yui|f|00,style|珍愛祝福|唯一
jp|いろは|いろは Iroha|f|style|古風詩意,快樂|古歌首三音
kr|영수|Yeong-su（常見漢字或音譯：英洙）|m|old,50|品德|早期常見
kr|영호|Yeong-ho（常見漢字或音譯：英鎬）|m|50,60|成就|早期常見
kr|성호|Seong-ho（常見漢字或音譯：成鎬）|m|60,70|成就|意思依所選漢字而定
kr|영철|Yeong-cheol（常見漢字或音譯：英哲）|m|50,60|智慧|意思依所選漢字而定
kr|정호|Jeong-ho（常見漢字或音譯：正浩）|m|60,70|品德|意思依所選漢字而定
kr|상훈|Sang-hun（常見漢字或音譯：相勳）|m|70,80|成就|意思依所選漢字而定
kr|성민|Seong-min（常見漢字或音譯：成旻）|m|70,80|成就|意思依所選漢字而定
kr|정훈|Jeong-hun（常見漢字或音譯：正勳）|m|70,80|成就|意思依所選漢字而定
kr|현우|Hyun-woo（常見漢字或音譯：賢宇）|m|90|智慧|意思依所選漢字而定
kr|동현|Dong-hyun（常見漢字或音譯：東賢）|m|80,90|智慧|意思依所選漢字而定
kr|준호|Jun-ho（常見漢字或音譯：俊昊）|m|80,90|成就,光明希望|意思依所選漢字而定
kr|민수|Min-su（常見漢字或音譯：敏洙）|m|70,80|智慧|意思依所選漢字而定
kr|상현|Sang-hyun（常見漢字或音譯：相賢）|m|80|智慧|意思依所選漢字而定
kr|재현|Jae-hyun（常見漢字或音譯：在賢）|m|90|智慧|意思依所選漢字而定
kr|승현|Seung-hyun（常見漢字或音譯：勝賢）|m|90|成就|意思依所選漢字而定
kr|건우|Geon-woo（常見漢字或音譯：建宇）|m|00,10|成就|意思依所選漢字而定
kr|우진|Woo-jin（常見漢字或音譯：宇鎮）|m|00,10|成就|意思依所選漢字而定
kr|시우|Si-woo（常見漢字或音譯：時雨）|m|10|自然|意思依所選漢字而定
kr|예준|Ye-jun（常見漢字或音譯：藝俊）|m|10|智慧|意思依所選漢字而定
kr|주원|Ju-won（常見漢字或音譯：周元）|m|10|成就|意思依所選漢字而定
kr|유준|Yu-jun（常見漢字或音譯：有俊）|m|10|成就|意思依所選漢字而定
kr|은우|Eun-woo（常見漢字或音譯：恩宇）|m|10|珍愛祝福|意思依所選漢字而定
kr|이준|I-jun（常見漢字或音譯：利俊）|m|10|成就|意思依所選漢字而定
kr|선우|Seon-woo（常見漢字或音譯：善宇）|m|00,10|品德|也可作複姓
kr|정우|Jeong-woo（常見漢字或音譯：政宇）|m|00,10|成就|意思依所選漢字而定
kr|태양|Tae-yang（常見漢字或音譯：太陽）|m|style|光明希望,氣勢霸氣|固有詞常用「太陽」
kr|태민|Tae-min（常見漢字或音譯：泰民）|m|90|平安健康|意思依所選漢字而定
kr|태현|Tae-hyun（常見漢字或音譯：泰賢）|m|90,00|智慧,平安健康|意思依所選漢字而定
kr|진우|Jin-woo（常見漢字或音譯：振宇）|m|80,90|勇敢堅毅|意思依所選漢字而定
kr|민호|Min-ho（常見漢字或音譯：敏鎬）|m|80,90|智慧|意思依所選漢字而定
kr|영진|Yeong-jin（常見漢字或音譯：英振）|m|70|勇敢堅毅|意思依所選漢字而定
kr|광수|Gwang-su（常見漢字或音譯：光洙）|m|60|光明希望|意思依所選漢字而定
kr|경호|Gyeong-ho（常見漢字或音譯：景浩）|m|70|成就|意思依所選漢字而定
kr|승우|Seung-woo（常見漢字或音譯：勝宇）|m|90,00|勇敢堅毅|意思依所選漢字而定
kr|지환|Ji-hwan（常見漢字或音譯：智煥）|m|00|智慧,光明希望|意思依所選漢字而定
kr|한결|Han-gyeol（常見漢字或音譯：韓潔）|u|style|品德|固有詞「始終如一」
kr|마루|Ma-ru（常見漢字或音譯：瑪露）|m|style|成就|固有詞「頂端」
kr|이안|I-an（常見漢字或音譯：利安）|m|10|平安健康|意思依所選漢字而定
kr|로운|Ro-un（常見漢字或音譯：路雲）|m|style|智慧|固有詞「靈巧、有益」
kr|새벽|Sae-byeok（常見漢字或音譯：曉）|u|style|清冷神秘,光明希望|固有詞「黎明」
kr|바다|Ba-da（常見漢字或音譯：海）|u|style|自然|固有詞「海」
kr|나무|Na-mu（常見漢字或音譯：娜木）|u|style|自然|固有詞「樹」
kr|구름|Gu-reum（常見漢字或音譯：雲）|u|style|自然,清冷神秘|固有詞「雲」
kr|별|Byeol（常見漢字或音譯：星）|u|style|光明希望,清冷神秘|固有詞「星」
kr|달래|Dal-lae（常見漢字或音譯：達萊）|f|style|花草|固有詞「野蒜」，亦令人聯想杜鵑花
kr|보라|Bo-ra（常見漢字或音譯：寶羅）|f|80,style|美麗優雅|固有詞「紫色」
kr|슬기|Seul-gi（常見漢字或音譯：瑟琪）|f|90,style|智慧|固有詞「智慧」
kr|아라|A-ra（常見漢字或音譯：雅羅）|f|style|自然|固有詞，常解為「海」
kr|이슬|I-seul（常見漢字或音譯：怡瑟）|f|90,style|清冷神秘,自然|固有詞「露水」
kr|다솜|Da-som（常見漢字或音譯：多率）|f|style|珍愛祝福|固有詞「愛」
kr|나래|Na-rae（常見漢字或音譯：娜萊）|f|style|成就|固有詞「翅膀」
kr|한별|Han-byeol（常見漢字或音譯：韓星）|u|style|光明希望|固有詞「一顆大星」
kr|초롱|Cho-rong（常見漢字或音譯：草籠）|f|style|光明希望|固有詞「燈籠、明亮」
kr|보람|Bo-ram（常見漢字或音譯：寶藍）|f|80,style|成就|固有詞「意義、成果」
kr|새롬|Sae-rom（常見漢字或音譯：世露）|f|style|光明希望|固有詞「嶄新」
kr|예나|Ye-na（常見漢字或音譯：藝娜）|f|00|美麗優雅|意思依所選漢字而定
kr|영자|Yeong-ja（常見漢字或音譯：英子）|f|old,50|美麗優雅|早期常見
kr|순자|Sun-ja（常見漢字或音譯：順子）|f|old,50|平安健康|早期常見
kr|정숙|Jeong-suk（常見漢字或音譯：貞淑）|f|50|品德|早期常見
kr|영숙|Yeong-suk（常見漢字或音譯：英淑）|f|50,60|品德|意思依所選漢字而定
kr|미숙|Mi-suk（常見漢字或音譯：美淑）|f|60|美麗優雅,品德|意思依所選漢字而定
kr|미경|Mi-gyeong（常見漢字或音譯：美京）|f|60,70|美麗優雅|意思依所選漢字而定
kr|경희|Gyeong-hui（常見漢字或音譯：京姬）|f|60|美麗優雅|意思依所選漢字而定
kr|은주|Eun-ju（常見漢字或音譯：恩珠）|f|70|珍愛祝福|意思依所選漢字而定
kr|은정|Eun-jeong（常見漢字或音譯：恩貞）|f|70,80|珍愛祝福,品德|意思依所選漢字而定
kr|미영|Mi-yeong（常見漢字或音譯：美英）|f|70|美麗優雅|意思依所選漢字而定
kr|지영|Ji-young（常見漢字或音譯：智英）|f|70,80|智慧|意思依所選漢字而定
kr|현정|Hyun-jeong（常見漢字或音譯：賢貞）|f|70,80|智慧,品德|意思依所選漢字而定
kr|수진|Su-jin（常見漢字或音譯：秀珍）|f|80,90|美麗優雅,珍愛祝福|意思依所選漢字而定
kr|혜진|Hye-jin（常見漢字或音譯：惠珍）|f|80|智慧,珍愛祝福|意思依所選漢字而定
kr|지은|Ji-eun（常見漢字或音譯：智恩）|f|80,90|智慧,珍愛祝福|意思依所選漢字而定
kr|민지|Min-ji（常見漢字或音譯：旼智）|f|90|智慧|意思依所選漢字而定
kr|유진|Yu-jin（常見漢字或音譯：宥真）|u|90|品德|意思依所選漢字而定
kr|예지|Ye-ji（常見漢字或音譯：藝智）|f|90,00|智慧|意思依所選漢字而定
kr|수빈|Su-bin（常見漢字或音譯：秀彬）|u|90,00|美麗優雅|意思依所選漢字而定
kr|채원|Chae-won（常見漢字或音譯：彩媛）|f|00|美麗優雅|意思依所選漢字而定
kr|지민|Ji-min（常見漢字或音譯：智旼）|u|90,00|智慧|意思依所選漢字而定
kr|서윤|Seo-yun（常見漢字或音譯：瑞允）|f|10|珍愛祝福|意思依所選漢字而定
kr|지아|Ji-a（常見漢字或音譯：智雅）|f|10|智慧,美麗優雅|意思依所選漢字而定
kr|하은|Ha-eun（常見漢字或音譯：夏恩）|f|00,10|珍愛祝福|意思依所選漢字而定
kr|지유|Ji-yu（常見漢字或音譯：智柔）|f|10|智慧,美麗優雅|意思依所選漢字而定
kr|수아|Su-a（常見漢字或音譯：秀雅）|f|00,10|美麗優雅|意思依所選漢字而定
kr|아린|A-rin（常見漢字或音譯：雅潾）|f|10|清冷神秘,美麗優雅|意思依所選漢字而定
kr|소율|So-yul（常見漢字或音譯：昭律）|f|10|光明希望|意思依所選漢字而定
kr|예린|Ye-rin（常見漢字或音譯：藝潾）|f|00|美麗優雅|意思依所選漢字而定
kr|채은|Chae-eun（常見漢字或音譯：彩恩）|f|00,10|珍愛祝福|意思依所選漢字而定
kr|시아|Si-a（常見漢字或音譯：詩雅）|f|10|智慧,美麗優雅|意思依所選漢字而定
kr|윤아|Yoon-a（常見漢字或音譯：潤雅）|f|90|美麗優雅|意思依所選漢字而定
kr|소희|So-hee（常見漢字或音譯：昭熙）|f|90|光明希望,快樂|意思依所選漢字而定
kr|다은|Da-eun（常見漢字或音譯：多恩）|f|00|珍愛祝福|意思依所選漢字而定
kr|가은|Ga-eun（常見漢字或音譯：佳恩）|f|00|珍愛祝福,美麗優雅|意思依所選漢字而定
kr|서아|Seo-a（常見漢字或音譯：瑞雅）|f|10|美麗優雅|意思依所選漢字而定
kr|은서|Eun-seo（常見漢字或音譯：恩瑞）|f|00|珍愛祝福|意思依所選漢字而定
kr|설아|Seol-a（常見漢字或音譯：雪雅）|f|style|清冷神秘,美麗優雅|意思依所選漢字而定
kr|설화|Seol-hwa（常見漢字或音譯：雪花）|f|style|清冷神秘,花草|意思依所選漢字而定
kr|월하|Wol-ha（常見漢字或音譯：月下）|f|style|清冷神秘,古風詩意|意思依所選漢字而定
kr|청아|Cheong-a（常見漢字或音譯：清雅）|f|style|清冷神秘,品德|意思依所選漢字而定
kr|운|Un（常見漢字或音譯：雲）|m|style|清冷神秘,自然|意思依所選漢字而定
kr|휘|Hwi（常見漢字或音譯：輝）|m|style|光明希望,氣勢霸氣|意思依所選漢字而定
kr|율|Yul（常見漢字或音譯：律）|u|style|智慧|意思依所選漢字而定
kr|현|Hyun（常見漢字或音譯：賢）|u|style|智慧|意思依所選漢字而定
kr|강|Kang（常見漢字或音譯：剛）|m|style|勇敢堅毅|意思依所選漢字而定
kr|빈|Bin（常見漢字或音譯：彬）|u|style|美麗優雅,智慧|意思依所選漢字而定
en|John|約翰|m|old,50,60|珍愛祝福|希伯來語「神是仁慈的」
en|Joseph|約瑟夫|m|old|成就|希伯來語「願神增添」
en|Frank|法蘭克|m|old|品德|「法蘭克人；坦率」
en|Daniel|丹尼爾|m|70,80,90|品德|希伯來語「神是我的審判者」
en|Joshua|約書亞|m|80,90,00|珍愛祝福|希伯來語「神是拯救」
en|Andrew|安德魯|m|70,80,90|勇敢堅毅|希臘語「男子氣概」
en|Jason|傑森|m|70,80|平安健康|希臘語系「治癒者」
en|Brian|布萊恩|m|60,70|勇敢堅毅|常解為「高貴、強壯」
en|Kevin|凱文|m|60,70,80|品德|愛爾蘭語「俊美、溫和出生」
en|Steven|史蒂芬|m|50,60|成就|希臘語「王冠」
en|Mark|馬克|m|50,60|勇敢堅毅|源自戰神 Mars
en|Ryan|萊恩|m|80,90|成就|愛爾蘭姓氏，常解為「小國王」
en|Justin|賈斯汀|m|80,90|品德|拉丁語「公正」
en|Tyler|泰勒|m|90||職業姓氏「鋪瓦匠」
en|Brandon|布蘭登|m|90|自然|「金雀花山丘」
en|Mason|梅森|m|10|成就|職業姓氏「石匠」
en|Logan|羅根|m|10|自然|蘇格蘭地名「小窪地」
en|Lucas|盧卡斯|m|10|光明希望|常連結「光」
en|Oliver|奧利佛|m|10|自然,平安健康|常連結「橄欖樹」
en|Elijah|以利亞|m|10|品德|希伯來語「我的神是耶和華」
en|Jackson|傑克森|m|10||「Jack 之子」
en|Levi|利末|m|10|珍愛祝福|希伯來語「連結」
en|Owen|歐文|m|00,10|成就|威爾斯名，常解為「出身高貴」
en|Connor|康納|m|00|智慧|愛爾蘭語「愛獵犬者」
en|Gavin|蓋文|m|00|勇敢堅毅|中古威爾斯名，常連結「鷹」
en|Julian|朱利安|m|10,style|美麗優雅|拉丁家族名 Julius
en|Adrian|亞德里安|m|style|自然|拉丁語「來自哈德里亞」
en|Sebastian|賽巴斯欽|m|style|品德|希臘語系「可敬的」
en|Nathaniel|納撒尼爾|m|style|珍愛祝福|「神賜」
en|Michaelis|米迦利斯|m|style|勇敢堅毅|Michael 的變體
en|Uriel|烏列|m|style|光明希望,清冷神秘|天使名「神是我的光」
en|Lucifer|路西法|m|style|清冷神秘,氣勢霸氣|拉丁語「帶來光者」，宗教傳統中指墮天使
en|Damien|戴米恩|m|style|清冷神秘|希臘語系「馴服」
en|Ambrose|安布羅斯|m|style|清冷神秘,古風詩意|希臘語「不朽」
en|Peregrine|佩雷格林|m|style|清冷神秘,自然|拉丁語「旅人」；也是遊隼
en|Cormac|科馬克|m|style|古風詩意|愛爾蘭古名
en|Ronan|羅南|m|style|自然|愛爾蘭語「小海豹」
en|Fintan|芬坦|m|style|清冷神秘,古風詩意|愛爾蘭神話人物
en|Merlin|梅林|m|style|智慧,清冷神秘|傳說中的魔法師
en|Gawain|加文恩|m|style|勇敢堅毅,古風詩意|圓桌騎士
en|Galahad|加拉哈德|m|style|品德,古風詩意|聖潔的圓桌騎士
en|Roland|羅蘭|m|style|勇敢堅毅,古風詩意|中世紀史詩英雄
en|Godric|高德里克|m|style|成就,古風詩意|古英語「神的力量」
en|Leofric|利奧弗里克|m|style|古風詩意,珍愛祝福|古英語「親愛的統治者」
en|Aldous|奧爾德斯|m|style|智慧,古風詩意|常解為「年長智慧」
en|Thaddeus|撒迪厄斯|m|style|清冷神秘,古風詩意|源自亞蘭語名
en|Ignatius|伊格內修斯|m|style|氣勢霸氣,清冷神秘|常連結「火」
en|Lazarus|拉撒路|m|style|清冷神秘|聖經中復活的人物
en|Ezekiel|以西結|m|style|勇敢堅毅,古風詩意|希伯來語「神使之堅強」
en|Zachary|扎克利|m|90|珍愛祝福|「神記念」
en|Isaiah|以賽亞|m|00,10|珍愛祝福|「神是拯救」
en|Maximilian|麥西米連|m|style|氣勢霸氣,成就|拉丁語「最偉大」
en|Augustus|奧古斯都|m|style|氣勢霸氣,成就|拉丁語「尊崇」
en|Cyrus|賽勒斯|m|style|氣勢霸氣|古波斯王之名
en|Apollo|阿波羅|m|style|光明希望,氣勢霸氣|希臘太陽神
en|Ares|阿瑞斯|m|style|氣勢霸氣,勇敢堅毅|希臘戰神
en|Hades|黑帝斯|m|style|清冷神秘,氣勢霸氣|希臘冥王
en|Perseus|珀修斯|m|style|勇敢堅毅,古風詩意|希臘英雄
en|Hector|赫克特|m|style|勇敢堅毅|特洛伊英雄
en|Achilles|阿基里斯|m|style|勇敢堅毅,氣勢霸氣|希臘英雄
en|Icarus|伊卡洛斯|m|style|清冷神秘,古風詩意|神話中飛向太陽的少年
en|Orpheus|奧菲斯|m|style|清冷神秘,美麗優雅|神話中的樂手
en|Endymion|恩底彌翁|m|style|清冷神秘,古風詩意|月神所愛的少年
en|Hyperion|海柏利昂|m|style|光明希望,氣勢霸氣|泰坦神之一
en|Altair|阿爾泰爾|m|style|光明希望,清冷神秘|牛郎星
en|Rigel|萊傑爾|m|style|光明希望,清冷神秘|獵戶座亮星
en|Sirius|西里烏斯|m|style|光明希望,清冷神秘|夜空最亮的恆星
en|Cosmo|科斯莫|m|style|自然|希臘語「秩序、宇宙」
en|Aster|阿斯特|u|style|花草,光明希望|希臘語「星」
en|Zenith|澤尼斯|u|style|成就,清冷神秘|天頂
en|Onyxia|奧妮西亞|f|style|清冷神秘,氣勢霸氣|由黑瑪瑙 onyx 變化的創意名
en|Flint|佛林特|m|style|勇敢堅毅,自然|燧石
en|Slate|斯萊特|m|style|自然|板岩
en|Hawk|霍克|m|style|勇敢堅毅,自然|鷹
en|Falcon|法爾肯|m|style|勇敢堅毅|隼
en|Fox|佛克斯|u|style|智慧,自然|狐狸
en|Wolf|沃爾夫|m|style|勇敢堅毅,氣勢霸氣|狼
en|Bear|貝爾|m|style|勇敢堅毅,自然|熊
en|Rain|芮恩|u|style|自然|雨
en|Sky|史凱|u|style|自然|天空
en|June|茱恩|f|old,style|自然|六月
en|April|艾普莉|f|70,80|自然|四月
en|Dahlia|黛麗雅|f|style|花草,美麗優雅|大理花
en|Magnolia|瑪格諾莉亞|f|style|花草,美麗優雅|木蘭花
en|Camellia|卡蜜莉亞|f|style|花草,美麗優雅|山茶花
en|Azalea|阿薩莉亞|f|style|花草|杜鵑花
en|Poppy|波比|f|10,style|花草,快樂|罌粟花、虞美人
en|Clover|克蘿佛|f|style|自然,光明希望|三葉草
en|Fern|芬恩|f|style|自然|蕨類
en|Laurel|蘿瑞爾|f|style|成就,自然|月桂
en|Heather|海瑟|f|70,80|花草|石南花
en|Primrose|普琳蘿絲|f|style|花草,清冷神秘|櫻草花
en|Bluebell|布魯貝兒|f|style|花草|藍鈴花
en|Snow|史諾|f|style|清冷神秘|雪
en|Aurora|奧蘿拉|f|10,style|光明希望,美麗優雅|羅馬黎明女神；極光
en|Celeste|瑟萊絲特|f|style|清冷神秘,光明希望|「天上的」
en|Elysia|艾莉西雅|f|style|清冷神秘,快樂|源自「極樂之地」
en|Andromeda|安朵美達|f|style|清冷神秘,古風詩意|希臘公主；仙女座
en|Cassiopeia|卡西歐佩亞|f|style|清冷神秘,氣勢霸氣|希臘王后；仙后座
en|Lyra|萊拉|f|style|清冷神秘,美麗優雅|天琴座
en|Vega|薇嘉|f|style|光明希望,清冷神秘|織女星
en|Artemis|阿提米絲|f|style|勇敢堅毅,清冷神秘|希臘月亮與狩獵女神
en|Athena|雅典娜|f|style|智慧,勇敢堅毅|希臘智慧女神
en|Hera|赫拉|f|style|氣勢霸氣|希臘天后
en|Freya|芙蕾雅|f|10,style|美麗優雅|北歐女神名
en|Diana|黛安娜|f|50,60,style|清冷神秘,美麗優雅|羅馬月神
en|Minerva|米涅娃|f|style|智慧,古風詩意|羅馬智慧女神
en|Juno|朱諾|f|style|氣勢霸氣|羅馬天后
en|Venus|維納斯|f|style|美麗優雅|羅馬愛神
en|Circe|瑟西|f|style|清冷神秘|希臘神話女巫
en|Medea|美狄亞|f|style|清冷神秘,氣勢霸氣|希臘神話女巫
en|Pandora|潘朵拉|f|style|清冷神秘|「所有天賦」
en|Cassandra|卡珊卓|f|style|清冷神秘,智慧|特洛伊女預言家
en|Ariadne|雅瑞安妮|f|style|智慧,清冷神秘|神話中給線球的公主
en|Antigone|安蒂岡妮|f|style|勇敢堅毅,古風詩意|希臘悲劇女主角
en|Penelope|潘妮洛普|f|10,style|品德,智慧|奧德修斯忠貞的妻子
en|Helena|海倫娜|f|style|光明希望,美麗優雅|常連結「光」
en|Daphne|達芙妮|f|style|花草,清冷神秘|希臘語「月桂」
en|Chloe|克蘿伊|f|00,10|自然|希臘語「嫩綠」
en|Phoebe|菲比|f|style|光明希望|希臘語「明亮」
en|Zoe|柔伊|f|00,10|快樂|希臘語「生命」
en|Isabella|伊莎貝拉|f|10|美麗優雅|Elizabeth 的變體
en|Mia|米亞|f|10|珍愛祝福|常解為「我的」
en|Harper|哈珀|f|10|美麗優雅|職業姓氏「豎琴手」
en|Evelyn|伊芙琳|f|old,10||英語姓氏轉名
en|Abigail|艾比蓋爾|f|00,10|快樂|希伯來語「父親的喜悅」
en|Ella|艾拉|f|10|光明希望|常見的名字
en|Scarlett|史嘉蕾|f|10,style|氣勢霸氣,美麗優雅|「緋紅」
en|Mercy|瑪西|f|style|品德|仁慈
en|Patience|佩興絲|f|style|品德|耐心
en|Verity|薇瑞蒂|f|style|品德|真實
en|Felicity|費莉西蒂|f|style|快樂|幸福
en|Serenity|瑟琳妮蒂|f|00,style|平安健康|寧靜
en|Harmony|哈夢妮|f|style|平安健康,美麗優雅|和諧
en|Melody|美樂蒂|f|style|美麗優雅,快樂|旋律
en|Lyric|莉瑞克|u|style|美麗優雅|歌詞、抒情
en|Sonnet|桑妮特|f|style|美麗優雅,古風詩意|十四行詩
en|Ashley|艾許莉|f|80,90|自然|「梣樹林地」
en|Samantha|莎曼珊|f|90||常見的名字
en|Stephanie|史蒂芬妮|f|70,80|成就|「王冠」
en|Nicole|妮可|f|80|勇敢堅毅|Nicholas 的女性形式
en|Melissa|梅麗莎|f|70,80|自然|希臘語「蜜蜂」
en|Michelle|蜜雪兒|f|60,70||Michael 的女性形式
en|Patricia|派翠西亞|f|50,60|成就|拉丁語「貴族」
en|Barbara|芭芭拉|f|old,50||希臘語「外邦人」
en|Nancy|南西|f|old,50|品德|與「恩典」相關
en|Karen|凱倫|f|60|品德|丹麥語形式，常解為「純潔」
en|Dorothy|桃樂絲|f|old|珍愛祝福|「神的禮物」
en|Helen|海倫|f|old|光明希望|希臘語系「光」
en|Ruth|露絲|f|old|品德|希伯來語「友伴」
en|Clara|克拉拉|f|old,style|光明希望|拉丁語「明亮」
en|Eleanor|艾莉諾|f|old,10,style|品德,古風詩意|中世紀王后名
en|Vivian|薇薇安|f|style|快樂|拉丁語「活潑、生命」
en|Genevieve|珍娜薇芙|f|style|古風詩意,美麗優雅|古法語名
en|Guinevere|桂妮薇兒|f|style|美麗優雅,古風詩意|亞瑟王之后
en|Isolde|伊索德|f|style|清冷神秘,古風詩意|中世紀傳說女主角
en|Elaine|伊蓮|f|style|光明希望,古風詩意|亞瑟傳說人物
en|Morwenna|摩溫娜|f|style|清冷神秘,自然|康瓦爾古名
en|Rowena|羅溫娜|f|style|古風詩意|中世紀傳說名
en|Linnet|琳妮特|f|style|自然|赤胸朱頂雀
en|Dove|朵芙|f|style|平安健康,品德|鴿子
en|Robin|羅賓|u|style|自然|知更鳥
en|Starling|史達琳|f|style|自然,清冷神秘|椋鳥
en|Elowyn|艾洛溫|f|style|自然|Elowen 的拼法
en|Seren|瑟倫|f|style|光明希望,清冷神秘|威爾斯語「星」
en|Rhiannon|莉安儂|f|style|清冷神秘,古風詩意|威爾斯神話人物
en|Niamh|尼芙|f|style|光明希望,美麗優雅|愛爾蘭語「光彩」
en|Saoirse|瑟夏|f|style|勇敢堅毅,清冷神秘|愛爾蘭語「自由」
en|Maeve|梅芙|f|10,style|氣勢霸氣,古風詩意|愛爾蘭傳說女王
en|Aisling|艾詩琳|f|style|清冷神秘|愛爾蘭語「夢、幻象」
en|Ciara|琪亞拉|f|style|清冷神秘|愛爾蘭語「深色」
en|Morgan|摩根|u|90,style|自然,清冷神秘|威爾斯名，常連結「海」
en|Avery|艾佛瑞|u|10|智慧|古英語系「精靈顧問」
en|Riley|萊利|u|10|勇敢堅毅|常見的名字
en|Jordan|喬丹|u|90|自然|約旦河
en|Casey|凱西|u|80,90|勇敢堅毅|愛爾蘭姓氏「警覺」
en|Jamie|傑米|u|80,90||James 的暱稱
en|Taylor|泰勒|u|90||職業姓氏「裁縫」
en|Alexis|亞莉克西斯|u|90,00|勇敢堅毅|希臘語「保護者」
en|Charlie|查理|u|10|快樂|常見的名字
en|Emerson|艾默生|u|10|智慧|姓氏轉名
en|Finley|芬利|u|10|光明希望|蓋爾語姓氏
en|Eden|伊甸|u|style|快樂,清冷神秘|伊甸園
en|Indigo|印蒂歌|u|style|清冷神秘,美麗優雅|靛藍色
en|Echo|艾可|u|style|清冷神秘|回聲；希臘寧芙
en|Shadow|夏朵|u|style|清冷神秘|影子
en|Mist|蜜斯特|u|style|清冷神秘|薄霧
en|Frost|佛洛斯特|u|style|清冷神秘,自然|霜
en|Cinder|辛德|u|style|清冷神秘,氣勢霸氣|煤燼
en|Blaze|布雷茲|m|style|氣勢霸氣|烈焰
en|Valor|薇勒|u|style|勇敢堅毅|英勇
en|Justice|賈斯提斯|u|style|品德|正義
en|True|楚|u|style|品德|真實
en|Valentina|瓦倫緹娜|f|style|勇敢堅毅,珍愛祝福|拉丁語「強健」
en|Rosamund|羅莎蒙|f|style|花草,古風詩意|常解為「世界的玫瑰」
en|Seraphine|瑟拉芬|f|style|清冷神秘,光明希望|「熾天使」
en|Anwen|安雯|f|style|美麗優雅|威爾斯語「很美」
en|Gwendolyn|葛溫朵琳|f|style|清冷神秘,美麗優雅|威爾斯名，常連結「潔白」
en|Theodora|希奧朵拉|f|style|珍愛祝福,氣勢霸氣|「神的禮物」
en|Marguerite|瑪格麗特|f|old,style|花草,珍愛祝福|法語「雛菊、珍珠」
en|Winifred|溫妮芙蕾德|f|style|快樂,古風詩意|威爾斯聖女名
fr|Jean|尚|m|old,50|珍愛祝福|「神是仁慈的」
fr|Michel|米歇爾|m|50||「誰像神」
fr|André|安德烈|m|old,50|勇敢堅毅|「男子氣概」
fr|Philippe|菲利浦|m|50,60|勇敢堅毅|「愛馬者」
fr|René|勒內|m|old|光明希望|「重生」
fr|Alain|阿蘭|m|50|美麗優雅|常見的名字
fr|Jacques|雅克|m|old,50||Jacob 的法語形式
fr|Bernard|貝爾納|m|50|勇敢堅毅|「熊般勇敢」
fr|Claude|克洛德|u|old,50|智慧|拉丁家族名
fr|Daniel|達尼埃爾|m|50,60|品德|常見的名字
fr|Patrick|帕特里克|m|50,60|成就|「貴族」
fr|Christophe|克里斯多夫|m|60,70||常見的名字
fr|Frédéric|弗雷德里克|m|70|平安健康|「和平的統治者」
fr|Stéphane|史蒂凡|m|60,70|成就|「王冠」
fr|Sébastien|塞巴斯蒂安|m|70,80|品德|常見的名字
fr|Thomas|托瑪|m|90||「雙胞胎」
fr|Gabriel|加布里埃爾|m|10|珍愛祝福|天使名
fr|Raphaël|拉斐爾|m|10|平安健康|「神治癒」
fr|Léo|雷歐|m|10|勇敢堅毅|「獅子」
fr|Louison|路易松|u|style|快樂|Louis 的暱稱形
fr|Adam|亞當|m|10|自然|「人、土」
fr|Arthur|亞瑟|m|10|勇敢堅毅|常見的名字
fr|Noé|諾埃|m|10|平安健康|常見的名字
fr|Quentin|康坦|m|90||拉丁語「第五」
fr|Mathis|馬蒂斯|m|00|珍愛祝福|「神的禮物」
fr|Enzo|恩佐|m|00|勇敢堅毅|常見的名字
fr|Tristan|特里斯坦|m|style|清冷神秘,古風詩意|中世紀傳說英雄
fr|Perceval|佩瑟瓦爾|m|style|勇敢堅毅,古風詩意|聖杯騎士
fr|Rodolphe|魯道夫|m|style|勇敢堅毅|「光榮的狼」
fr|Théodore|泰奧多爾|m|style|珍愛祝福|「神的禮物」
fr|Augustin|奧古斯丁|m|style|品德,成就|常見的名字
fr|Anatole|阿納托爾|m|style|光明希望,清冷神秘|希臘語「日出」
fr|Armand|阿爾芒|m|style|勇敢堅毅|常見的名字
fr|Evrard|埃夫拉爾|m|style|勇敢堅毅,古風詩意|常見的名字
fr|Célestin|賽萊斯坦|m|style|清冷神秘|「天上的」
fr|Cyprien|西普里安|m|style|古風詩意|常見的名字
fr|Aurèle|奧雷勒|m|style|光明希望|「金色」
fr|Orphée|奧菲|m|style|清冷神秘,美麗優雅|奧菲斯
fr|Séraphin|塞拉凡|m|style|清冷神秘,光明希望|熾天使
fr|Thibault|蒂博|m|style|勇敢堅毅|常見的名字
fr|Gauthier|戈蒂耶|m|style|勇敢堅毅,古風詩意|常見的名字
fr|Mathurin|馬圖蘭|m|style|古風詩意|常見的名字
fr|Léandre|雷昂德|m|style|勇敢堅毅,清冷神秘|「獅子般的人」
fr|Sacha|薩沙|u|00,10|勇敢堅毅|常見的名字
fr|Charlie|夏利|u|10|快樂|常見的名字
fr|Eden|埃登|u|10|清冷神秘|伊甸
fr|Maël|馬埃爾|m|10|成就|布列塔尼語「首領」
fr|Morgane|摩岡|f|style|清冷神秘,自然|布列塔尼名，常連結「海」
fr|Françoise|弗朗索瓦絲|f|50|勇敢堅毅|「自由的」
fr|Monique|莫妮克|f|50|智慧|常見的名字
fr|Nathalie|娜塔莉|f|60,70|珍愛祝福|「誕生日」
fr|Isabelle|伊莎貝爾|f|60,70|美麗優雅|常見的名字
fr|Sylvie|席爾薇|f|50,60|自然|「森林」
fr|Catherine|凱瑟琳|f|50,60|品德|常連結「純潔」
fr|Christine|克莉絲汀|f|60||常見的名字
fr|Valérie|瓦萊麗|f|60,70|勇敢堅毅,平安健康|「強健」
fr|Sandrine|桑德琳|f|70|勇敢堅毅|常見的名字
fr|Stéphanie|史蒂凡妮|f|70,80|成就|常見的名字
fr|Céline|席琳|f|70,80|清冷神秘|常連結「天空」
fr|Aurélie|奧蕾莉|f|80|光明希望|「金色」
fr|Julie|茱莉|f|80|美麗優雅|常見的名字
fr|Émilie|艾蜜莉|f|80,90|勇敢堅毅|常見的名字
fr|Élodie|艾蘿蒂|f|80,90|成就,美麗優雅|常見的名字
fr|Laura|蘿拉|f|80,90|成就|月桂
fr|Léa|蕾雅|f|90,00||常見的名字
fr|Clara|克拉拉|f|00|光明希望|「明亮」
fr|Louise|露易絲|f|old,10|成就|常見的名字
fr|Jade|潔德|f|00,10|美麗優雅|玉
fr|Lina|莉娜|f|10|美麗優雅|常見的名字
fr|Ambre|安柏|f|10|美麗優雅,光明希望|琥珀
fr|Rose|蘿絲|f|10,style|花草|玫瑰
fr|Anaïs|阿娜伊絲|f|80,90|美麗優雅|常見的名字
fr|Maëlys|馬埃麗絲|f|00|成就|常見的名字
fr|Agathe|阿加特|f|style|品德|「善良」
fr|Apolline|阿波琳|f|style|光明希望|源自太陽神之名
fr|Ysolde|伊索德|f|style|清冷神秘,古風詩意|傳說女主角
fr|Éléa|艾蕾雅|f|style|清冷神秘|常見的名字
fr|Héloïse|艾洛伊絲|f|style|智慧,古風詩意|中世紀才女
fr|Iseult|伊瑟|f|style|清冷神秘,古風詩意|傳說女主角
fr|Marguerite|瑪格麗特|f|old|花草|雛菊
fr|Lilas|麗拉|f|style|花草,清冷神秘|丁香
fr|Jacinthe|雅桑特|f|style|花草|風信子
fr|Pivoine|琵瓦妮|f|style|花草|芍藥
fr|Lys|麗絲|f|style|花草,品德|百合
fr|Iris|伊麗絲|f|style|花草,光明希望|彩虹、鳶尾
fr|Aube|歐布|f|style|光明希望,清冷神秘|黎明
fr|Étoile|艾圖瓦勒|f|style|光明希望,清冷神秘|星星
fr|Lune|呂娜|f|style|清冷神秘|月亮
fr|Séléna|賽蕾娜|f|style|清冷神秘|月神
fr|Perle|佩爾勒|f|style|珍愛祝福,美麗優雅|珍珠
fr|Opaline|歐帕琳|f|style|清冷神秘,美麗優雅|蛋白石光澤
fr|Cerise|瑟莉絲|f|style|快樂|櫻桃
fr|Solange|索朗日|f|old|古風詩意,品德|「莊嚴」
fr|Bérénice|貝蕾尼絲|f|style|氣勢霸氣,古風詩意|「帶來勝利」
fr|Cassandre|卡珊德|f|style|清冷神秘,智慧|常見的名字
fr|Mélisande|梅麗桑德|f|style|清冷神秘,古風詩意|歌劇女主角
fr|Aliénor|阿麗埃諾|f|style|氣勢霸氣,古風詩意|中世紀王后名
fr|Clotilde|克洛蒂德|f|style|勇敢堅毅,古風詩意|法蘭克王后名
fr|Hermine|艾米娜|f|style|清冷神秘|白鼬毛皮，象徵純潔
fr|Sidonie|西多妮|f|style|古風詩意,美麗優雅|常見的名字
fr|Véronique|薇若妮克|f|60|成就|常見的名字
fr|Amandine|阿芒汀|f|80,90|珍愛祝福|「值得愛」
fr|Delphine|黛爾菲|f|style|自然,美麗優雅|常連結海豚
fr|Florence|佛蘿倫絲|f|style|花草|「盛開」
fr|Fabienne|法比安娜|f|60||常見的名字
fr|Solène|索蘭|f|90|品德|常見的名字
fr|Coralie|科拉莉|f|style|自然,美麗優雅|珊瑚
fr|Émeline|艾梅琳|f|style|勇敢堅毅|常見的名字
fr|Lucie|露西|f|old,00|光明希望|「光」
fr|Éloïse|艾蘿伊絲|f|10|智慧|常見的名字
fr|Espérance|艾斯佩朗絲|f|style|光明希望|希望
de|Hans|漢斯|m|old,50|珍愛祝福|Johannes 簡稱
de|Karl|卡爾|m|old|勇敢堅毅|「自由人」
de|Wilhelm|威廉|m|old|勇敢堅毅|意志＋頭盔
de|Heinrich|海因里希|m|old|成就|家的統治者
de|Friedrich|弗里德里希|m|old|平安健康|和平的統治者
de|Otto|奧托|m|old,10|成就|「財富」
de|Werner|維爾納|m|old|勇敢堅毅|常見的名字
de|Klaus|克勞斯|m|50|成就|Nikolaus 簡稱
de|Peter|彼得|m|50,60|勇敢堅毅|岩石
de|Wolfgang|沃夫岡|m|50|勇敢堅毅|「狼＋行走」
de|Jürgen|于爾根|m|50|自然|常見的名字
de|Günter|君特|m|old,50|勇敢堅毅|常見的名字
de|Thomas|湯瑪斯|m|60,70||常見的名字
de|Michael|米夏埃爾|m|60,70||常見的名字
de|Andreas|安德烈亞斯|m|60,70|勇敢堅毅|常見的名字
de|Stefan|史蒂凡|m|60,70|成就|王冠
de|Frank|法蘭克|m|60|品德|常見的名字
de|Markus|馬庫斯|m|70|勇敢堅毅|常見的名字
de|Christian|克里斯蒂安|m|70,80||常見的名字
de|Sebastian|賽巴斯提安|m|80|品德|常見的名字
de|Alexander|亞歷山大|m|80,90|勇敢堅毅|保護者
de|Florian|弗洛里安|m|80|花草|「繁盛」
de|Tobias|托比亞斯|m|80,90|品德|「神是美善的」
de|Daniel|丹尼爾|m|80,90|品德|常見的名字
de|Jan|揚|m|90|珍愛祝福|常見的名字
de|Lukas|盧卡斯|m|90,00|光明希望|常見的名字
de|Leon|萊昂|m|00,10|勇敢堅毅|獅子
de|Finn|芬恩|m|00,10|光明希望|常見的名字
de|Jonas|約納斯|m|00|平安健康|「鴿子」
de|Ben|本|m|10|珍愛祝福|常見的名字
de|Elias|艾利亞斯|m|10|品德|常見的名字
de|Noah|諾亞|m|10|平安健康|安息
de|Anton|安東|m|old,10|成就|常見的名字
de|Matteo|馬泰奧|m|10|珍愛祝福|常見的名字
de|Siegfried|齊格菲|m|style|勇敢堅毅,平安健康|「勝利＋和平」，史詩英雄
de|Siegmund|齊格蒙德|m|style|勇敢堅毅|勝利＋保護
de|Dietrich|迪特里希|m|style|氣勢霸氣,成就|「人民的統治者」
de|Lothar|洛塔爾|m|style|勇敢堅毅,古風詩意|著名的戰士
de|Eberhard|艾伯哈德|m|style|勇敢堅毅|野豬般強壯
de|Ulrich|烏爾里希|m|style|成就,古風詩意|常見的名字
de|Konrad|康拉德|m|style|勇敢堅毅,智慧|勇敢的建言
de|Gerhard|格哈德|m|old|勇敢堅毅|長矛＋堅強
de|Reinhard|萊因哈德|m|style|智慧,勇敢堅毅|建言＋堅強
de|Albrecht|阿爾布雷希特|m|style|成就|高貴而光明
de|Leopold|利奧波德|m|style|勇敢堅毅|人民中勇敢者
de|Ludwig|路德維希|m|old,style|勇敢堅毅,成就|著名的戰士
de|Gottfried|戈特弗里德|m|old|平安健康|神的和平
de|Arno|阿諾|m|style|勇敢堅毅|鷹
de|Benedikt|貝內迪克特|m|style|珍愛祝福|受祝福者
de|Valentin|瓦倫丁|m|style|平安健康,珍愛祝福|強健
de|Kaspar|卡斯帕|m|style|珍愛祝福,古風詩意|傳說中的賢士
de|Balduin|巴爾杜因|m|style|勇敢堅毅,古風詩意|勇敢的朋友
de|Falk|法爾克|m|style|勇敢堅毅|隼
de|Wieland|維蘭德|m|style|古風詩意,智慧|傳說中的鐵匠
de|Till|蒂爾|m|style|快樂|民間故事人物
de|Lorenz|羅倫茲|m|style|成就|月桂
de|Kilian|基利安|m|style|古風詩意|常見的名字
de|Raban|拉班|m|style|清冷神秘|烏鴉
de|Ruben|魯本|m|10|珍愛祝福|常見的名字
de|Maria|瑪麗亞|f|old,50|珍愛祝福|常見的名字
de|Ursula|烏爾蘇拉|f|old,50|勇敢堅毅|小母熊
de|Ingrid|英格麗|f|50|美麗優雅|常見的名字
de|Helga|赫爾嘉|f|old,50|品德|神聖的
de|Gisela|吉澤拉|f|old|古風詩意|誓約
de|Erika|艾莉卡|f|old,50|花草|石南花
de|Renate|蕾娜特|f|50|光明希望|重生
de|Monika|莫妮卡|f|50|智慧|常見的名字
de|Sabine|薩賓娜|f|60||常見的名字
de|Petra|佩特拉|f|60|勇敢堅毅|岩石
de|Andrea|安德莉亞|f|60|勇敢堅毅|常見的名字
de|Claudia|克勞迪亞|f|60,70||常見的名字
de|Susanne|蘇珊娜|f|60|花草|百合
de|Julia|尤莉亞|f|80,90|美麗優雅|常見的名字
de|Katharina|卡塔琳娜|f|80,style|品德|純潔
de|Christina|克莉絲提娜|f|80||常見的名字
de|Stefanie|史蒂芬妮|f|70,80|成就|常見的名字
de|Nicole|妮可|f|70|勇敢堅毅|常見的名字
de|Sarah|莎拉|f|80,90|成就|公主
de|Lena|蕾娜|f|90,00|光明希望|常見的名字
de|Lea|蕾亞|f|90,00||常見的名字
de|Laura|勞拉|f|90|成就|常見的名字
de|Hannah|漢娜|f|00,10|珍愛祝福|恩典
de|Mia|米雅|f|00,10|珍愛祝福|常見的名字
de|Emma|艾瑪|f|10||常見的名字
de|Sofia|索菲亞|f|10|智慧|常見的名字
de|Marie|瑪莉|f|00,10|珍愛祝福|常見的名字
de|Johanna|約翰娜|f|style|珍愛祝福|常見的名字
de|Clara|克拉拉|f|old,10|光明希望|明亮
de|Frieda|弗莉妲|f|old,10|平安健康|和平
de|Ida|伊妲|f|old,10|勇敢堅毅|勤勞
de|Liselotte|莉澤洛特|f|old|古風詩意,美麗優雅|常見的名字
de|Hedwig|海德薇|f|old|勇敢堅毅,古風詩意|戰鬥
de|Brunhilde|布倫希爾德|f|style|勇敢堅毅,氣勢霸氣|傳說中的女戰士
de|Kriemhild|克琳希德|f|style|氣勢霸氣,古風詩意|《尼伯龍根之歌》女主角
de|Gudrun|古德倫|f|style|清冷神秘,古風詩意|神之祕密
de|Sieglinde|齊格琳德|f|style|勇敢堅毅,古風詩意|勝利＋溫柔
de|Adelheid|阿德海德|f|style|品德,古風詩意|高貴的品格
de|Mathilde|瑪蒂爾德|f|style|勇敢堅毅|力量＋戰鬥
de|Friederike|弗里德莉克|f|style|平安健康|和平的統治者
de|Wilhelmine|威廉明妮|f|old|勇敢堅毅|常見的名字
de|Henriette|亨莉葉特|f|style|成就|常見的名字
de|Amalia|阿瑪莉亞|f|style|勇敢堅毅|勤勞
de|Elisabeth|伊莉莎白|f|old,style|珍愛祝福|神的誓約
de|Margarete|瑪格麗特|f|old|花草,珍愛祝福|珍珠
de|Lorelei|蘿蕾萊|f|style|清冷神秘,美麗優雅|萊茵河傳說中的女妖
de|Rosalinde|羅莎琳德|f|style|花草,美麗優雅|常見的名字
de|Edelgard|艾德爾加德|f|style|氣勢霸氣,古風詩意|高貴的守護
de|Irmgard|伊爾姆嘉德|f|old|古風詩意|常見的名字
de|Hildegard|希爾德嘉|f|style|智慧,勇敢堅毅|中世紀女學者之名
de|Walburga|瓦爾布加|f|style|清冷神秘,古風詩意|常見的名字
de|Linnea|琳妮亞|f|10,style|花草|北極花
de|Nele|妮樂|f|00|快樂|常見的名字
de|Paula|寶拉|f|10|品德|常見的名字
de|Ronja|羅妮亞|f|style|勇敢堅毅,自然|瑞典童書女主角
de|Luisa|露易莎|f|10|成就|常見的名字
de|Elke|艾爾克|f|style|品德|高貴
de|Wiebke|維布克|f|style|勇敢堅毅|常見的名字
de|Nika|妮卡|f|style|成就|勝利
de|Alva|阿爾瓦|f|style|清冷神秘|精靈
de|Sonne|索內|f|style|光明希望|太陽
de|Stern|施特恩|u|style|光明希望,清冷神秘|星星
de|Kim|金|u|90,style||常見的名字
de|Toni|托妮|u|style|快樂|常見的名字
de|Mika|米卡|u|10|快樂|常見的名字
de|Robin|羅賓|u|90,00|自然|常見的名字
de|Alex|亞歷克斯|u|style|勇敢堅毅|常見的名字
es|Antonio|安東尼奧|m|old,50,60|成就|常見的名字
es|José|荷西|m|old,50|成就|願神增添
es|Manuel|曼紐爾|m|old,50,60|珍愛祝福|神與我們同在
es|Francisco|法蘭西斯科|m|50,60|勇敢堅毅|自由的
es|Juan|胡安|m|old,50,60|珍愛祝福|神是仁慈的
es|David|大衛|m|70,80|珍愛祝福|受愛者
es|Javier|哈維爾|m|70,80|自然|巴斯克地名「新房子」
es|Daniel|達尼埃爾|m|80,90|品德|常見的名字
es|Carlos|卡洛斯|m|60,70|勇敢堅毅|常見的名字
es|Miguel|米格爾|m|60,70||常見的名字
es|Rafael|拉斐爾|m|50,60|平安健康|神治癒
es|Pedro|佩德羅|m|old,60|勇敢堅毅|岩石
es|Sergio|塞爾希奧|m|70,80||常見的名字
es|Adrián|阿德里安|m|90|自然|常見的名字
es|Álvaro|阿爾瓦羅|m|90,00|智慧|常見的名字
es|Hugo|烏戈|m|00,10|智慧|心智
es|Martín|馬丁|m|10|勇敢堅毅|戰神
es|Leo|萊奧|m|10|勇敢堅毅|獅子
es|Lucas|盧卡斯|m|10|光明希望|常見的名字
es|Diego|迭戈|m|00,10|智慧|常見的名字
es|Santiago|聖地牙哥|m|10,style|品德|聖雅各
es|Iván|伊凡|m|80,90|珍愛祝福|常見的名字
es|Rubén|魯本|m|80|珍愛祝福|常見的名字
es|Joaquín|華金|m|style|成就|常見的名字
es|Ignacio|伊格納西奧|m|style|氣勢霸氣|常連結「火」
es|Andrés|安德烈斯|m|style|勇敢堅毅|常見的名字
es|Fernando|費爾南多|m|60,style|勇敢堅毅|勇敢的旅人
es|Gonzalo|岡薩洛|m|style|勇敢堅毅|戰鬥
es|Rodrigo|羅德里戈|m|style|氣勢霸氣|榮耀的統治者
es|Alonso|阿隆索|m|style|勇敢堅毅|高貴且準備好
es|Lisandro|利桑德羅|m|style|勇敢堅毅|解放者
es|Leandro|雷安德羅|m|style|勇敢堅毅|常見的名字
es|Fabián|法比安|m|style||常見的名字
es|Emiliano|艾米利亞諾|m|10|勇敢堅毅|常見的名字
es|Maximiliano|馬克西米利亞諾|m|style|成就,氣勢霸氣|最偉大
es|Salvador|薩爾瓦多|m|style|平安健康|拯救者
es|Ángel|安赫爾|m|90,style|清冷神秘,品德|天使
es|Baltasar|巴爾塔薩|m|style|清冷神秘,古風詩意|傳說中的賢士
es|Gaspar|加斯帕|m|style|古風詩意,珍愛祝福|賢士之名
es|Melchor|梅爾喬|m|style|古風詩意,氣勢霸氣|賢士之名
es|Ramiro|拉米羅|m|style|智慧,古風詩意|常見的名字
es|Ulises|烏利塞斯|m|style|智慧,勇敢堅毅|奧德修斯
es|Orión|奧里翁|m|style|清冷神秘|獵戶座
es|Darío|達里奧|m|style|氣勢霸氣|古波斯王名
es|Valentín|瓦倫丁|m|style|平安健康|強健
es|Tadeo|塔德奧|m|style|品德|常見的名字
es|Cristóbal|克里斯托瓦爾|m|style|勇敢堅毅|常見的名字
es|Evaristo|艾瓦里斯托|m|old|古風詩意,品德|令人喜悅
es|Anselmo|安塞爾莫|m|old|古風詩意|神的保護
es|Fausto|福斯托|m|style|快樂,清冷神秘|幸運
es|Amadeo|阿馬德奧|m|style|珍愛祝福|愛神者
es|Isidro|伊西德羅|m|old|古風詩意|常見的名字
es|Paz|帕斯|f|style|平安健康|和平
es|Carmen|卡門|f|old,50,60|美麗優雅|常連結「歌、園」
es|María|瑪麗亞|f|old,50,60|珍愛祝福|常見的名字
es|Dolores|朵洛雷斯|f|old|清冷神秘|「哀傷」，宗教名
es|Pilar|碧拉爾|f|old,50|勇敢堅毅|柱子
es|Josefa|何塞法|f|old|成就|常見的名字
es|Isabel|伊莎貝爾|f|old,50|美麗優雅|常見的名字
es|Ana|安娜|f|60,70|珍愛祝福|恩典
es|Cristina|克里斯蒂娜|f|70,80||常見的名字
es|Marta|瑪爾塔|f|70,80|成就|常見的名字
es|Laura|勞拉|f|70,80,90|成就|月桂
es|Sofía|索菲亞|f|10|智慧|智慧
es|Martina|瑪蒂娜|f|00,10|勇敢堅毅|常見的名字
es|Paula|寶拉|f|90,00|品德|常見的名字
es|Julia|胡莉亞|f|10|美麗優雅|常見的名字
es|Valeria|瓦萊麗亞|f|10|平安健康,勇敢堅毅|強健
es|Emma|艾瑪|f|10||常見的名字
es|Daniela|丹妮埃拉|f|00,10|品德|常見的名字
es|Alba|阿爾芭|f|90,00|光明希望,清冷神秘|黎明
es|Sara|莎拉|f|80,90|成就|公主
es|Elena|艾蓮娜|f|70,80|光明希望|常見的名字
es|Raquel|拉蓋爾|f|70|美麗優雅|常見的名字
es|Silvia|席爾薇亞|f|70|自然|森林
es|Beatriz|碧翠絲|f|60,70|快樂|帶來幸福
es|Rocío|羅西奧|f|70,80|清冷神秘,自然|露水
es|Mercedes|梅塞德斯|f|old,50|品德|仁慈
es|Consuelo|孔蘇埃洛|f|old|平安健康|安慰
es|Amparo|安帕羅|f|old|平安健康|庇護
es|Remedios|雷梅迪奧斯|f|old|平安健康|療癒
es|Soledad|索萊達|f|style|清冷神秘|孤獨
es|Milagros|米拉格羅斯|f|style|光明希望,珍愛祝福|奇蹟
es|Luz|露絲|f|style|光明希望|光
es|Estrella|艾絲特蕾雅|f|style|光明希望,清冷神秘|星星
es|Luna|露娜|f|10|清冷神秘|月亮
es|Celeste|賽萊斯特|f|style|清冷神秘|天藍、天上的
es|Aurora|奧蘿拉|f|style|光明希望|黎明
es|Marisol|瑪麗索爾|f|style|自然,光明希望|海與太陽（組合名）
es|Nieves|尼耶韋斯|f|style|清冷神秘|雪
es|Mar|瑪爾|f|style|自然|海
es|Rosa|羅莎|f|old,50|花草|玫瑰
es|Azucena|阿蘇瑟娜|f|style|花草,品德|百合
es|Violeta|薇奧蕾塔|f|style|花草|紫羅蘭
es|Jazmín|哈絲敏|f|style|花草|茉莉
es|Dalia|達莉亞|f|style|花草|大理花
es|Camelia|卡梅莉亞|f|style|花草|山茶
es|Iris|伊莉絲|f|style|花草,光明希望|常見的名字
es|Flor|芙洛爾|f|style|花草|花
es|Ximena|希梅娜|f|10,style|勇敢堅毅,古風詩意|中世紀名，熙德之妻
es|Catalina|卡塔莉娜|f|style|品德|純潔
es|Inés|伊內絲|f|style|品德|純潔
es|Leonor|萊昂諾爾|f|style|氣勢霸氣,古風詩意|王后常用名
es|Urraca|烏拉卡|f|style|氣勢霸氣,古風詩意|中世紀女王之名
es|Jimena|希梅納|f|00|勇敢堅毅|常見的名字
es|Valentina|瓦倫蒂娜|f|10|勇敢堅毅,珍愛祝福|常見的名字
es|Renata|雷娜塔|f|10,style|光明希望|重生
es|Itziar|伊齊亞爾|f|style|自然|巴斯克女名
es|Ainhoa|艾諾雅|f|90,style|清冷神秘|巴斯克女名
es|Nerea|內蕾亞|f|90,style|自然,清冷神秘|常連結海精靈
es|Almudena|阿爾穆德娜|f|style|古風詩意|馬德里主保聖母名
es|Macarena|馬卡蕾娜|f|style|快樂|塞維亞聖母名
es|Salomé|莎樂美|f|style|平安健康,清冷神秘|平安
es|Casandra|卡珊德拉|f|style|清冷神秘,智慧|常見的名字
es|Ariadna|阿麗亞德娜|f|style|智慧,清冷神秘|常見的名字
es|Guadalupe|瓜達露佩|u|old,style|珍愛祝福|聖母名
es|Cielo|西耶洛|u|style|清冷神秘|天空
es|Reyes|雷耶斯|u|style|氣勢霸氣|「諸王」
it|Giuseppe|朱塞佩|m|old,50|成就|願神增添
it|Giovanni|喬凡尼|m|old,50,60|珍愛祝福|神是仁慈的
it|Antonio|安東尼奧|m|old,50,60|成就|常見的名字
it|Mario|馬里奧|m|old,50|勇敢堅毅|常見的名字
it|Francesco|法蘭切斯科|m|80,90,00|勇敢堅毅|自由的
it|Luigi|路易吉|m|old,50|勇敢堅毅|常見的名字
it|Roberto|羅貝托|m|60,70|成就|光榮明亮
it|Paolo|保羅|m|60,70|品德|謙小
it|Stefano|史蒂法諾|m|70|成就|王冠
it|Alessandro|亞歷山德羅|m|80,90,00|勇敢堅毅|保護者
it|Matteo|馬泰奧|m|90,00|珍愛祝福|神的禮物
it|Lorenzo|羅倫佐|m|00,10|成就|月桂
it|Davide|達維德|m|90|珍愛祝福|常見的名字
it|Simone|西蒙內|m|90|品德|聽見
it|Federico|費德里科|m|90,00|平安健康|和平的統治者
it|Gabriele|加布里埃萊|m|00,10|珍愛祝福|常見的名字
it|Riccardo|里卡爾多|m|00,10|勇敢堅毅|常見的名字
it|Tommaso|托馬索|m|10||雙胞胎
it|Edoardo|艾多亞多|m|10|成就|常見的名字
it|Giulio|朱利奧|m|style|美麗優雅|常見的名字
it|Enrico|恩里科|m|60|成就|家的統治者
it|Vittorio|維托里奧|m|old,style|成就,氣勢霸氣|勝利
it|Emanuele|艾曼紐萊|m|style|珍愛祝福|神與我們同在
it|Dante|但丁|m|style|古風詩意,智慧|詩人之名，意為「持久」
it|Raffaello|拉斐洛|m|style|平安健康,美麗優雅|畫家之名
it|Michelangelo|米開朗基羅|m|style|美麗優雅,清冷神秘|大天使米迦勒
it|Donatello|多那太羅|m|style|珍愛祝福,美麗優雅|贈予
it|Amadeo|阿瑪迪奧|m|style|珍愛祝福|愛神者
it|Aurelio|奧雷利奧|m|style|光明希望|金色
it|Valerio|瓦萊里奧|m|style|平安健康|強健
it|Massimo|馬西莫|m|60,70|成就|最大
it|Claudio|克勞迪奧|m|60||常見的名字
it|Fabrizio|法布里齊奧|m|style|成就|工匠
it|Orlando|奧蘭多|m|style|勇敢堅毅,古風詩意|史詩英雄
it|Ruggero|魯傑羅|m|style|勇敢堅毅,古風詩意|名矛
it|Tancredi|坦克雷迪|m|style|氣勢霸氣,古風詩意|中世紀騎士名
it|Corrado|科拉多|m|style|智慧|大膽的建言
it|Lucio|盧喬|m|style|光明希望|光
it|Ettore|艾托雷|m|style|勇敢堅毅|赫克特
it|Achille|阿基萊|m|style|勇敢堅毅,氣勢霸氣|阿基里斯
it|Ulisse|烏利塞|m|style|智慧|奧德修斯
it|Elia|艾利亞|m|10,style|品德|常見的名字
it|Nicolò|尼科洛|m|00,10|成就|人民的勝利
it|Cesare|切薩雷|m|style|氣勢霸氣|凱撒
it|Flavio|弗拉維奧|m|style|光明希望|金黃
it|Silvano|席爾瓦諾|m|style|自然|森林
it|Salvatore|薩爾瓦托雷|m|old,50|平安健康|拯救者
it|Vincenzo|文森佐|m|old,50|成就|征服
it|Pietro|彼耶特羅|m|10|勇敢堅毅|岩石
it|Filippo|菲利波|m|10|勇敢堅毅|愛馬者
it|Giorgio|喬治歐|m|50,style|自然|耕地者
it|Sandro|桑德羅|m|style|勇敢堅毅|常見的名字
it|Rocco|羅科|m|style|平安健康|休息
it|Romeo|羅密歐|m|style|清冷神秘,珍愛祝福|前往羅馬朝聖者；劇中戀人
it|Benvenuto|貝文努托|m|style|快樂|歡迎
it|Cosimo|科西莫|m|style|智慧,古風詩意|秩序
it|Ludovico|盧多維科|m|style|勇敢堅毅,古風詩意|常見的名字
it|Maria|瑪麗亞|f|old,50|珍愛祝福|常見的名字
it|Anna|安娜|f|old,50,60|珍愛祝福|恩典
it|Giuseppina|朱塞皮娜|f|old|成就|常見的名字
it|Rosa|蘿莎|f|old|花草|玫瑰
it|Angela|安傑拉|f|old,50|清冷神秘,品德|天使
it|Giovanna|喬凡娜|f|old,50|珍愛祝福|常見的名字
it|Teresa|泰瑞莎|f|old,50||常見的名字
it|Lucia|露琪亞|f|old,style|光明希望|光
it|Carla|卡拉|f|50|勇敢堅毅|常見的名字
it|Franca|法蘭卡|f|old|勇敢堅毅|自由
it|Paola|寶拉|f|60,70|品德|常見的名字
it|Laura|勞拉|f|60,70,80|成就|月桂
it|Francesca|法蘭切絲卡|f|80,90|勇敢堅毅|常見的名字
it|Elena|艾蕾娜|f|70,80|光明希望|常見的名字
it|Sara|莎拉|f|80,90|成就|常見的名字
it|Valentina|瓦倫蒂娜|f|80|勇敢堅毅,珍愛祝福|常見的名字
it|Chiara|琪亞拉|f|80,90,00|光明希望|清澈明亮
it|Federica|費德莉卡|f|80,90|平安健康|常見的名字
it|Silvia|席爾薇亞|f|70|自然|常見的名字
it|Giulia|朱莉亞|f|90,00,10|美麗優雅|常見的名字
it|Martina|瑪蒂娜|f|90,00|勇敢堅毅|常見的名字
it|Alice|阿莉切|f|10|品德|常見的名字
it|Ginevra|吉內芙拉|f|10,style|美麗優雅,清冷神秘|Guinevere 的義語形
it|Emma|艾瑪|f|10||常見的名字
it|Beatrice|貝亞特麗切|f|10,style|快樂,古風詩意|帶來幸福；《神曲》人物
it|Greta|葛蕾塔|f|10|珍愛祝福|常見的名字
it|Vittoria|維多莉亞|f|10,style|成就|勝利
it|Gaia|蓋亞|f|00,10|快樂,自然|歡快；大地女神
it|Noemi|諾艾米|f|10|快樂|愉悅
it|Bianca|比安卡|f|10,style|清冷神秘|白色
it|Viola|薇歐拉|f|10,style|花草,美麗優雅|紫羅蘭
it|Ludovica|盧多薇卡|f|10|勇敢堅毅|常見的名字
it|Matilde|瑪蒂爾德|f|10|勇敢堅毅|常見的名字
it|Arianna|阿麗安娜|f|90|智慧,清冷神秘|常見的名字
it|Eleonora|艾蕾歐諾拉|f|style|美麗優雅|常見的名字
it|Isabella|伊莎貝拉|f|style|美麗優雅|常見的名字
it|Ilaria|伊拉莉亞|f|80,90|快樂|歡快
it|Serena|瑟蕾娜|f|80,style|平安健康|寧靜
it|Stella|史黛拉|f|style|光明希望|星星
it|Luna|露娜|f|style|清冷神秘|月亮
it|Celeste|切萊斯特|u|style|清冷神秘|天上的
it|Alba|阿爾芭|f|style|光明希望|黎明
it|Perla|佩爾拉|f|style|珍愛祝福,美麗優雅|珍珠
it|Gemma|傑瑪|f|style|珍愛祝福,美麗優雅|寶石
it|Ambra|安布拉|f|style|光明希望,美麗優雅|琥珀
it|Giada|賈妲|f|90|美麗優雅|玉
it|Fiammetta|菲亞梅塔|f|style|氣勢霸氣,清冷神秘|小火焰
it|Fiorella|菲奧蕾拉|f|style|花草|小花
it|Margherita|瑪格麗塔|f|style|花草|雛菊
it|Iolanda|尤蘭達|f|old|花草,清冷神秘|紫花
it|Gelsomina|傑爾索米娜|f|style|花草|茉莉
it|Mimosa|米莫莎|f|style|花草,光明希望|含羞草、金合歡
it|Ortensia|歐爾滕西亞|f|style|花草,古風詩意|常連結繡球花
it|Isotta|伊索塔|f|style|清冷神秘,古風詩意|伊索德
it|Lavinia|拉薇妮亞|f|style|古風詩意,美麗優雅|羅馬傳說公主
it|Cassandra|卡珊德拉|f|style|清冷神秘,智慧|常見的名字
it|Diletta|迪蕾塔|f|style|珍愛祝福|心愛的
it|Allegra|阿蕾格拉|f|style|快樂|歡快
it|Gioia|喬雅|f|style|快樂|喜悅
it|Speranza|史佩蘭扎|f|style|光明希望|希望
it|Fortuna|佛圖娜|f|style|珍愛祝福,古風詩意|幸運女神
it|Ottavia|歐塔薇亞|f|style|氣勢霸氣,古風詩意|第八
it|Livia|利薇亞|f|style|古風詩意,美麗優雅|羅馬名
it|Flaminia|弗拉米妮亞|f|style|氣勢霸氣,古風詩意|古羅馬名
it|Selvaggia|瑟爾瓦賈|f|style|自然,氣勢霸氣|野性
it|Doralice|朵拉莉切|f|style|清冷神秘,古風詩意|常見的名字
ru|Сергей|謝爾蓋|m|50,60,70,80|品德|常見的名字
ru|Владимир|弗拉基米爾|m|old,50,60|氣勢霸氣,平安健康|常解為「統治世界／和平」
ru|Николай|尼古拉|m|old,50|成就|人民的勝利
ru|Максим|馬克西姆|m|90,00,10|成就|最大
ru|Артём|阿爾喬姆|m|00,10|平安健康|健康完好
ru|Даниил|丹尼爾|m|10|品德|常見的名字
ru|Кирилл|基里爾|m|00,10|成就|主人
ru|Никита|尼基塔|m|90,00|成就|勝利者
ru|Илья|伊利亞|m|90,00|品德|常見的名字
ru|Егор|葉戈爾|m|00,10|自然|耕地者
ru|Анатолий|阿納托利|m|old,50|光明希望|日出
ru|Борис|鮑里斯|m|old|勇敢堅毅|戰士
ru|Василий|瓦西里|m|old|氣勢霸氣|王者
ru|Григорий|格里戈里|m|old|智慧|警醒
ru|Игорь|伊戈爾|m|60,70|勇敢堅毅,古風詩意|古羅斯王公名
ru|Глеб|格列布|m|style|古風詩意|常見的名字
ru|Матвей|馬特維|m|10|珍愛祝福|神的禮物
ru|Марк|馬克|m|10|勇敢堅毅|常見的名字
ru|Тимур|帖木兒|m|style|勇敢堅毅,氣勢霸氣|「鐵」
ru|Богдан|波格丹|m|style|珍愛祝福|神所賜
ru|Владислав|弗拉季斯拉夫|m|style|成就,氣勢霸氣|統治＋榮耀
ru|Станислав|斯坦尼斯拉夫|m|style|成就|立下榮耀
ru|Вячеслав|維亞切斯拉夫|m|70|成就|更多榮耀
ru|Ярополк|雅羅波爾克|m|style|勇敢堅毅,古風詩意|熱烈的軍團
ru|Изяслав|伊賈斯拉夫|m|style|成就,古風詩意|獲得榮耀
ru|Радимир|拉季米爾|m|style|快樂,平安健康|喜悅＋和平
ru|Светозар|斯韋托扎爾|m|style|光明希望|光明照耀
ru|Любомир|柳博米爾|m|style|珍愛祝福,平安健康|愛好和平
ru|Добрыня|多布雷尼亞|m|style|品德,勇敢堅毅|善良，傳說勇士
ru|Демьян|傑米揚|m|style|古風詩意|常見的名字
ru|Платон|普拉東|m|style|智慧|柏拉圖
ru|Лука|盧卡|m|10|光明希望|常見的名字
ru|Савва|薩瓦|m|style|古風詩意|常見的名字
ru|Серафим|謝拉菲姆|m|style|清冷神秘,光明希望|熾天使
ru|Аркадий|阿爾卡季|m|50|自然,快樂|田園樂土
ru|Евгений|葉夫根尼|m|60,70|品德|出身良好
ru|Валерий|瓦列里|m|50,60|平安健康|強健
ru|Геннадий|根納季|m|50|成就|高貴
ru|Арсений|阿爾謝尼|m|10|勇敢堅毅|常見的名字
ru|Захар|扎哈爾|m|style|珍愛祝福|神記念
ru|Назар|納扎爾|m|style|清冷神秘|常見的名字
ru|Эмиль|埃米爾|m|style|勇敢堅毅|常見的名字
ru|Феликс|費利克斯|m|style|快樂|幸運
ru|Юлия|尤莉亞|f|80,90|美麗優雅|常見的名字
ru|Александра|亞歷山德拉|f|00,10|勇敢堅毅|常見的名字
ru|Дарья|達里亞|f|90,00,10|成就|常見的名字
ru|Полина|波琳娜|f|00,10|品德|常見的名字
ru|Алиса|阿麗莎|f|10|品德|高貴
ru|Ева|葉娃|f|10|快樂|生命
ru|Ксения|克謝尼雅|f|90,00|品德|好客
ru|Любовь|柳博芙|f|old,50|珍愛祝福|愛
ru|Нина|尼娜|f|old,50||常見的名字
ru|Галина|加琳娜|f|old,50|平安健康|寧靜
ru|Лидия|莉季婭|f|old,50|古風詩意|常見的名字
ru|Валентина|瓦蓮京娜|f|old,50|平安健康|強健
ru|Раиса|拉伊薩|f|old,50||常見的名字
ru|Тамара|塔瑪拉|f|old,50|美麗優雅|棕櫚樹
ru|Марина|瑪琳娜|f|70,80|自然|海的
ru|Оксана|奧克薩娜|f|70,80|品德|常見的名字
ru|Евгения|葉夫根尼婭|f|80|品德|常見的名字
ru|Вероника|薇羅妮卡|f|90,00,10|成就|常見的名字
ru|Кристина|克莉絲蒂娜|f|90||常見的名字
ru|Диана|季安娜|f|00|清冷神秘|月神
ru|Арина|阿麗娜|f|00,10|平安健康|常見的名字
ru|Варвара|瓦爾瓦拉|f|10|古風詩意|常見的名字
ru|Ульяна|烏里揚娜|f|10|美麗優雅|常見的名字
ru|Таисия|塔伊西婭|f|10|美麗優雅|常見的名字
ru|Милана|米蘭娜|f|10|珍愛祝福|可愛
ru|Кира|基拉|f|10|成就|常見的名字
ru|Есения|葉謝尼婭|f|10|自然|秋天的聯想
ru|Влада|弗拉達|f|style|氣勢霸氣|統治
ru|Любава|柳巴娃|f|style|珍愛祝福|可愛的（古斯拉夫名）
ru|Радмила|拉德米拉|f|style|快樂,珍愛祝福|喜悅可親
ru|Милослава|米洛斯拉娃|f|style|珍愛祝福,成就|可愛的榮耀
ru|Лада|拉達|f|style|美麗優雅,珍愛祝福|斯拉夫傳說中的美與愛
ru|Весна|薇斯娜|f|style|自然,光明希望|春天
ru|Зоряна|佐良娜|f|style|光明希望,清冷神秘|晨光
ru|Роксана|羅克薩娜|f|style|光明希望,美麗優雅|波斯語系「光亮」
ru|Эвелина|艾薇琳娜|f|style|美麗優雅|常見的名字
ru|Аврора|阿芙蘿拉|f|style|光明希望|黎明女神
ru|Нонна|儂娜|f|old|古風詩意|常見的名字
ru|Инесса|伊涅莎|f|style|品德|常見的名字
ru|Пелагея|佩拉蓋婭|f|style|自然,古風詩意|海洋
ru|Глафира|格拉菲拉|f|style|古風詩意,美麗優雅|優雅
ru|Серафима|謝拉菲瑪|f|style|清冷神秘,光明希望|熾天使
ru|Таисья|塔伊西雅|f|style|古風詩意|常見的名字
ru|Марфа|瑪爾法|f|old|古風詩意|常見的名字
ru|Фаина|法伊娜|f|old|光明希望|閃耀
ru|Алёна|阿廖娜|f|90,style|光明希望|常見的名字
ru|Майя|瑪雅|f|style|自然|五月
ru|Лилиана|莉莉安娜|f|style|花草|百合
ru|Роза|羅扎|f|old|花草|玫瑰
ru|Саша|薩沙|u|style|勇敢堅毅|Александр／Александра 的暱稱
ru|Женя|熱尼亞|u|style|快樂|Евгений／Евгения 的暱稱
ru|Валя|瓦利亞|u|style|快樂|暱稱
nd|Lars|拉爾斯|m|old,50,60|成就|月桂
nd|Anders|安德斯|m|50,60,70|勇敢堅毅|男子氣概
nd|Johan|約翰|m|old,style|珍愛祝福|常見的名字
nd|Karl|卡爾|m|old|勇敢堅毅|常見的名字
nd|Nils|尼爾斯|m|old,style|成就|常見的名字
nd|Per|佩爾|m|50|勇敢堅毅|岩石
nd|Olav|奧拉夫|m|old|古風詩意,成就|祖先的後代
nd|Magnus|馬格努斯|m|style|氣勢霸氣,成就|偉大
nd|Bjørn|比約恩|m|style|勇敢堅毅|熊
nd|Leif|萊夫|m|style|珍愛祝福,古風詩意|後裔
nd|Sven|斯文|m|style|勇敢堅毅|年輕戰士
nd|Axel|艾克賽爾|m|10,style|平安健康|常見的名字
nd|Oskar|奧斯卡|m|old,10|勇敢堅毅|神之矛
nd|Emil|埃米爾|m|10|勇敢堅毅|常見的名字
nd|William|威廉|m|10|勇敢堅毅|常見的名字
nd|Oliver|奧利佛|m|10|自然|常見的名字
nd|Elias|艾利亞斯|m|10|品德|常見的名字
nd|Aksel|阿克塞爾|m|10|平安健康|常見的名字
nd|Mikkel|米克爾|m|90||常見的名字
nd|Mads|麥茲|m|80,90|珍愛祝福|常見的名字
nd|Søren|索倫|m|style|品德|嚴肅
nd|Henrik|亨利克|m|70|成就|常見的名字
nd|Fredrik|弗雷德里克|m|80|平安健康|和平的統治者
nd|Gustav|古斯塔夫|m|old,style|氣勢霸氣|瑞典國王常用名
nd|Torbjørn|托比約恩|m|style|勇敢堅毅,氣勢霸氣|雷神＋熊
nd|Thor|索爾|m|style|氣勢霸氣,勇敢堅毅|雷神之名
nd|Odin|奧丁|m|style|氣勢霸氣,智慧|北歐主神
nd|Loki|洛基|m|style|清冷神秘,智慧|北歐詭計之神
nd|Balder|巴德爾|m|style|光明希望|光明之神
nd|Frey|弗雷|m|style|自然,成就|豐饒之神
nd|Tyr|提爾|m|style|勇敢堅毅,品德|戰與正義之神
nd|Heimdall|海姆達爾|m|style|清冷神秘,勇敢堅毅|守護彩虹橋的神
nd|Ragnar|拉格納|m|style|勇敢堅毅,氣勢霸氣|傳說中的維京英雄
nd|Sigurd|西格德|m|style|勇敢堅毅,古風詩意|屠龍英雄
nd|Gunnar|貢納爾|m|style|勇敢堅毅|戰士
nd|Ivar|伊瓦爾|m|style|勇敢堅毅,古風詩意|弓箭戰士
nd|Ulf|烏爾夫|m|style|勇敢堅毅|狼
nd|Arne|阿爾內|m|50|勇敢堅毅,自然|鷹
nd|Orm|奧姆|m|style|清冷神秘,古風詩意|蛇、龍
nd|Rune|魯內|m|style|清冷神秘,智慧|盧恩祕文
nd|Stig|斯蒂格|m|style|成就|漫遊者
nd|Sten|斯滕|m|style|勇敢堅毅,自然|石頭
nd|Eirik|艾里克|m|style|氣勢霸氣|常見的名字
nd|Håkon|霍康|m|style|成就,氣勢霸氣|高貴之子
nd|Halvard|哈爾瓦德|m|style|勇敢堅毅|岩石守衛
nd|Vidar|維達爾|m|style|勇敢堅毅,清冷神秘|沉默之神
nd|Frode|弗羅德|m|style|智慧|聰明
nd|Eskil|艾斯基爾|m|style|古風詩意|常見的名字
nd|Aron|阿倫|m|00|品德|常見的名字
nd|Aapo|阿波|m|style|古風詩意|芬蘭男名
nd|Eero|艾羅|m|style|氣勢霸氣|芬蘭語形的 Erik
nd|Ilmari|伊爾瑪利|m|style|清冷神秘,自然|芬蘭史詩中的鐵匠之神名
nd|Anna|安娜|f|old,style|珍愛祝福|常見的名字
nd|Karin|卡琳|f|50,60|品德|常見的名字
nd|Kristina|克莉絲蒂娜|f|70,style||常見的名字
nd|Ingrid|英格麗德|f|old,style|美麗優雅|常見的名字
nd|Sigrid|西格麗德|f|style|美麗優雅,勇敢堅毅|勝利與美麗
nd|Solveig|索爾薇格|f|style|光明希望,清冷神秘|常連結「太陽、力量」
nd|Ragnhild|拉格希爾德|f|style|勇敢堅毅,古風詩意|神諭＋戰鬥
nd|Gudrun|古德倫|f|old|清冷神秘,古風詩意|常見的名字
nd|Helga|海爾嘉|f|old|品德|神聖
nd|Hilde|希爾德|f|style|勇敢堅毅|戰鬥
nd|Randi|蘭迪|f|50|美麗優雅|常見的名字
nd|Tove|托薇|f|style|美麗優雅,珍愛祝福|常見的名字
nd|Turid|圖麗德|f|style|美麗優雅,清冷神秘|雷神之美
nd|Thyra|蒂拉|f|style|氣勢霸氣,古風詩意|古丹麥王后名
nd|Idunn|伊敦|f|style|清冷神秘,古風詩意|掌管青春蘋果的女神
nd|Frigg|芙麗格|f|style|智慧,氣勢霸氣|奧丁之妻
nd|Sif|希芙|f|style|美麗優雅,清冷神秘|金髮女神
nd|Skadi|斯卡蒂|f|style|清冷神秘,勇敢堅毅|冬與狩獵女神
nd|Nanna|南娜|f|style|珍愛祝福,清冷神秘|巴德爾之妻
nd|Saga|薩迦|f|style|智慧,古風詩意|故事；女神名
nd|Eira|艾拉|f|style|清冷神秘,平安健康|雪；療癒女神之名
nd|Embla|恩布拉|f|style|自然,古風詩意|神話中第一位女性
nd|Siv|希芙|f|style|美麗優雅|常見的名字
nd|Maja|瑪雅|f|10||常見的名字
nd|Elsa|艾爾莎|f|old,10|珍愛祝福|常見的名字
nd|Alma|阿爾瑪|f|10|品德|常見的名字
nd|Ella|艾拉|f|10|光明希望|常見的名字
nd|Nora|諾拉|f|10|光明希望|常見的名字
nd|Emilie|艾蜜莉|f|00|勇敢堅毅|常見的名字
nd|Sofie|蘇菲|f|00|智慧|常見的名字
nd|Ida|伊達|f|old,00|勇敢堅毅|勤勞
nd|Julie|尤莉|f|00|美麗優雅|常見的名字
nd|Mette|梅特|f|70|珍愛祝福,美麗優雅|珍珠
nd|Hanne|漢娜|f|60|珍愛祝福|常見的名字
nd|Lene|蕾妮|f|70|光明希望|常見的名字
nd|Camilla|卡蜜拉|f|80||常見的名字
nd|Ylva|伊爾娃|f|style|勇敢堅毅,自然|母狼
nd|Ronja|朗雅|f|style|勇敢堅毅,自然|瑞典童書女主角
nd|Stina|史蒂娜|f|style||常見的名字
nd|Smilla|史蜜拉|f|style|清冷神秘|常見的名字
nd|Tuva|圖娃|f|style|自然,美麗優雅|草丘
nd|Vilde|薇爾德|f|00|自然,氣勢霸氣|野生
nd|Liva|莉娃|f|style|快樂|生命
nd|Disa|蒂莎|f|style|氣勢霸氣,清冷神秘|女神、女靈
nd|Aino|艾諾|f|style|清冷神秘,美麗優雅|芬蘭史詩女主角
nd|Kielo|琪耶蘿|f|style|花草,清冷神秘|芬蘭語「鈴蘭」
nd|Lumi|露米|f|style|清冷神秘,自然|芬蘭語「雪」
nd|Aurinko|奧林科|u|style|光明希望|芬蘭語「太陽」
nd|Tähti|塔赫蒂|f|style|光明希望,清冷神秘|芬蘭語「星」
nd|Meri|梅莉|f|style|自然|芬蘭語「海」
nd|Sisu|西蘇|u|style|勇敢堅毅|芬蘭語「堅毅」
nd|Taika|泰卡|f|style|清冷神秘|芬蘭語「魔法」
nd|Björk|碧約克|f|style|自然|冰島語「樺樹」
nd|Snær|斯奈爾|m|style|清冷神秘,自然|冰島語「雪」
nd|Hrafn|赫拉芬|m|style|清冷神秘,勇敢堅毅|古北歐語「渡鴉」
nd|Sol|索爾|f|style|光明希望|太陽
nd|Måne|莫內|u|style|清冷神秘|月亮
nd|Storm|史托姆|m|10|氣勢霸氣,自然|暴風雨
nd|Love|洛維|u|style|珍愛祝福|瑞典名
nd|Kim|金|u|80,style||常見的名字
nd|Robin|羅賓|u|90|自然|常見的名字
nd|Noor|諾爾|u|style|光明希望|常見的名字
es|Alex|亞歷克斯|u|style|勇敢堅毅|男女都可用的名字或暱稱
es|Ariel|阿里埃爾|u|style|清冷神秘|男女都可用的名字或暱稱
es|Noa|諾雅|u|style|平安健康|男女都可用的名字或暱稱
es|Andrea|安德烈亞|u|style|勇敢堅毅|男女都可用的名字或暱稱
es|Cris|克里斯|u|style|品德|男女都可用的名字或暱稱
es|Pau|保|u|style|平安健康|男女都可用的名字或暱稱
es|Trinidad|特立尼達|u|style|珍愛祝福|男女都可用的名字或暱稱
es|Rosario|羅薩里歐|u|style|珍愛祝福|男女都可用的名字或暱稱
es|Sol|索爾|u|style|光明希望|男女都可用的名字或暱稱
es|Amor|阿莫爾|u|style|珍愛祝福|男女都可用的名字或暱稱
es|Dani|達尼|u|style|快樂|男女都可用的名字或暱稱
es|Lúa|露雅|u|style|清冷神秘|男女都可用的名字或暱稱
es|Yeray|耶萊|u|style|勇敢堅毅|男女都可用的名字或暱稱
es|Unai|烏奈|u|style|自然|男女都可用的名字或暱稱
es|Valle|巴耶|u|style|自然|男女都可用的名字或暱稱
es|Salud|薩露|u|style|平安健康|男女都可用的名字或暱稱
it|Nicola|尼可拉|u|style|成就|男女都可用的名字或暱稱
it|Sole|索蕾|u|style|光明希望|男女都可用的名字或暱稱
it|Noa|諾雅|u|style|平安健康|男女都可用的名字或暱稱
it|Ariel|阿里埃爾|u|style|清冷神秘|男女都可用的名字或暱稱
it|Mattia|馬蒂亞|u|style|珍愛祝福|男女都可用的名字或暱稱
it|Gioele|喬埃萊|u|style|品德|男女都可用的名字或暱稱
it|Cleo|克蕾歐|u|style|成就|男女都可用的名字或暱稱
it|Mia|米雅|u|style|珍愛祝福|男女都可用的名字或暱稱
it|Amore|阿莫雷|u|style|珍愛祝福|男女都可用的名字或暱稱
it|Nives|尼薇絲|u|style|清冷神秘|男女都可用的名字或暱稱
it|Fedele|費德雷|u|style|品德|男女都可用的名字或暱稱
it|Libero|利貝羅|u|style|勇敢堅毅|男女都可用的名字或暱稱
it|Azzurro|阿祖羅|u|style|自然|男女都可用的名字或暱稱
it|Rafaele|拉法艾雷|u|style|平安健康|男女都可用的名字或暱稱
ru|Валера|瓦列拉|u|style|平安健康|男女都可用的名字或暱稱
ru|Слава|斯拉瓦|u|style|成就|男女都可用的名字或暱稱
ru|Шура|舒拉|u|style|勇敢堅毅|男女都可用的名字或暱稱
ru|Паша|帕沙|u|style|品德|男女都可用的名字或暱稱
ru|Миша|米沙|u|style|快樂|男女都可用的名字或暱稱
ru|Гриша|格里沙|u|style|智慧|男女都可用的名字或暱稱
ru|Тоша|托沙|u|style|快樂|男女都可用的名字或暱稱
ru|Ася|阿霞|u|style|光明希望|男女都可用的名字或暱稱
ru|Вася|瓦夏|u|style|氣勢霸氣|男女都可用的名字或暱稱
ru|Юра|尤拉|u|style|自然|男女都可用的名字或暱稱
ru|Ника|妮卡|u|style|成就|男女都可用的名字或暱稱
ru|Лёля|廖麗亞|u|style|快樂|男女都可用的名字或暱稱
de|Sascha|薩沙|u|style|勇敢堅毅|男女都可用的名字或暱稱
de|Kai|凱|u|style|自然|男女都可用的名字或暱稱
de|Sam|山姆|u|style|品德|男女都可用的名字或暱稱
de|Jules|尤爾斯|u|style|美麗優雅|男女都可用的名字或暱稱
de|Charlie|查理|u|style|快樂|男女都可用的名字或暱稱
de|Quirin|奎林|u|style|清冷神秘|男女都可用的名字或暱稱
de|Noel|諾埃爾|u|style|珍愛祝福|男女都可用的名字或暱稱
de|Jona|約納|u|style|平安健康|男女都可用的名字或暱稱
de|Lou|露|u|style|光明希望|男女都可用的名字或暱稱
de|Maxi|麥西|u|style|成就|男女都可用的名字或暱稱
fr|Alix|阿利克絲|u|style|品德|男女都可用的名字或暱稱
fr|Lou|露|u|style|光明希望|男女都可用的名字或暱稱
fr|Noa|諾亞|u|style|平安健康|男女都可用的名字或暱稱
fr|Yaël|雅埃爾|u|style|勇敢堅毅|男女都可用的名字或暱稱
fr|Andréa|安德烈亞|u|style|勇敢堅毅|男女都可用的名字或暱稱
fr|Swann|斯萬|u|style|美麗優雅|男女都可用的名字或暱稱
fr|Dominique|多明妮克|u|style|品德|男女都可用的名字或暱稱
fr|Maxence|馬克桑斯|u|style|成就|男女都可用的名字或暱稱
fr|Sasha|薩莎|u|style|勇敢堅毅|男女都可用的名字或暱稱
nd|Eli|艾利|u|style|品德|男女都可用的名字或暱稱
nd|Noa|諾亞|u|style|平安健康|男女都可用的名字或暱稱
nd|Billie|比莉|u|style|快樂|男女都可用的名字或暱稱
nd|Mio|米歐|u|style|珍愛祝福|男女都可用的名字或暱稱
nd|Charlie|查理|u|style|快樂|男女都可用的名字或暱稱
nd|Alex|亞力克斯|u|style|勇敢堅毅|男女都可用的名字或暱稱
nd|Tor|托爾|u|style|氣勢霸氣|男女都可用的名字或暱稱
nd|Ängel|恩耶爾|u|style|清冷神秘|男女都可用的名字或暱稱
nd|Elis|艾利斯|u|style|品德|男女都可用的名字或暱稱
nd|Nika|妮卡|u|style|成就|男女都可用的名字或暱稱
kr|지원|Ji-won（常見漢字或音譯：志源）|u|style|智慧|意思依所選漢字而定
kr|서진|Seo-jin（常見漢字或音譯：瑞眞）|u|style|品德|意思依所選漢字而定
kr|하람|Ha-ram（常見漢字或音譯：夏嵐）|u|style|自然|意思依所選漢字而定
kr|시원|Si-won（常見漢字或音譯：時源）|u|style|快樂|意思依所選漢字而定
kr|유하|Yu-ha（常見漢字或音譯：柔河）|u|style|自然|意思依所選漢字而定
kr|다온|Da-on（常見漢字或音譯：多溫）|u|style|光明希望|意思依所選漢字而定
kr|하랑|Ha-rang（常見漢字或音譯：夏朗）|u|style|快樂|意思依所選漢字而定
kr|도하|Do-ha（常見漢字或音譯：道河）|u|style|自然|意思依所選漢字而定
zh|如玉||f|classic|美麗優雅,品德|出自《詩經·秦風·小戎》「言念君子，溫其如玉」，形容人溫潤如玉
zh|宜室||f|classic|珍愛祝福,美麗優雅|取自《詩經·周南·桃夭》「宜其室家」，和順美滿
zh|若水||u|classic|智慧,品德|出自《道德經》「上善若水」
zh|握瑜||u|classic|品德,美麗優雅|出自《楚辭·九章·懷沙》「懷瑾握瑜兮」
zh|致遠||m|classic|智慧,成就|出自諸葛亮《誡子書》「非寧靜無以致遠」
zh|明志||m|classic|智慧,品德|出自諸葛亮《誡子書》「非淡泊無以明志」
zh|寧靜||u|classic|平安健康,智慧|出自諸葛亮《誡子書》
zh|淡泊||u|classic|品德,智慧|出自諸葛亮《誡子書》
zh|浮生||u|classic|清冷神秘,古風詩意|出自李白《春夜宴桃李園序》「浮生若夢」
zh|凌雲||m|classic|成就,氣勢霸氣|出自《史記·司馬相如列傳》「飄飄有凌雲之氣」
zh|鴻鵠||m|classic|成就,氣勢霸氣|出自《史記·陳涉世家》「燕雀安知鴻鵠之志哉」
zh|天行||m|classic|勇敢堅毅,成就|出自《周易》「天行健，君子以自強不息」
zh|厚德||m|classic|品德|出自《周易》「君子以厚德載物」
zh|載物||m|classic|品德|出自《周易》「君子以厚德載物」
zh|博文||m|classic|智慧|出自《論語》「博學於文」
zh|如意||u|style|珍愛祝福|吉祥話，心想事成
zh|予安||u|style|平安健康|給予平安
zh|嘉木||u|style|自然,品德|美好的樹木
zh|昭陽||u|style|光明希望|明亮的陽光
tw|明德||m|50,60|品德|台灣早期常見
tw|宥辰||m|10|平安健康|台灣近年常見
tw|奕辰||m|10|光明希望|台灣近年常見
tw|怡萱||f|90,00|快樂,花草|台灣常見
tw|芷晴||f|00,10|花草,光明希望|台灣常見
tw|梓晴||f|10|自然,光明希望|台灣近年常見
tw|品萱||f|10|花草,美麗優雅|台灣近年常見
tw|沐宸||u|10|平安健康,光明希望|台灣近年常見
cn|秀英||f|50,60|美麗優雅|中國大陸早期常見
cn|建國||m|50,60|成就,勇敢堅毅|中國大陸早期常見
cn|建平||m|50,60|平安健康,成就|中國大陸早期常見
cn|宇軒||m|00,10|成就|中國大陸熱門
cn|皓軒||m|10|光明希望|中國大陸熱門
cn|雨欣||f|00,10|自然,快樂|中國大陸熱門
cn|思雨||f|00,10|自然,智慧|中國大陸熱門
cn|子墨||u|10|智慧,古風詩意|中國大陸近年熱門
hk|嘉俊||m|80,90|成就|香港常見
hk|家樂||m|80,90|快樂|香港常見
hk|子聰||m|80,90|智慧|香港常見
hk|國強||m|60,70|勇敢堅毅|香港早期常見
hk|偉倫||m|70,80|成就|香港常見
hk|詠琪||f|80,90|智慧,美麗優雅|香港常見
hk|嘉敏||f|80,90|品德,智慧|香港常見
hk|婉婷||f|80,90|美麗優雅|香港常見
hk|梓謙||m|00,10|品德,智慧|香港近年常見
hk|曉彤||f|00,10|光明希望,快樂|香港近年常見
en|Isla|艾拉|f|style|自然|蘇格蘭島嶼名
en|Nora|諾拉|f|style|光明希望|Eleanor 或 Honora 的簡稱
en|Lydia|莉迪亞|f|style|古風詩意|聖經與古地名
en|Naomi|娜歐蜜|f|style|快樂|希伯來語「愉快、甜美」
en|Esther|以斯帖|f|old,style|勇敢堅毅|聖經人物，也解為「星星」
en|Anna|安娜|f|style|珍愛祝福|「恩典」
en|Eliza|伊萊莎|f|style|珍愛祝福|Elizabeth 的簡稱
en|Josephine|約瑟芬|f|style|成就|Joseph 的女性形
en|Eloise|艾洛伊絲|f|style|美麗優雅|古法語名，意思不確定
en|Matilda|瑪蒂爾達|f|style|勇敢堅毅|「戰場上的力量」
en|Jack|傑克|m|style|快樂|John 的暱稱
en|Felix|菲力克斯|m|style|快樂|拉丁語「幸運」
en|Oscar|奧斯卡|m|style|勇敢堅毅|古愛爾蘭語，常解為「鹿的朋友」
en|Alexander|亞歷山大|m|style|勇敢堅毅|「人類的保衛者」
en|Caleb|凱勒布|m|style|勇敢堅毅|聖經人物
en|Hugo|雨果|m|style|智慧|「心智、思想」
en|Jude|裘德|m|style|珍愛祝福|聖經人物，「讚美」
en|Remy|雷米|u|style|平安健康|法語名，源自「划槳者」
en|Elliot|艾略特|u|style|智慧|Elijah 的變化
en|Skyler|史凱勒|u|style|智慧|荷蘭語姓氏，「學者」
fr|Margot|瑪戈|f|style|珍愛祝福|Marguerite 的簡稱
fr|Mathilde|瑪蒂德|f|style|勇敢堅毅|「戰場上的力量」
fr|Joséphine|約瑟芬|f|style|成就|Joseph 的女性形
fr|Colette|柯萊特|f|style|成就|Nicolette 的簡稱
fr|Gabrielle|加布里埃爾|f|style|勇敢堅毅|Gabriel 的女性形
fr|Gabin|加賓|m|style|勇敢堅毅|Gabriel 的小稱
fr|Baptiste|巴蒂斯特|m|style|品德|「施洗者」
fr|Adrien|阿德里安|m|style|自然|「來自哈德里亞的人」
fr|Émile|艾米爾|m|style|成就|羅馬家族名 Aemilius
fr|Matthieu|馬修|m|style|珍愛祝福|「神的禮物」
fr|Nicky|尼奇|u|style|成就|Nicolas、Nicole 的暱稱
de|Emilia|艾蜜莉亞|f|style|成就|羅馬家族名 Aemilius
de|Lina|莉娜|f|style|美麗優雅|多種名字的簡稱
de|Marlene|瑪琳|f|style|珍愛祝福|Maria 與 Magdalene 的合成
de|Annika|安妮卡|f|style|珍愛祝福|Anna 的小稱
de|Leni|蕾妮|f|style|光明希望|Helene 或 Magdalena 的簡稱
de|Mathilda|瑪蒂爾達|f|style|勇敢堅毅|「戰場上的力量」
de|Luise|露易絲|f|style|成就|Louis 的女性形
de|Charlotte|夏洛特|f|style|美麗優雅|Charles 的女性形
de|Elsa|艾爾莎|f|style|品德|Elisabeth 的簡稱
de|Rosa|羅莎|f|style|花草|玫瑰
de|Lotte|洛特|f|style|美麗優雅|Charlotte 的簡稱
de|Theo|提奧|m|style|珍愛祝福|「神的禮物」
de|Jakob|雅各|m|style|珍愛祝福|希伯來語，常解為「跟隨者」
de|Moritz|莫里茨|m|style|勇敢堅毅|源自 Mauritius，「深色皮膚的人」
de|Johann|約翰|m|style|珍愛祝福|「神是仁慈的」
de|Konstantin|康斯坦丁|m|style|品德|「堅定不移」
de|Alexis|亞歷克西斯|u|style|勇敢堅毅|「保衛者」
es|Isabella|伊莎貝拉|f|style|珍愛祝福|Elizabeth 的變化，「神是我的誓言」
es|Camila|卡蜜拉|f|style|美麗優雅|羅馬家族名
es|Mariana|瑪麗安娜|f|style|珍愛祝福|Maria 與 Ana 的合成
es|Carolina|卡羅莉娜|f|style|成就|Carlos 的女性形
es|Margarita|瑪格麗塔|f|style|花草|雛菊、珍珠
es|Lorena|洛雷娜|f|style|自然|法國洛林地區名
es|Gabriela|加布里埃拉|f|style|勇敢堅毅|Gabriel 的女性形
es|Sebastián|塞巴斯蒂安|m|style|美麗優雅|「受尊敬的」
es|Nicolás|尼古拉斯|m|style|成就|「人民的勝利」
es|Ricardo|里卡多|m|style|勇敢堅毅|「強大的統治者」
es|Marcos|馬可斯|m|style|勇敢堅毅|與戰神 Mars 有關
es|Luciano|盧西亞諾|m|style|光明希望|「光」
es|Alexis|阿萊克西斯|u|style|勇敢堅毅|「保衛者」
it|Sofia|蘇菲亞|f|style|智慧|「智慧」
it|Elisa|艾莉莎|f|style|珍愛祝福|Elisabetta 的簡稱
it|Giorgia|喬琪雅|f|style|自然|「農夫、大地的工作者」
it|Caterina|卡特琳娜|f|style|品德|「純潔」
it|Angelica|安潔莉卡|f|style|珍愛祝福|「天使般的」
it|Giacomo|賈科莫|m|style|珍愛祝福|Jacob、James 的義大利形
it|Enzo|恩佐|m|style|勇敢堅毅|多種名字的簡稱
it|Niccolò|尼可羅|m|style|成就|「人民的勝利」
it|Cristian|克里斯蒂安|m|style|品德|「基督的追隨者」
it|Luce|盧切|u|style|光明希望|「光」
it|Fiore|菲奧雷|u|style|花草|「花」
it|Mare|馬雷|u|style|自然|「海」
ru|Георгий|Georgiy 格奧爾吉|m|style|自然|「農夫」
ru|Мирослав|Miroslav 米羅斯拉夫|m|style|平安健康|「和平與榮耀」
nd|Signe|西涅|f|style|成就|「新的勝利」
nd|Thea|蒂雅|f|style|珍愛祝福|Dorothea 的簡稱，「神的禮物」
nd|Emma|艾瑪|f|style|珍愛祝福|「完整」
nd|Ebba|艾芭|f|style|勇敢堅毅|古日耳曼語「力量」
nd|Alva|阿爾娃|f|style|清冷神秘|古北歐語「精靈」
nd|Selma|賽爾瑪|f|style|平安健康|可能來自「神的保護」
nd|Vilja|維爾雅|f|style|光明希望|「意願、希望」
nd|Helmi|赫爾米|f|style|美麗優雅|芬蘭語「珍珠」
nd|Aada|阿達|f|style|美麗優雅|芬蘭語名，Ada 的變化
nd|Viggo|維戈|m|style|勇敢堅毅|古北歐語「戰鬥」
nd|Matti|馬蒂|m|style|珍愛祝福|芬蘭語，Matthew 的形式
nd|Eino|艾諾|m|style|成就|芬蘭語名
nd|Aleksi|阿列克西|m|style|勇敢堅毅|芬蘭語，Alexander 的簡稱
nd|Kai|凱|u|style|自然|可指「海」
nd|Nore|諾雷|u|style|自然|可與「北方」有關
nd|Eir|埃爾|u|style|平安健康|北歐神話治癒女神
jp|陽向|ひなた Hinata|u|10,style|光明希望|向陽處
jp|瑛太|えいた Eita|m|00,10|光明希望|「瑛」有玉的光澤
jp|雅人|まさと Masato|m|70,80|美麗優雅|優雅
jp|剛|つよし Tsuyoshi|m|50,60|勇敢堅毅|剛強
jp|明|あきら Akira|u|old,50,style|光明希望|明亮
jp|潤|じゅん Jun|u|70,80,style|平安健康|潤澤
jp|桜|さくら Sakura|f|10,style|花草,美麗優雅|櫻花
jp|杏|あん An|f|10,style|花草|杏花
jp|彩|あや Aya|f|80,90,00|美麗優雅|色彩
jp|真由美|まゆみ Mayumi|f|70,80|品德,美麗優雅|真實、自由、美麗
jp|千代|ちよ Chiyo|f|old,style|古風詩意,珍愛祝福|千代，祝長壽
jp|花|はな Hana|f|10,style|花草|花
jp|月|つき Tsuki|u|10,style|清冷神秘|月亮
jp|雪|ゆき Yuki|f|style|清冷神秘|雪
jp|星|ほし Hoshi|u|10,style|光明希望|星星
jp|空|そら Sora|u|10,style|自然|天空
jp|海|うみ Umi|u|10,style|自然|大海
jp|悠|ゆう Yū|u|10,style|平安健康|悠然
jp|和|なごみ Nagomi|u|10,style|平安健康|和睦
jp|透|とおる Tōru|m|70,80,style|清冷神秘|透明、通透
kr|하준|Ha-jun（常見漢字：夏俊）|m|10|成就|依所選漢字而定
kr|지호|Ji-ho（常見漢字：智浩）|m|10|智慧|依所選漢字而定
kr|준우|Jun-u（常見漢字：俊宇）|m|10|成就|依所選漢字而定
kr|도현|Do-hyeon（常見漢字：道賢）|m|10|智慧,品德|依所選漢字而定
kr|민재|Min-jae（常見漢字：敏宰）|m|00,10|智慧|依所選漢字而定
kr|철수|Cheol-su（常見漢字：哲秀）|m|old,50,60|智慧|早年常見，依所選漢字而定
kr|예은|Ye-eun（常見漢字：藝恩）|f|00,10|珍愛祝福|依所選漢字而定
kr|영희|Yeong-hui（常見漢字：英姬）|f|old,50,60|美麗優雅|早年常見，依所選漢字而定
kr|단비|Dan-bi|f|style|平安健康|固有語「及時雨」
kr|새봄|Sae-bom|f|style|光明希望|固有語「新春」
en|Adelaide|阿德萊德|f|style|品德,美麗優雅|古日耳曼語「高貴的」
en|Imogen|伊莫珍|f|style|古風詩意|莎士比亞劇作《辛白林》中的人物
en|Cecilia|西西莉亞|f|style|古風詩意|音樂家的守護聖人
en|Cora|柯拉|f|style|美麗優雅|可能來自希臘語「少女」
en|Edith|伊蒂絲|f|old,style|平安健康|古英語「富足、戰爭」
en|Florence|佛蘿倫絲|f|old,style|花草,美麗優雅|拉丁語「盛開」
en|Gwen|關|f|style|光明希望|威爾斯語「白色、神聖」
en|Josie|喬西|f|style|快樂|Josephine 的暱稱
en|Kate|凱特|f|style|品德|「純潔」
en|Nell|奈兒|f|style|光明希望|Helen、Eleanor 的暱稱
en|Pearl|珀爾|f|old,style|珍愛祝福|珍珠
en|Rosalie|羅莎莉|f|style|花草|玫瑰花園
en|Tessa|泰莎|f|style|快樂|Theresa 的簡稱
en|Thea|西雅|f|style|珍愛祝福|希臘語「女神」
en|Una|烏娜|f|style|品德|拉丁語「一、唯一」
en|Vera|薇拉|f|style|品德|拉丁語「真實」
en|Winnie|溫妮|f|style|快樂|Winifred 的暱稱
en|Wilhelmina|威廉明娜|f|style|勇敢堅毅|William 的女性形
en|Albert|艾伯特|m|old,style|智慧|古日耳曼語「高貴而明亮」
en|Alfred|阿爾弗雷德|m|old,style|智慧|古英語「精靈的建議」
en|Archie|阿奇|m|style|勇敢堅毅|Archibald 的暱稱
en|Basil|巴西爾|m|style|氣勢霸氣|希臘語「國王」；也是羅勒的名字
en|Cedric|塞德里克|m|style|古風詩意|司各特小說中創造的名字
en|Edmund|艾德蒙|m|style|品德|古英語「富有的守護者」
en|Ernest|歐尼斯特|m|old,style|品德|「認真、誠懇」
en|Frederick|腓特烈|m|style|平安健康|「和平的統治者」
en|Harvey|哈維|m|style|勇敢堅毅|布列塔尼語「戰鬥的價值」
en|Hugh|休|m|style|智慧|「心智、精神」
en|Jasper|賈斯伯|m|style|美麗優雅|碧玉，「寶物保管者」
en|Kit|奇特|u|style|快樂|Christopher 或 Katherine 的暱稱
en|Lawrence|勞倫斯|m|style|成就|「桂冠」
en|Linus|萊納斯|m|style|古風詩意|希臘神話中的音樂家
en|Miles|邁爾斯|m|style|勇敢堅毅|「士兵」
en|Milo|米洛|m|style|平安健康|古日耳曼語，可能是「慈悲」
en|Nelson|尼爾森|m|style|成就|「尼爾的兒子」
en|Rufus|魯弗斯|m|style|勇敢堅毅|拉丁語「紅髮的」
en|Rupert|魯伯特|m|style|成就|Robert 的德語形，「閃耀的名聲」
en|Simon|西蒙|m|style|智慧|希伯來語「他聽見了」
en|Tobias|多比亞|m|style|品德|希伯來語「神是善的」
en|Vincent|文森|m|style|成就|拉丁語「征服」
en|Walter|華特|m|old,style|勇敢堅毅|「軍隊的統帥」
en|Wesley|衛斯理|m|style|自然|古英語「西邊的草地」
fr|Adèle|阿黛兒|f|style|品德|古日耳曼語「高貴」
fr|Agnès|阿涅絲|f|style|品德|希臘語「純潔」
fr|Anouk|阿努克|f|style|珍愛祝福|荷蘭語、法語中 Anna 的小稱
fr|Bénédicte|貝內迪克特|f|style|珍愛祝福|「受祝福的」
fr|Cécile|塞西爾|f|style|古風詩意|「盲者」或音樂守護聖人名
fr|Célia|塞莉亞|f|style|光明希望|「天空的」
fr|Diane|黛安|f|style|清冷神秘|羅馬月亮女神
fr|Elsa|艾爾莎|f|style|品德|Elisabeth 的簡稱
fr|Estelle|艾斯特爾|f|style|光明希望|「星星」
fr|Gisèle|吉賽兒|f|style|品德|古日耳曼語「誓言」
fr|Hélène|艾蓮|f|style|光明希望|「火炬、光」
fr|Irène|伊蓮|f|style|平安健康|希臘語「和平」
fr|Madeleine|馬德蓮|f|style|品德|抹大拉的馬利亞
fr|Nina|妮娜|f|style|珍愛祝福|多種名字的簡稱
fr|Odette|奧黛特|f|style|珍愛祝福|古日耳曼語「財富」
fr|Pauline|波琳|f|style|平安健康|Paul 的女性形
fr|Romane|羅馬娜|f|style|品德|「羅馬的」
fr|Sibylle|西碧爾|f|style|清冷神秘|古羅馬的女預言家
fr|Thaïs|泰伊絲|f|style|美麗優雅|古希臘名
fr|Yvonne|伊馮|f|old,style|自然|可能與紫杉木有關
fr|Zélie|澤莉|f|style|成就|聖母院修女名「熱忱」
fr|Achille|阿基爾|m|style|勇敢堅毅|希臘英雄阿基里斯
fr|Alphonse|阿方斯|m|style|勇敢堅毅|古日耳曼語「高貴而準備好」
fr|Auguste|奧古斯特|m|style|成就|拉丁語「崇高、威嚴」
fr|Bastien|巴斯蒂安|m|style|美麗優雅|Sébastien 的簡稱
fr|Benoît|貝諾瓦|m|style|珍愛祝福|「受祝福的」
fr|Cédric|塞德里克|m|style|古風詩意|司各特小說中創造的名字
fr|Damien|達米安|m|style|品德|希臘語「馴服」
fr|Emmanuel|埃曼紐爾|m|style|珍愛祝福|希伯來語「神與我們同在」
fr|Fabien|法比安|m|style|智慧|羅馬家族名 Fabius
fr|Gaël|蓋爾|m|style|成就|布列塔尼語「慷慨的王子」
fr|Henri|亨利|m|style|成就|「家園的統治者」
fr|Joachim|約阿希姆|m|style|珍愛祝福|「神所立」
fr|Léon|雷昂|m|style|勇敢堅毅|「獅子」
fr|Marius|馬里烏斯|m|style|勇敢堅毅|羅馬家族名
fr|Olivier|奧利維耶|m|style|平安健康|橄欖樹
fr|Rémy|雷米|m|style|平安健康|「划槳者」
fr|Timothée|蒂莫泰|m|style|品德|「敬神的人」
fr|Xavier|格札維爾|m|style|成就|巴斯克語「新房子」
de|Agnes|艾格內絲|f|style|品德|希臘語「純潔」
de|Amelie|阿梅莉|f|style|成就|「勤奮」
de|Antonia|安東妮亞|f|style|成就|羅馬家族名 Antonius
de|Bettina|貝緹娜|f|style|珍愛祝福|Elisabeth 的小稱
de|Cäcilia|采西莉亞|f|style|古風詩意|音樂守護聖人
de|Dorothea|多洛特亞|f|style|珍愛祝福|「神的禮物」
de|Franziska|弗蘭齊絲卡|f|style|品德|「自由的」
de|Gerda|葛爾達|f|style|平安健康|古北歐語「受保護者」
de|Henrike|亨麗克|f|style|成就|Heinrich 的女性形
de|Isabelle|伊莎貝爾|f|style|珍愛祝福|「神是我的誓言」
de|Josefine|約瑟芬|f|style|成就|Joseph 的女性形
de|Karolina|卡羅莉娜|f|style|成就|Karl 的女性形
de|Lucia|露西亞|f|style|光明希望|「光」
de|Magdalena|瑪格達蕾娜|f|style|品德|抹大拉的馬利亞
de|Nina|妮娜|f|style|珍愛祝福|多種名字的簡稱
de|Olivia|奧莉維亞|f|style|平安健康|橄欖樹
de|Regina|雷吉娜|f|style|氣勢霸氣|拉丁語「女王」
de|Theresa|特蕾莎|f|style|品德|可能與「收穫」有關
de|Valerie|瓦萊莉|f|style|平安健康|拉丁語「強壯、健康」
de|Bernhard|伯恩哈德|m|style|勇敢堅毅|「強壯如熊」
de|Clemens|克萊門斯|m|style|品德|拉丁語「仁慈」
de|Dominik|多米尼克|m|style|品德|「屬於主的」
de|Fabian|法比安|m|style|智慧|羅馬家族名 Fabius
de|Gregor|格雷戈爾|m|style|智慧|希臘語「警醒的」
de|Hannes|漢內斯|m|style|珍愛祝福|Johannes 的簡稱
de|Jörg|約克|m|style|自然|Georg 的變化，「農夫」
de|Julius|尤利烏斯|m|style|成就|羅馬家族名
de|Laurenz|勞倫茲|m|style|成就|「桂冠」
de|Marcel|馬塞爾|m|style|勇敢堅毅|與戰神 Mars 有關
de|Niklas|尼克拉斯|m|style|成就|「人民的勝利」
de|Philipp|菲利普|m|style|成就|「愛馬的人」
de|Raphael|拉斐爾|m|style|平安健康|「神治癒」
de|Samuel|薩穆埃爾|m|style|品德|「神聽見了」
de|Tim|提姆|m|style|品德|Timotheus 的簡稱
de|Vincent|文森特|m|style|成就|拉丁語「征服」
de|Xaver|克薩維爾|m|style|成就|巴斯克語「新房子」
es|Adela|阿德拉|f|style|品德|古日耳曼語「高貴」
es|Alicia|阿麗西亞|f|style|品德|「高貴」
es|Aitana|艾塔娜|f|style|自然|西班牙山名
es|Bárbara|芭芭拉|f|style|勇敢堅毅|「異鄉人」
es|Blanca|布蘭卡|f|style|美麗優雅|「白」
es|Clara|克拉拉|f|style|光明希望|「明亮」
es|Concepción|孔塞普西翁|f|style|珍愛祝福|聖母無原罪始胎
es|Dulce|杜爾塞|f|style|快樂|「甜美」
es|Eugenia|歐赫尼亞|f|style|品德|「出身高貴」
es|Fátima|法蒂瑪|f|style|珍愛祝福|阿拉伯語名，也是聖母顯靈地
es|Gloria|格洛莉亞|f|style|成就|「榮耀」
es|Irene|伊雷內|f|style|平安健康|希臘語「和平」
es|Lola|蘿拉|f|style|珍愛祝福|Dolores 的暱稱
es|Lidia|莉迪亞|f|style|古風詩意|古地名
es|Natalia|娜塔莉亞|f|style|珍愛祝福|「聖誕出生的」
es|Olalla|奧拉亞|f|style|智慧|「善於言詞」
es|Pía|皮婭|f|style|品德|「虔誠」
es|Rebeca|雷貝卡|f|style|品德|聖經人物
es|Sagrario|薩格拉里奧|f|style|品德|「聖所」
es|Tamara|塔馬拉|f|style|花草|希伯來語「棕櫚樹」
es|Vera|貝拉|f|style|品德|「真實、信仰」
es|Bruno|布魯諾|m|style|勇敢堅毅|古日耳曼語「棕色」
es|Cayetano|卡耶塔諾|m|style|平安健康|「來自蓋塔的人」
es|Damián|達米安|m|style|品德|「馴服」
es|Eduardo|愛德華多|m|style|品德|「富有的守護者」
es|Federico|費德里科|m|style|平安健康|「和平的統治者」
es|Gael|加埃爾|m|style|成就|布列塔尼語「慷慨的王子」
es|Héctor|赫克托|m|style|勇敢堅毅|希臘英雄赫克托
es|Íñigo|伊尼戈|m|style|勇敢堅毅|巴斯克語名
es|Jesús|赫蘇斯|m|style|珍愛祝福|「神拯救」
es|Lázaro|拉薩羅|m|style|平安健康|「神幫助」
es|Nacho|納喬|m|style|光明希望|Ignacio 的暱稱
es|Óscar|奧斯卡|m|style|勇敢堅毅|古愛爾蘭語名
es|Pelayo|佩拉約|m|style|勇敢堅毅|西班牙古名，意為「海」
es|Quique|基克|m|style|成就|Enrique 的暱稱
es|Tomás|托馬斯|m|style|智慧|「雙胞胎」
es|Vicente|比森特|m|style|成就|「征服」
it|Aida|阿伊達|f|style|品德|威爾第歌劇人物名
it|Antonella|安東內拉|f|style|成就|Antonia 的小稱
it|Bruna|布魯娜|f|style|自然|「棕色」
it|Camilla|卡米拉|f|style|品德|古羅馬少女侍奉者
it|Cecilia|切奇莉亞|f|style|古風詩意|音樂守護聖人
it|Dalia|達莉亞|f|style|花草|大理花
it|Eva|伊娃|f|style|平安健康|「生命」
it|Fabiana|法比亞娜|f|style|智慧|羅馬家族名 Fabius
it|Flora|弗洛拉|f|style|花草|羅馬花之女神
it|Gilda|吉爾達|f|style|珍愛祝福|可能來自「金色」
it|Ilenia|伊莉妮亞|f|style|美麗優雅|與「特洛伊」有關
it|Jessica|潔西卡|f|style|珍愛祝福|莎士比亞創造的名字
it|Lara|拉拉|f|style|快樂|可能來自「歡樂」
it|Marta|瑪爾塔|f|style|品德|亞蘭語「女主人」
it|Nadia|娜迪亞|f|style|光明希望|斯拉夫語「希望」
it|Olimpia|奧林匹亞|f|style|成就|「來自奧林匹斯山」
it|Rebecca|蕾貝卡|f|style|品德|聖經人物
it|Sabrina|薩布麗娜|f|style|自然|塞文河的古名
it|Tosca|托斯卡|f|style|古風詩意|普契尼歌劇名
it|Vera|薇拉|f|style|品德|「真實」
it|Adriano|阿德里亞諾|m|style|自然|「來自哈德里亞的人」
it|Bruno|布魯諾|m|style|勇敢堅毅|「棕色」
it|Carlo|卡洛|m|style|品德|「自由人」
it|Domenico|多梅尼科|m|style|品德|「屬於主的」
it|Elio|埃利奧|m|style|光明希望|希臘語「太陽」
it|Fabio|法比奧|m|style|智慧|羅馬家族名 Fabius
it|Guido|圭多|m|style|智慧|「引導者」
it|Italo|伊塔羅|m|style|品德|「義大利的」
it|Jacopo|雅各波|m|style|珍愛祝福|Jacob 的義大利形
it|Livio|李維奧|m|style|品德|羅馬家族名
it|Mauro|毛羅|m|style|勇敢堅毅|「摩爾人、深色的」
it|Nino|尼諾|m|style|珍愛祝福|多種名字的暱稱
it|Oreste|奧雷斯特|m|style|勇敢堅毅|希臘語「山上的人」
it|Rinaldo|里納爾多|m|style|勇敢堅毅|古日耳曼語「有智慧的統治者」
it|Sergio|賽爾吉奧|m|style|品德|羅馬家族名
it|Tiziano|提香|m|style|成就|羅馬名 Titianus
it|Umberto|翁貝托|m|style|成就|古日耳曼語「著名的巨人」
it|Valentino|瓦倫蒂諾|m|style|勇敢堅毅|拉丁語「強壯、健康」
ru|Агния|Agniya 阿格尼婭|f|style|品德|拉丁語「純潔」
ru|Аделина|Adelina 阿傑麗娜|f|style|品德|古日耳曼語「高貴」
ru|Бажена|Bazhena 巴熱娜|f|style|珍愛祝福|斯拉夫語「被渴望的」
ru|Боголюба|Bogolyuba 博戈柳巴|f|style|品德|「愛神的」
ru|Валерия|Valeriya 瓦列里婭|f|style|平安健康|拉丁語「強壯、健康」
ru|Венера|Venera 維納拉|f|style|美麗優雅|羅馬愛神維納斯
ru|Гелена|Gelena 蓋蓮娜|f|style|光明希望|「火炬、光」
ru|Доброслава|Dobroslava 多布羅斯拉娃|f|style|品德|「善良與榮耀」
ru|Ермолай|Ermolay 葉爾莫萊|m|style|成就|古名，「人民與市集」
ru|Забава|Zabava 扎巴娃|f|style|快樂|斯拉夫語「娛樂」
ru|Инга|Inga 英加|f|style|美麗優雅|古北歐語，豐饒之神 Ing
ru|Каролина|Karolina 卡羅莉娜|f|style|成就|Karl 的女性形
ru|Лариса|Larisa 拉麗莎|f|style|快樂|可能意為「海鷗」
ru|Маргарита|Margarita 瑪加麗塔|f|style|花草|雛菊、珍珠
ru|Пелагия|Pelageya 佩拉蓋婭|f|style|自然|希臘語「海」
ru|Рада|Rada 拉達|f|style|快樂|「喜悅」
ru|Тая|Taya 塔婭|f|style|品德|Taisiya 的簡稱
ru|Устинья|Ustinya 烏斯季尼婭|f|style|品德|「公正」
ru|Вадим|Vadim 瓦迪姆|m|style|勇敢堅毅|可能意為「爭論」
ru|Вениамин|Veniamin 韋尼阿明|m|style|珍愛祝福|「右手之子」
ru|Гавриил|Gavriil 加夫里爾|m|style|勇敢堅毅|「神是我的力量」
ru|Давид|David 大衛|m|style|珍愛祝福|「被愛的人」
ru|Елисей|Yelisey 葉利謝|m|style|珍愛祝福|「神是救恩」
ru|Лазарь|Lazar 拉扎爾|m|style|平安健康|「神幫助」
ru|Остап|Ostap 奧斯塔普|m|style|成就|烏克蘭名
ru|Родион|Rodion 羅季翁|m|style|成就|希臘語「羅德島的人」
ru|Семён|Semyon 謝苗|m|style|智慧|「神聽見了」
ru|Тихон|Tikhon 吉洪|m|style|平安健康|「幸運、命運」
ru|Ульян|Ulyan 烏利揚|m|style|成就|羅馬家族名 Julianus
ru|Фаддей|Faddey 法傑|m|style|勇敢堅毅|聖經使徒名
ru|Яромир|Yaromir 雅羅米爾|m|style|光明希望|「春天的和平」
nd|Agnes|阿格妮絲|f|style|品德|希臘語「純潔」
nd|Agnete|阿格內特|f|style|品德|Agnes 的北歐形
nd|Åse|奧瑟|f|style|平安健康|古北歐語「神」
nd|Astri|阿絲特麗|f|style|美麗優雅|「神所愛的美」
nd|Birgit|比爾吉特|f|style|勇敢堅毅|古北歐語「高貴、強大」
nd|Dagny|達格妮|f|style|光明希望|古北歐語「新的一天」
nd|Edda|艾達|f|style|古風詩意|古北歐詩集名
nd|Elin|艾琳|f|style|光明希望|Helen 的北歐形
nd|Frida|弗麗達|f|style|平安健康|「和平」
nd|Gerd|蓋爾德|f|style|自然|北歐神話女巨人，大地的象徵
nd|Gro|格羅|f|style|自然|古北歐語「生長」
nd|Hedda|赫達|f|style|勇敢堅毅|古日耳曼語「戰鬥」
nd|Inga|英加|f|style|美麗優雅|古北歐語，豐饒之神 Ing
nd|Jorunn|約倫|f|style|珍愛祝福|古北歐語「馬的愛」
nd|Kaisa|凱莎|f|style|品德|Katarina 的芬蘭形
nd|Lagertha|拉格莎|f|style|勇敢堅毅|北歐傳說女戰士
nd|Maren|瑪倫|f|style|自然|Maria 的變化，可指「海」
nd|Oda|奧達|f|style|成就|古日耳曼語「財富」
nd|Runa|盧娜|f|style|智慧,清冷神秘|古北歐語「祕密、盧恩文字」
nd|Tuuli|圖莉|f|style|自然|芬蘭語「風」
nd|Arvid|阿爾維德|m|style|勇敢堅毅|古北歐語「鷹與樹」
nd|Birger|比爾格|m|style|勇敢堅毅|古北歐語「救助者」
nd|Dag|達格|m|style|光明希望|古北歐語「白天」
nd|Einar|艾納|m|style|勇敢堅毅|古北歐語「獨自作戰的人」
nd|Fridtjof|弗里喬夫|m|style|平安健康|古北歐語「和平的盜賊」
nd|Geir|蓋爾|m|style|勇敢堅毅|古北歐語「長矛」
nd|Harald|哈拉爾|m|style|氣勢霸氣|古北歐語「軍隊的統治者」
nd|Jens|延斯|m|style|珍愛祝福|Johannes 的北歐形
nd|Knut|克努特|m|style|氣勢霸氣|古北歐語「結」
nd|Njord|尼奧爾德|m|style|自然|北歐神話海神
nd|Olaf|奧拉夫|m|style|成就|古北歐語「祖先的遺產」
nd|Rolf|羅爾夫|m|style|勇敢堅毅|Rudolf 的變化
nd|Sander|桑德|m|style|勇敢堅毅|Alexander 的簡稱
nd|Tarjei|塔耶|m|style|勇敢堅毅|挪威名
nd|Ulrik|烏爾里克|m|style|成就|古日耳曼語「遺產的統治者」
nd|Valdemar|瓦爾德馬|m|style|氣勢霸氣|古北歐語「有名的統治者」
nd|Väinö|瓦伊諾|m|style|智慧|芬蘭神話歌者名
nd|Jari|賈里|m|style|成就|芬蘭名，Jerry 的形式
jp|旭|あさひ Asahi|u|10,style|光明希望|朝日
jp|蛍|ほたる Hotaru|f|style|清冷神秘|螢火蟲
jp|玲奈|れいな Reina|f|00,10|美麗優雅|美玉與優雅
jp|梨花|りか Rika|f|00,10|花草|梨花
jp|瑞希|みずき Mizuki|u|00,10|珍愛祝福|吉祥、希望
jp|瑠奈|るな Runa|f|10|清冷神秘|月亮（Luna）
jp|奈々|なな Nana|f|90,00,10|美麗優雅|常用美好的漢字
jp|沙羅|さら Sara|f|00,10|花草|沙羅雙樹
jp|涼|りょう Ryō|u|00,10,style|平安健康|清涼
jp|樹里|じゅり Juri|f|90,00|自然|樹木與鄉里
jp|悠斗|ゆうと Yūto|m|00,10|品德,勇敢堅毅|悠然、北斗
jp|優斗|ゆうと Yūto|m|00,10|品德|溫柔、北斗
jp|龍也|たつや Tatsuya|m|80,90|勇敢堅毅|龍
jp|雄大|ゆうだい Yūdai|m|80,90|氣勢霸氣|雄偉
jp|慎吾|しんご Shingo|m|70,80|品德|謹慎
jp|貴史|たかし Takashi|m|70,80|成就|高貴的歷史
jp|智也|ともや Tomoya|m|80,90|智慧|智慧
jp|俊介|しゅんすけ Shunsuke|m|70,80|智慧|俊秀
jp|裕太|ゆうた Yūta|m|80,90|平安健康|寬裕
jp|淳|じゅん Jun|m|70,80|品德|淳樸
jp|守|まもる Mamoru|m|old,50|品德|守護
jp|忠|ただし Tadashi|m|old,50|品德|忠誠
jp|良子|よしこ Yoshiko|f|old,50|品德|善良
jp|久美子|くみこ Kumiko|f|60,70|美麗優雅|長久、美麗
jp|裕美|ひろみ Hiromi|f|70,80|美麗優雅|寬裕、美麗
jp|沙織|さおり Saori|f|80,90|美麗優雅|紗與織物
jp|萌|もえ Moe|f|90,00|自然|新芽
jp|梓|あずさ Azusa|f|90,00,style|自然,古風詩意|梓樹，古時用來製弓
jp|柚子|ゆず Yuzu|f|10|花草|柚子
jp|美羽|みう Miu|f|10|美麗優雅|美麗的羽毛
jp|心|こころ Kokoro|u|10,style|珍愛祝福|心
jp|一花|いちか Ichika|f|10|花草|一朵花
jp|茉莉|まり Mari|f|00,10|花草|茉莉花
jp|瑞|みずき Mizuki|u|10|珍愛祝福|吉祥
jp|薺|なずな Nazuna|f|style|花草|薺菜
kr|건|Geon（常見漢字：健）|m|10|平安健康|依漢字而定
kr|민성|Min-seong（常見漢字：敏成）|m|00,10|智慧|依所選漢字而定
kr|재민|Jae-min（常見漢字：宰民）|m|00,10|智慧|依所選漢字而定
kr|지성|Ji-seong（常見漢字：智成）|m|80,90|智慧|依所選漢字而定
kr|태오|Tae-o（常見漢字：太吾）|m|10|成就|依所選漢字而定
kr|이든|I-deun|u|10|平安健康|英文 Eden 的音譯名
kr|로하|Ro-ha|u|style|快樂|音譯名
kr|은채|Eun-chae（常見漢字：恩彩）|f|10|珍愛祝福|依所選漢字而定
kr|나은|Na-eun（常見漢字：娜恩）|f|10|珍愛祝福|依所選漢字而定
kr|유나|Yu-na（常見漢字：宥娜）|f|10|珍愛祝福|依所選漢字而定
kr|지안|Ji-an（常見漢字：智安）|u|10|智慧,平安健康|依所選漢字而定
kr|서현|Seo-hyeon（常見漢字：瑞賢）|f|00,10|智慧|依所選漢字而定
kr|예진|Ye-jin（常見漢字：藝珍）|f|00,10|美麗優雅|依所選漢字而定
kr|혜원|Hye-won（常見漢字：惠媛）|f|90,00|美麗優雅|依所選漢字而定
kr|수정|Su-jeong（常見漢字：秀貞）|f|70,80|美麗優雅|依所選漢字而定
kr|미정|Mi-jeong（常見漢字：美貞）|f|70,80|美麗優雅|依所選漢字而定
kr|정민|Jeong-min（常見漢字：正民）|u|90,00|品德|男女都可用
kr|진호|Jin-ho（常見漢字：振浩）|m|80,90|成就|依所選漢字而定
kr|상우|Sang-u（常見漢字：相宇）|m|80,90|成就|依所選漢字而定
kr|기철|Gi-cheol|m|old,50,60|智慧|早年常見
kr|말순|Mal-sun|f|old,50|品德|早年常見
kr|봄|Bom|f|style|自然|固有語「春天」
kr|여름|Yeo-reum|u|style|自然|固有語「夏天」
kr|겨울|Gyeo-ul|u|style|清冷神秘|固有語「冬天」
kr|해솔|Hae-sol|u|style|自然|固有語「太陽與松樹」
kr|푸름|Pu-reum|u|style|自然|固有語「青翠」
kr|초원|Cho-won（常見漢字：草原）|u|style|自然|草原
kr|라임|Ra-im|u|style|快樂|音譯名（青檸）
kr|소망|So-mang|f|style|光明希望|固有語「願望」
kr|누리|Nu-ri|u|style|自然|固有語「世界」
kr|온유|On-yu|u|style|品德|「溫柔」
zh|歲安||u|style|平安健康|祝歲歲平安
zh|清嘉||u|classic|美麗優雅|取「清」與「嘉」，皆為美好之意
zh|瑞雪||u|style|珍愛祝福,清冷神秘|瑞雪兆豐年
zh|朝露||u|style|自然,古風詩意|早晨的露水
zh|伯言||m|style|智慧,品德|古人字號常見
zh|仲謀||m|style|智慧|古人字號常見
zh|文若||u|style|智慧,古風詩意|古人字號常見
zh|子期||m|style|品德,古風詩意|取「伯牙子期」知音典故
zh|雲舒||u|style|自然,古風詩意|雲捲雲舒
tw|俊賢||m|60,70|品德,智慧|台灣常見
tw|文傑||m|70,80|智慧,成就|台灣常見
tw|冠霖||m|90,00|成就,自然|台灣常見
tw|宥安||m|10|平安健康|台灣近年常見
tw|郁文||u|80,90|智慧|台灣常見
tw|婉婷||f|80,90|美麗優雅|台灣常見
tw|欣潔||f|80,90|美麗優雅,品德|台灣常見
tw|庭瑄||f|00,10|美麗優雅|台灣常見
tw|沛璇||f|00,10|美麗優雅|台灣常見
cn|建雄||m|50,60|勇敢堅毅|中國大陸早期常見
cn|玉蘭||f|50,60|花草,美麗優雅|中國大陸早期常見
cn|海濤||m|70,80|自然,勇敢堅毅|中國大陸常見
cn|欣然||u|00,10|快樂|中國大陸熱門
cn|梓睿||m|00,10|智慧|中國大陸熱門
cn|可馨||f|00,10|快樂,花草|中國大陸熱門
hk|俊豪||m|80,90|成就|香港常見
hk|俊賢||m|70,80|品德,智慧|香港常見
hk|曉欣||f|80,90|光明希望,快樂|香港常見
hk|家欣||f|80,90|快樂|香港常見
hk|芷珊||f|80,90|花草,美麗優雅|香港常見
cn|愛華||f|50,60|珍愛祝福|中國大陸早期常見
cn|愛國||m|50,60|品德|中國大陸早期常見
cn|衛國||m|50,60|勇敢堅毅|中國大陸早期常見
cn|援朝||m|50|勇敢堅毅|中國大陸1950年代常見
cn|躍進||m|50,60|成就|中國大陸1950至60年代常見
cn|紅霞||f|60,70|光明希望|中國大陸常見
cn|麗萍||f|60,70|美麗優雅|中國大陸常見
cn|淑珍||f|50,60|品德,珍愛祝福|中國大陸常見
cn|桂蘭||f|50,60|花草|中國大陸早期常見
cn|國強||m|60,70|勇敢堅毅|中國大陸常見
cn|軍||m|60,70|勇敢堅毅|中國大陸常見
cn|濤||m|70,80|自然|中國大陸常見
cn|穎||f|80,90|智慧|中國大陸常見
cn|歡||u|80,90|快樂|中國大陸常見
cn|俊杰||m|80,90|成就|中國大陸常見
cn|嘉怡||f|90,00|快樂,美麗優雅|中國大陸熱門
cn|欣怡||f|90,00|快樂|中國大陸熱門
cn|雨涵||f|00,10|自然,智慧|中國大陸熱門
cn|子豪||m|00,10|成就|中國大陸熱門
cn|博文||m|00,10|智慧|中國大陸熱門
cn|俊熙||m|10|光明希望|中國大陸近年熱門
cn|沐晴||f|10|光明希望|中國大陸近年熱門
cn|知意||u|10|智慧,古風詩意|中國大陸近年熱門
cn|星辰||u|10|光明希望,清冷神秘|中國大陸近年熱門
cn|安然||u|10|平安健康|中國大陸近年熱門
hk|大文||m|50,60|智慧|香港早期常見
hk|志強||m|60,70|勇敢堅毅|香港早期常見
hk|美華||f|50,60|美麗優雅|香港早期常見
hk|麗芬||f|60,70|美麗優雅|香港早期常見
hk|偉雄||m|60,70|勇敢堅毅|香港早期常見
hk|少芬||f|60,70|美麗優雅|香港早期常見
hk|嘉雯||f|80,90|美麗優雅|香港常見
hk|嘉怡||f|80,90|快樂|香港常見
hk|詩敏||f|80,90|智慧|香港常見
hk|頌欣||f|80,90|快樂|香港常見
hk|俊文||m|70,80|智慧|香港常見
hk|家輝||m|70,80|光明希望|香港常見
hk|梓朗||m|00,10|光明希望|香港近年常見
hk|穎姿||f|90,00|美麗優雅|香港常見
hk|卓謙||m|00,10|品德|香港近年常見
tw|憲政||m|50,60|品德|台灣早期常見
tw|宗憲||m|50,60|品德|台灣早期常見
tw|麗珠||f|50,60|美麗優雅,珍愛祝福|台灣早期常見
tw|玉梅||f|old,50|花草|台灣早年常見
tw|瑞祥||m|50,60|珍愛祝福|台灣早期常見
tw|俊明||m|60,70|智慧,光明希望|台灣常見
tw|政宏||m|70,80|成就|台灣常見
tw|柏豪||m|80,90|成就|台灣常見
tw|胤廷||m|90,00|成就,品德|台灣常見
tw|宥勝||m|90,00|成就|台灣常見
tw|奕安||m|10|平安健康|台灣近年常見
tw|冠辰||m|10|成就,光明希望|台灣近年常見
tw|書涵||f|90,00|智慧,品德|台灣常見
tw|苡寧||f|10|平安健康|台灣近年常見
tw|芊妤||f|10|美麗優雅|台灣近年常見
tw|品涵||f|10|智慧,品德|台灣近年常見
zh|蘭舟||u|classic|古風詩意|出自柳永《雨霖鈴》「留戀處，蘭舟催發」
zh|輕舟||u|classic|自然,古風詩意|出自李白《早發白帝城》「輕舟已過萬重山」
zh|扁舟||u|classic|自然,古風詩意|出自蘇軾《前赤壁賦》「駕一葉之扁舟」
zh|碧落||u|classic|清冷神秘,古風詩意|出自白居易《長恨歌》「上窮碧落下黃泉」
zh|留白||u|style|智慧,古風詩意|繪畫與書法的留白手法
zh|聽風||u|style|自然,古風詩意|傾聽風聲的意境
zh|折柳||u|style|古風詩意|古人折柳送別的典故
zh|歸雁||u|style|自然,古風詩意|南來北往的大雁
zh|煮茶||u|style|平安健康,古風詩意|煮茶的閒適
zh|拾光||u|style|光明希望|拾起時光
zh|攬月||u|style|氣勢霸氣,古風詩意|取李白「欲上青天攬明月」
zh|凌波||f|classic|美麗優雅,古風詩意|出自曹植《洛神賦》「凌波微步，羅襪生塵」
zh|青衿||u|classic|智慧,古風詩意|出自《詩經·鄭風·子衿》「青青子衿」，指讀書人
zh|東籬||u|classic|自然,古風詩意|出自陶淵明《飲酒》「採菊東籬下」
zh|南山||u|classic|自然,古風詩意|出自陶淵明《飲酒》「悠然見南山」
zh|悠然||u|classic|平安健康,古風詩意|出自陶淵明《飲酒》「悠然見南山」
zh|桃源||u|classic|自然,古風詩意|出自陶淵明《桃花源記》
zh|歸去||u|classic|古風詩意|出自陶淵明《歸去來兮辭》
jp|悠人|はると Haruto|m|10|平安健康,品德|悠然的人
jp|陸斗|りくと Rikuto|m|10|勇敢堅毅|陸地、北斗
jp|蒼太|そうた Sōta|m|10|自然|蒼藍
jp|蒼真|そうま Sōma|m|10|自然,品德|蒼藍與真實
jp|奏太|そうた Sōta|m|10|古風詩意|奏樂
jp|奏斗|かなと Kanato|m|10|古風詩意|奏樂、北斗
jp|海翔|かいと Kaito|m|10|自然,勇敢堅毅|大海與飛翔
jp|大地|だいち Daichi|m|00,10|自然|大地
jp|朔太|さくた Sakuta|m|10|清冷神秘|新月
jp|昊|そら Sora|m|10|自然|廣闊的天
jp|晴|はる Haru|u|10,style|光明希望|晴天
jp|春|はる Haru|u|10,style|自然|春天
jp|陽斗|はると Haruto|m|10|光明希望|太陽、北斗
jp|陽太|ようた Yōta|m|10|光明希望|太陽
jp|日向|ひなた Hinata|u|10,style|光明希望|向陽處
jp|太陽|たいよう Taiyō|m|10|光明希望|太陽
jp|瑛斗|えいと Eito|m|10|光明希望|玉的光澤
jp|瑛人|えいと Eito|m|10|光明希望|玉的光澤
jp|瑛大|えいた Eita|m|10|光明希望|玉的光澤
jp|煌太|こうた Kōta|m|10|光明希望|閃耀
jp|光輝|こうき Kōki|m|00,10|光明希望|光輝
jp|航|わたる Wataru|m|10|勇敢堅毅|航行
jp|航平|こうへい Kōhei|m|00,10|勇敢堅毅|航行、平穩
jp|航太|こうた Kōta|m|10|勇敢堅毅|航行
jp|蓮斗|れんと Rento|m|10|自然|蓮花、北斗
jp|蓮太|れんた Renta|m|10|自然|蓮花
jp|涼太|りょうた Ryōta|m|00,10|平安健康|清涼
jp|涼介|りょうすけ Ryōsuke|m|90,00|平安健康|清涼
jp|優|ゆう Yū|u|10,style|品德|溫柔
jp|優太|ゆうた Yūta|m|00,10|品德|溫柔
jp|優希|ゆうき Yūki|u|00,10|品德,光明希望|溫柔、希望
jp|悠希|ゆうき Yūki|u|00,10|平安健康,光明希望|悠然、希望
jp|雄太|ゆうた Yūta|m|80,90|勇敢堅毅|雄壯
jp|勇気|ゆうき Yūki|m|80,90|勇敢堅毅|勇氣
jp|勇太|ゆうた Yūta|m|80,90|勇敢堅毅|勇敢
jp|大智|だいち Daichi|m|90,00|智慧|大智慧
jp|智|さとし Satoshi|m|70,80|智慧|智慧
jp|聡太|そうた Sōta|m|90,00|智慧|聰明
jp|賢|けん Ken|m|70,80|智慧|賢明
jp|賢人|けんと Kento|m|00,10|智慧|賢明的人
jp|健|たける Takeru|m|70,80|平安健康|健康
jp|健人|けんと Kento|m|00,10|平安健康|健康的人
jp|健斗|けんと Kento|m|00,10|平安健康|健康
jp|健司|けんじ Kenji|m|70,80|平安健康|健康
jp|健二|けんじ Kenji|m|50,60|平安健康|健康的次子
jp|健太郎|けんたろう Kentarō|m|80,90|平安健康|健康的長子
jp|太郎|たろう Tarō|m|old,50|成就|傳統長子名
jp|次郎|じろう Jirō|m|old,50|成就|傳統次子名
jp|三郎|さぶろう Saburō|m|old|成就|傳統三子名
jp|一郎|いちろう Ichirō|m|old,50|成就|傳統長子名
jp|二郎|じろう Jirō|m|old,50|成就|傳統次子名
jp|慎太郎|しんたろう Shintarō|m|60,70|品德|謹慎
jp|龍太郎|りゅうたろう Ryūtarō|m|80,90|勇敢堅毅|龍
jp|宗太郎|そうたろう Sōtarō|m|10|品德|宗旨
jp|大二郎|だいじろう Daijirō|m|60,70|成就|偉大的次子
jp|雄一|ゆういち Yūichi|m|60,70|勇敢堅毅|雄壯第一
jp|浩一|こういち Kōichi|m|50,60|品德|浩大
jp|隆一|りゅういち Ryūichi|m|50,60|成就|隆盛
jp|誠一|せいいち Seiichi|m|50,60|品德|誠實
jp|正義|まさよし Masayoshi|m|old,50|品德|正義
jp|正樹|まさき Masaki|m|70,80|品德|正直、樹木
jp|正人|まさと Masato|m|70,80|品德|正直的人
jp|正太|しょうた Shōta|m|90,00|品德|正直
jp|昌平|しょうへい Shōhei|m|70,80|成就|昌盛、平安
jp|雅樹|まさき Masaki|m|70,80|美麗優雅|優雅
jp|雅彦|まさひこ Masahiko|m|60,70|美麗優雅|優雅
jp|秀樹|ひでき Hideki|m|60,70|成就|優秀
jp|秀|しゅう Shū|u|style|成就|優秀
jp|英樹|ひでき Hideki|m|60,70|成就|英傑
jp|英二|えいじ Eiji|m|50,60|成就|英傑
jp|浩|ひろし Hiroshi|m|50,60|品德|浩大
jp|洋平|ようへい Yōhei|m|70,80|自然|海洋
jp|洋介|ようすけ Yōsuke|m|70,80|自然|海洋
jp|康介|こうすけ Kōsuke|m|70,80|平安健康|安康
jp|康太|こうた Kōta|m|90,00|平安健康|安康
jp|孝|たかし Takashi|m|old,50|品德|孝順
jp|孝行|たかゆき Takayuki|m|60,70|品德|孝行
jp|哲|てつ Tetsu|m|60,70|智慧|明哲
jp|哲平|てっぺい Teppei|m|70,80|智慧|明哲、平安
jp|敦|あつし Atsushi|m|60,70|品德|敦厚
jp|学|まなぶ Manabu|m|60,70|智慧|學習
jp|豪|ごう Gō|m|70,80|氣勢霸氣|豪邁
jp|剛志|つよし Tsuyoshi|m|70,80|勇敢堅毅|剛強的意志
jp|一樹|かずき Kazuki|m|80,90|自然|一棵樹
jp|和樹|かずき Kazuki|m|80,90|平安健康,自然|和平的樹
jp|和希|かずき Kazuki|u|90,00|平安健康,光明希望|和平、希望
jp|和真|かずま Kazuma|m|90,00|平安健康,品德|和平、真實
jp|和輝|かずき Kazuki|m|90,00|平安健康,光明希望|和平光輝
jp|拓真|たくま Takuma|m|90,00|成就,品德|開拓、真實
jp|拓|たく Taku|m|80,90|成就|開拓
jp|拓哉|たくや Takuya|m|80,90|成就|開拓
jp|駿|しゅん Shun|m|80,90|勇敢堅毅|駿馬
jp|俊|しゅん Shun|m|70,80|智慧|俊秀
jp|俊哉|としや Toshiya|m|70,80|智慧|俊秀
jp|隼|はやと Hayato|m|00,10|勇敢堅毅|隼（猛禽）
jp|瞬|しゅん Shun|m|90,00|快樂|瞬間
jp|岳|がく Gaku|m|80,90|氣勢霸氣|高山
jp|岳人|がくと Gakuto|m|10|氣勢霸氣|山岳
jp|海人|かいと Kaito|m|10|自然|海之人
jp|空太|くうた Kūta|m|10|自然|天空
jp|空斗|そらと Sorato|m|10|自然|天空、北斗
jp|天|てん Ten|u|10,style|氣勢霸氣|天
jp|星夜|せいや Seiya|u|10,style|清冷神秘|星夜
jp|星斗|せいと Seito|m|10|光明希望|星斗
jp|月斗|つきと Tsukito|m|10|清冷神秘|月亮
jp|龍|りゅう Ryū|m|80,90,00|氣勢霸氣|龍
jp|虎|とら Tora|m|style|氣勢霸氣|老虎
jp|鷹|たか Taka|m|style|氣勢霸氣|老鷹
jp|凌|りょう Ryō|u|10|氣勢霸氣|凌駕
jp|廉|れん Ren|m|10|品德|廉潔
jp|仁|じん Jin|m|80,90,style|品德|仁愛
jp|仁志|ひとし Hitoshi|m|70,80|品德|仁愛的意志
jp|信|しん Shin|m|60,70,style|品德|誠信
jp|信也|しんや Shin'ya|m|70,80|品德|誠信
jp|信二|しんじ Shinji|m|60,70|品德|誠信
jp|真|しん Shin|u|70,80|品德|真實
jp|真司|しんじ Shinji|m|70,80|品德|真實
jp|真一|しんいち Shin'ichi|m|60,70|品德|真實
jp|真也|しんや Shin'ya|m|70,80|品德|真實
jp|新|あらた Arata|m|10|光明希望|嶄新
jp|新太|しんた Shinta|m|10|光明希望|嶄新
jp|歩|あゆむ Ayumu|u|80,90,00|成就|步行前進
jp|歩夢|あゆむ Ayumu|u|10|成就|步步追夢
jp|夢|ゆめ Yume|u|10,style|光明希望|夢想
jp|叶太|かなた Kanata|m|10|光明希望|實現
jp|廉太郎|れんたろう Rentarō|m|10|品德|廉潔
jp|楓真|ふうま Fūma|m|10|自然|楓葉、真實
jp|楓太|ふうた Fūta|m|10|自然|楓葉
jp|桜介|おうすけ Ōsuke|m|10|花草|櫻花
jp|櫂|かい Kai|m|10,style|自然|船槳
jp|瑞樹|みずき Mizuki|u|00,10|珍愛祝福,自然|吉祥的樹
jp|瑞稀|みずき Mizuki|u|00,10|珍愛祝福|吉祥、稀有
jp|瑞貴|みずき Mizuki|u|00,10|珍愛祝福|吉祥、高貴
jp|柚|ゆず Yuzu|u|10|花草|柚子
jp|桃|もも Momo|f|10,style|花草|桃花
jp|桃子|ももこ Momoko|f|60,70,80|花草|桃子
jp|桃香|ももか Momoka|f|10|花草|桃花香氣
jp|桜子|さくらこ Sakurako|f|style|花草|櫻花之子
jp|桜花|おうか Ōka|f|10|花草|櫻花
jp|春花|はるか Haruka|f|10|花草|春天的花
jp|遥香|はるか Haruka|f|00,10|花草|遙遠的香氣
jp|遥奈|はるな Haruna|f|00,10|美麗優雅|遙遠
jp|春奈|はるな Haruna|f|00,10|花草|春天
jp|春香|はるか Haruka|f|80,90|花草|春天的香氣
jp|春菜|はるな Haruna|f|00,10|花草|春天的菜花
jp|夏美|なつみ Natsumi|f|80,90|美麗優雅|夏天、美麗
jp|夏希|なつき Natsuki|u|90,00|光明希望|夏天、希望
jp|夏帆|なつほ Natsuho|f|90,00|自然|夏天的帆
jp|夏菜|なつな Natsuna|f|00,10|自然|夏天
jp|秋穂|あきほ Akiho|f|00,10|自然|秋天的稻穗
jp|秋|あき Aki|u|style|自然|秋天
jp|冬花|とうか Tōka|f|10|清冷神秘|冬天的花
jp|冬|ふゆ Fuyu|u|style|清冷神秘|冬天
jp|雪音|ゆきね Yukine|f|10|清冷神秘|雪的聲音
jp|雪子|ゆきこ Yukiko|f|old,50|清冷神秘|雪
jp|美雪|みゆき Miyuki|f|60,70,80|美麗優雅,清冷神秘|美麗的雪
jp|雪奈|ゆきな Yukina|f|00,10|清冷神秘|雪
jp|風|ふう Fū|u|10,style|自然|風
jp|風花|ふうか Fūka|f|10|自然,清冷神秘|風中飄落的雪花
jp|風香|ふうか Fūka|f|10|自然|風與香氣
jp|雨音|あまね Amane|u|10|古風詩意|雨聲
jp|虹|にじ Niji|u|style|光明希望|彩虹
jp|虹花|にじか Nijika|f|10|光明希望,花草|彩虹與花
jp|彩乃|あやの Ayano|f|00,10|美麗優雅|色彩
jp|彩香|あやか Ayaka|f|90,00|美麗優雅|色彩與香氣
jp|綾香|あやか Ayaka|f|90,00|美麗優雅|綾羅與香氣
jp|綾乃|あやの Ayano|f|00,10|美麗優雅|綾羅
jp|綾|あや Aya|f|80,90|美麗優雅|綾羅
jp|文|ふみ Fumi|f|style|智慧|文章
jp|文香|ふみか Fumika|f|90,00|智慧,美麗優雅|文章與香氣
jp|文乃|ふみの Fumino|f|10|智慧|文章
jp|史|ふみ Fumi|u|style|智慧|歷史
jp|詩織|しおり Shiori|f|00,10|古風詩意|詩與織物
jp|詩乃|しの Shino|f|10|古風詩意|詩
jp|紫乃|しの Shino|f|10|清冷神秘|紫色
jp|紫陽花|あじさい Ajisai|f|style|花草|繡球花
jp|すみれ|すみれ Sumire|f|10,style|花草|紫羅蘭
jp|菖蒲|あやめ Ayame|f|style|花草|菖蒲
jp|牡丹|ぼたん Botan|f|style|花草,美麗優雅|牡丹
jp|梅|うめ Ume|f|old,style|花草|梅花
jp|梅子|うめこ Umeko|f|old|花草|梅花
jp|竹|たけ Take|u|old,style|品德,自然|竹子
jp|松|まつ Matsu|m|old,style|平安健康|松樹，象徵長壽
jp|鶴|つる Tsuru|u|old,style|平安健康|仙鶴，象徵長壽
jp|亀|かめ Kame|u|old,style|平安健康|烏龜，象徵長壽
jp|福|ふく Fuku|u|style|珍愛祝福|福氣
jp|福子|ふくこ Fukuko|f|old|珍愛祝福|福氣
jp|寿|ことぶき Kotobuki|u|old,style|平安健康|長壽
jp|寿子|ひさこ Hisako|f|old,50|平安健康|長壽
jp|久|ひさし Hisashi|m|old,50|平安健康|長久
jp|久美|くみ Kumi|f|60,70|美麗優雅|長久、美麗
jp|真理|まり Mari|f|60,70,80|智慧|真理
jp|真理子|まりこ Mariko|f|60,70|智慧|真理
jp|真希|まき Maki|f|80,90|光明希望|真實、希望
jp|真奈|まな Mana|f|90,00|品德,美麗優雅|真實
jp|真奈美|まなみ Manami|f|70,80|品德,美麗優雅|真實與美麗
jp|真菜|まな Mana|f|90,00|品德|真實
jp|真帆|まほ Maho|f|90,00|品德|真實的帆
jp|真琴|まこと Makoto|u|90,00|品德|真實的琴聲
jp|真子|まこ Mako|f|old,50|品德|真實
jp|麻美|あさみ Asami|f|80,90|美麗優雅|麻與美
jp|麻里|まり Mari|f|80,90|美麗優雅|麻與鄉里
jp|麻由|まゆ Mayu|f|80,90|美麗優雅|麻與緣由
jp|美穂|みほ Miho|f|70,80|美麗優雅|美麗的稻穗
jp|美香|みか Mika|f|70,80|美麗優雅|美麗的香氣
jp|美紀|みき Miki|f|70,80|美麗優雅|美麗的紀念
jp|美奈|みな Mina|f|80,90|美麗優雅|美麗
jp|美優|みゆ Miyu|f|00,10|美麗優雅,品德|美麗與溫柔
jp|美桜|みお Mio|f|10|美麗優雅,花草|美麗的櫻花
jp|美波|みなみ Minami|f|00,10|美麗優雅,自然|美麗的波浪
jp|美海|みうみ Miumi|f|10|美麗優雅,自然|美麗的海
jp|美琴|みこと Mikoto|f|00,10|美麗優雅,古風詩意|美麗的琴
jp|美結|みゆ Miyu|f|10|美麗優雅,珍愛祝福|美麗與結緣
jp|美緒|みお Mio|f|00,10|美麗優雅|美麗的線緒
jp|美鈴|みすず Misuzu|f|60,70|美麗優雅|美麗的鈴聲
jp|美和|みわ Miwa|f|70,80|美麗優雅,平安健康|美麗與和諧
jp|美和子|みわこ Miwako|f|60,70|美麗優雅,平安健康|美麗與和諧
jp|美智子|みちこ Michiko|f|old,50,60|美麗優雅,智慧|美麗與智慧
jp|智美|ともみ Tomomi|f|70,80|智慧,美麗優雅|智慧與美麗
jp|智恵|ちえ Chie|f|60,70|智慧|智慧
jp|知恵|ちえ Chie|f|60,70|智慧|智慧
jp|知子|ともこ Tomoko|f|50,60|智慧|智慧
jp|友子|ともこ Tomoko|f|old,50|珍愛祝福|朋友
jp|友美|ともみ Tomomi|f|70,80|珍愛祝福,美麗優雅|朋友與美麗
jp|友香|ともか Tomoka|f|80,90|珍愛祝福|朋友與香氣
jp|友|とも Tomo|u|style|珍愛祝福|朋友
jp|優子|ゆうこ Yūko|f|60,70|品德|溫柔
jp|優美|ゆうみ Yūmi|f|70,80|品德,美麗優雅|溫柔與美麗
jp|優奈|ゆうな Yūna|f|00,10|品德|溫柔
jp|優衣|ゆい Yui|f|00,10|品德,珍愛祝福|溫柔
jp|優香|ゆうか Yūka|f|80,90|品德|溫柔與香氣
jp|優月|ゆづき Yuzuki|f|10|品德,清冷神秘|溫柔的月
jp|優愛|ゆうあ Yūa|f|10|品德,珍愛祝福|溫柔與愛
jp|結子|ゆうこ Yūko|f|60,70|珍愛祝福|結緣
jp|愛子|あいこ Aiko|f|old,50|珍愛祝福|愛
jp|愛莉|あいり Airi|f|00,10|珍愛祝福|愛與茉莉
jp|愛梨|あいり Airi|f|00,10|珍愛祝福,花草|愛與梨花
jp|愛菜|まな Mana|f|00,10|珍愛祝福|愛
jp|愛華|あいか Aika|f|00,10|珍愛祝福|愛與華麗
jp|愛花|あいか Aika|f|00,10|珍愛祝福,花草|愛與花
jp|愛海|まなみ Manami|f|10|珍愛祝福,自然|愛與海
jp|愛未|あみ Ami|f|90,00|珍愛祝福|愛與未來
jp|亜美|あみ Ami|f|80,90|美麗優雅|亞與美
jp|亜紀|あき Aki|f|70,80|美麗優雅|亞與紀
jp|亜弥|あや Aya|f|80,90|美麗優雅|亞與彌
jp|亜子|あこ Ako|f|60,70|美麗優雅|亞
jp|有紗|ありさ Arisa|f|90,00|美麗優雅|擁有與紗
jp|有希|ゆき Yuki|f|80,90|光明希望|擁有希望
jp|有里|ゆり Yuri|f|80,90|平安健康|擁有與鄉里
jp|百合子|ゆりこ Yuriko|f|60,70|花草|百合花
jp|百合香|ゆりか Yurika|f|80,90|花草|百合花的香氣
jp|由香|ゆか Yuka|f|70,80|美麗優雅|緣由與香氣
jp|由紀|ゆき Yuki|f|70,80|智慧|緣由與紀
jp|由紀子|ゆきこ Yukiko|f|60,70|智慧|緣由與紀
jp|由希|ゆき Yuki|f|80,90|光明希望|緣由與希望
jp|由衣|ゆい Yui|f|80,90|珍愛祝福|緣由與衣
jp|由奈|ゆな Yuna|f|80,90|美麗優雅|緣由
jp|由佳|ゆか Yuka|f|70,80|美麗優雅|緣由與佳
jp|佳奈|かな Kana|f|90,00|美麗優雅|美好
jp|佳奈子|かなこ Kanako|f|80,90|美麗優雅|美好
jp|佳織|かおり Kaori|f|80,90|美麗優雅|美好與織
jp|香織|かおり Kaori|f|70,80|美麗優雅|香氣與織
jp|香|かおり Kaori|f|60,70|美麗優雅|香氣
jp|香奈|かな Kana|f|80,90|美麗優雅|香氣
jp|香澄|かすみ Kasumi|f|70,80|美麗優雅,清冷神秘|香氣與清澄
jp|香菜|かな Kana|f|00,10|美麗優雅|香氣
jp|加奈|かな Kana|f|80,90|美麗優雅|增添
jp|加奈子|かなこ Kanako|f|70,80|美麗優雅|增添
jp|加代子|かよこ Kayoko|f|50,60|美麗優雅|增添
jp|沙希|さき Saki|f|80,90|美麗優雅,光明希望|紗與希望
jp|咲|さき Saki|f|10,style|花草|綻放
jp|咲希|さき Saki|f|10|花草,光明希望|綻放的希望
jp|咲子|さきこ Sakiko|f|style|花草|綻放
jp|咲月|さつき Satsuki|f|10|花草|綻放
jp|咲菜|さな Sana|f|10|花草|綻放
jp|紗良|さら Sara|f|10|美麗優雅|紗與良
jp|紗季|さき Saki|f|80,90|美麗優雅|紗與季
jp|紗希|さき Saki|f|80,90|美麗優雅,光明希望|紗與希望
jp|紗枝|さえ Sae|f|70,80|美麗優雅|紗與枝
jp|紗代|さよ Sayo|f|70,80|美麗優雅|紗與世代
jp|紗菜|さな Sana|f|00,10|美麗優雅|紗
jp|紗奈|さな Sana|f|00,10|美麗優雅|紗
jp|沙耶|さや Saya|f|80,90|美麗優雅|紗與耶
jp|沙也加|さやか Sayaka|f|80,90|美麗優雅|紗與也
jp|さやか|さやか Sayaka|f|80,90|美麗優雅|清晰、明亮
jp|爽|さやか Sayaka|u|style|平安健康|清爽
jp|爽太|そうた Sōta|m|10|平安健康|清爽
jp|清美|きよみ Kiyomi|f|60,70|品德|清澈與美麗
jp|清子|きよこ Kiyoko|f|old,50|品德|清澈
jp|清乃|きよの Kiyono|f|old|品德|清澈
jp|清志|きよし Kiyoshi|m|60,70|品德|清澈的意志
jp|清太|せいた Seita|m|10|品德|清澈
jp|聖|ひじり Hijiri|u|10,style|品德|神聖
jp|聖子|せいこ Seiko|f|60,70|品德|神聖
jp|聖奈|せいな Seina|f|00,10|品德|神聖
jp|聖也|せいや Seiya|m|80,90|品德|神聖
jp|静|しずか Shizuka|u|style|平安健康|寧靜
jp|静子|しずこ Shizuko|f|old,50|平安健康|寧靜
jp|静乃|しずの Shizuno|f|old|平安健康|寧靜
jp|穏花|のどか Nodoka|f|10|平安健康,花草|平穩的花
jp|長閑|のどか Nodoka|f|style|平安健康|悠閒
jp|のどか|のどか Nodoka|f|90,00|平安健康|悠閒平和
jp|安奈|あんな Anna|f|80,90|平安健康|平安
jp|安子|やすこ Yasuko|f|old,50|平安健康|平安
jp|寧々|ねね Nene|f|10|平安健康|安寧
jp|穂乃香|ほのか Honoka|f|90,00|美麗優雅|稻穗的香氣
jp|穂香|ほのか Honoka|f|90,00|美麗優雅|稻穗的香氣
jp|穂|ほ Ho|u|style|自然|稻穗
jp|穂波|ほなみ Honami|f|10|自然|稻穗與波浪
jp|ほのか|ほのか Honoka|f|90,00|光明希望|隱隱約約的光
jp|ひなた|ひなた Hinata|u|10|光明希望|向陽處
jp|ひまり|ひまり Himari|f|10|光明希望,花草|向日葵
jp|向日葵|ひまわり Himawari|f|10,style|花草,光明希望|向日葵
jp|陽葵|ひまり Himari|f|10|花草,光明希望|陽光與向日葵
jp|陽菜乃|ひなの Hinano|f|10|花草|陽光
jp|陽芽|ひめ Hime|f|10|光明希望,自然|陽光與新芽
jp|陽奈|ひな Hina|f|10|光明希望|陽光
jp|陽花|はるか Haruka|f|10|光明希望,花草|陽光與花
jp|陽彩|ひいろ Hiiro|f|10|光明希望|陽光與色彩
jp|恵|めぐみ Megumi|f|60,70|珍愛祝福|恩惠
jp|恵美|えみ Emi|f|60,70|珍愛祝福|恩惠與美麗
jp|恵里|えり Eri|f|70,80|珍愛祝福|恩惠
jp|恵理子|えりこ Eriko|f|60,70|珍愛祝福,智慧|恩惠與道理
jp|恵太|けいた Keita|m|80,90|珍愛祝福|恩惠
jp|恵一|けいいち Keiichi|m|50,60|珍愛祝福|恩惠
jp|慶|けい Kei|m|style|珍愛祝福|慶賀
jp|慶太|けいた Keita|m|80,90|珍愛祝福|慶賀
jp|慶子|けいこ Keiko|f|50,60|珍愛祝福|慶賀
jp|圭|けい Kei|u|style|品德|玉圭
jp|圭太|けいた Keita|m|80,90|品德|玉圭
jp|圭介|けいすけ Keisuke|m|70,80|品德|玉圭
jp|圭吾|けいご Keigo|m|70,80|品德|玉圭
jp|桂|かつら Katsura|u|style|自然|桂樹
jp|桂子|けいこ Keiko|f|old,50|花草|桂花
jp|京|けい Kei|u|style|成就|京都、高大
jp|京介|きょうすけ Kyōsuke|m|70,80|成就|京都
jp|京太郎|きょうたろう Kyōtarō|m|80,90|成就|京都
jp|公平|こうへい Kōhei|m|60,70|品德|公平
jp|公子|きみこ Kimiko|f|old,50|品德|公正
jp|君子|きみこ Kimiko|f|old,50|品德|君子
jp|君|きみ Kimi|u|style|品德|君子
jp|貴|たかし Takashi|m|70,80|品德|高貴
jp|貴子|たかこ Takako|f|50,60|品德|高貴
jp|貴之|たかゆき Takayuki|m|70,80|品德|高貴
jp|貴大|たかひろ Takahiro|m|80,90|品德|高貴
jp|崇|たかし Takashi|m|60,70|品德|崇高
jp|孝太|こうた Kōta|m|80,90|品德|孝順
jp|孝介|こうすけ Kōsuke|m|70,80|品德|孝順
jp|孝明|たかあき Takaaki|m|60,70|品德|孝順
jp|千草|ちぐさ Chigusa|f|old,50,style|花草,自然|各種花草
jp|千春|ちはる Chiharu|f|60,70,80|自然|千個春天
jp|千冬|ちふゆ Chifuyu|f|style|清冷神秘|千個冬天
jp|千晴|ちはる Chiharu|f|00,10|光明希望|千個晴天
jp|千沙|ちさ Chisa|f|80,90|美麗優雅|千與紗
jp|千里|ちさと Chisato|f|60,70|成就|千里
jp|千聖|ちさと Chisato|f|00,10|品德|千與神聖
jp|千佳|ちか Chika|f|80,90|美麗優雅|千與佳
jp|千花|ちか Chika|f|00,10|花草|千朵花
jp|千優|ちひろ Chihiro|f|10|品德|千與溫柔
jp|千弘|ちひろ Chihiro|u|60,70|成就|千與廣大
jp|千歳|ちとせ Chitose|f|old,style|平安健康|千年
jp|千代美|ちよみ Chiyomi|f|60,70|美麗優雅|千代與美
jp|千恵|ちえ Chie|f|60,70|智慧|千與智慧
jp|千恵子|ちえこ Chieko|f|50,60|智慧|千與智慧
jp|千絵|ちえ Chie|f|70,80|美麗優雅|千與繪畫
jp|千鶴子|ちづこ Chizuko|f|old,50|平安健康|千隻鶴
jp|千種|ちぐさ Chigusa|f|old,style|花草|千種
jp|千穂|ちほ Chiho|f|70,80|自然|千與稻穗
jp|千帆|ちほ Chiho|f|00,10|自然|千艘帆船
jp|千紘|ちひろ Chihiro|f|00,10|智慧|千與廣闊
jp|千輝|ちあき Chiaki|f|10|光明希望|千道光輝
jp|千暁|ちあき Chiaki|u|10|光明希望|千個黎明
jp|千咲|ちさき Chisaki|f|10|花草|千朵綻放
jp|千紗|ちさ Chisa|f|80,90|美麗優雅|千與紗
jp|万里|まり Mari|f|style|成就|萬里
jp|万葉|まよ Mayo|f|style|古風詩意|萬葉，《萬葉集》
jp|万智|まち Machi|f|70,80|智慧|萬與智慧
jp|百花|ももか Momoka|f|10|花草|百花
jp|百恵|ももえ Momoe|f|50,60|珍愛祝福|百與恩惠
jp|百代|ももよ Momoyo|f|old|平安健康|百代
jp|八重|やえ Yae|f|old,style|花草|重瓣花
jp|八重子|やえこ Yaeko|f|old|花草|重瓣花
jp|八千代|やちよ Yachiyo|f|old|平安健康|八千代，長久
jp|十和子|とわこ Towako|f|60,70|平安健康|永遠
jp|永遠|とわ Towa|u|10|平安健康|永遠
jp|永|えい Ei|u|style|平安健康|長久
jp|永子|えいこ Eiko|f|old,50|平安健康|長久
jp|永美|ながみ Nagami|f|60,70|平安健康|長久與美麗
jp|悠久|ゆうく Yūku|u|style|平安健康|悠久
jp|悠子|ゆうこ Yūko|f|70,80|平安健康|悠然
jp|悠花|ゆうか Yūka|f|00,10|平安健康,花草|悠然的花
jp|悠奈|ゆうな Yūna|f|00,10|平安健康|悠然
jp|悠里|ゆうり Yūri|f|00,10|平安健康|悠然的鄉里
jp|悠月|ゆづき Yuzuki|f|10|平安健康,清冷神秘|悠然的月
jp|悠葵|ゆうき Yūki|u|10|平安健康,花草|悠然的葵
jp|梨奈|りな Rina|f|00,10|花草|梨
jp|梨央|りお Rio|f|00,10|花草|梨與中央
jp|梨沙|りさ Risa|f|80,90|花草|梨與沙
jp|莉奈|りな Rina|f|00,10|花草|茉莉
jp|莉央|りお Rio|f|00,10|花草|茉莉
jp|莉緒|りお Rio|f|00,10|花草|茉莉與線緒
jp|莉沙|りさ Risa|f|90,00|花草|茉莉與沙
jp|莉乃|りの Rino|f|10|花草|茉莉
jp|理恵|りえ Rie|f|70,80|智慧|道理與恩惠
jp|理沙|りさ Risa|f|80,90|智慧|道理與沙
jp|理奈|りな Rina|f|80,90|智慧|道理
jp|理子|りこ Riko|f|70,80|智慧|道理
jp|理央|りお Rio|f|00,10|智慧|道理
jp|里奈|りな Rina|f|80,90|平安健康|鄉里
jp|里美|さとみ Satomi|f|60,70|平安健康,美麗優雅|鄉里與美麗
jp|里穂|りほ Riho|f|80,90|平安健康|鄉里與稻穗
jp|里香|りか Rika|f|70,80|平安健康|鄉里與香氣
jp|里緒|りお Rio|f|00,10|平安健康|鄉里與線緒
jp|里桜|りお Rio|f|10|平安健康,花草|鄉里與櫻花
jp|琴|こと Koto|f|10,style|古風詩意|日本古琴
jp|琴子|ことこ Kotoko|f|old,50|古風詩意|日本古琴
jp|琴葉|ことは Kotoha|f|00,10|古風詩意|琴與葉
jp|琴美|ことみ Kotomi|f|80,90|古風詩意,美麗優雅|琴與美麗
jp|琴乃|ことの Kotono|f|00,10|古風詩意|琴
jp|琴羽|ことは Kotoha|f|10|古風詩意|琴與羽毛
jp|心美|ここみ Kokomi|f|10|珍愛祝福,美麗優雅|心與美麗
jp|心優|こゆ Koyu|f|10|珍愛祝福,品德|心與溫柔
jp|心咲|こころ Kokoro|f|10|珍愛祝福,花草|心與綻放
jp|心音|ここね Kokone|f|10|珍愛祝福,古風詩意|心跳的聲音
jp|心愛|ここあ Kokoa|f|10|珍愛祝福|心與愛
jp|心結|こゆ Koyu|f|10|珍愛祝福|心與結緣
jp|心陽|こはる Koharu|f|10|珍愛祝福,光明希望|心與陽光
jp|小百合|さゆり Sayuri|f|60,70,80|花草|小百合花
jp|小雪|こゆき Koyuki|f|style|清冷神秘|小雪
jp|小鳥|ことり Kotori|f|style|自然|小鳥
jp|小夏|こなつ Konatsu|f|style|自然|小夏
jp|小枝|さえ Sae|f|style|自然|小樹枝
jp|さゆり|さゆり Sayuri|f|60,70,80|花草|百合
jp|さくら|さくら Sakura|f|00,10|花草,美麗優雅|櫻花
jp|はな|はな Hana|f|10|花草|花
jp|ひな|ひな Hina|f|10|快樂|小雛
jp|ゆうな|ゆうな Yūna|f|00,10|品德|溫柔
jp|あかり|あかり Akari|f|00,10|光明希望|燈火
jp|灯|あかり Akari|u|10|光明希望|燈火
jp|明日香|あすか Asuka|f|80,90|光明希望|明日的香氣；也是古都名
jp|明日花|あすか Asuka|f|00,10|光明希望,花草|明日的花
jp|明日奈|あすな Asuna|f|00,10|光明希望|明日
jp|明菜|あきな Akina|f|70,80|光明希望|明亮的菜花
jp|明子|あきこ Akiko|f|50,60|光明希望|明亮
jp|明香|あすか Asuka|f|80,90|光明希望|明亮的香氣
jp|晶|あきら Akira|u|70,80|光明希望|晶亮
jp|晶子|あきこ Akiko|f|50,60|光明希望|晶亮
jp|晴子|はるこ Haruko|f|50,60|光明希望|晴天
jp|晴美|はるみ Harumi|f|60,70|光明希望,美麗優雅|晴天與美麗
jp|晴香|はるか Haruka|f|80,90|光明希望|晴天的香氣
jp|晴菜|はるな Haruna|f|00,10|光明希望|晴天
jp|晴奈|はるな Haruna|f|00,10|光明希望|晴天
jp|晴人|はると Haruto|m|10|光明希望|晴天的人
jp|晴翔|はると Haruto|m|10|光明希望,勇敢堅毅|晴天飛翔
jp|晴樹|はるき Haruki|m|80,90|光明希望,自然|晴天與樹木
jp|晴彦|はるひこ Haruhiko|m|60,70|光明希望|晴天
jp|春彦|はるひこ Haruhiko|m|60,70|自然|春天
jp|春人|はると Haruto|m|10|自然|春天的人
jp|春斗|はると Haruto|m|10|自然|春天、北斗
jp|春馬|はるま Haruma|m|80,90|自然,勇敢堅毅|春天與馬
jp|春太|はるた Haruta|m|10|自然|春天
jp|春翔|はると Haruto|m|10|自然,勇敢堅毅|春天飛翔
jp|春輝|はるき Haruki|m|10|自然,光明希望|春天光輝
jp|春子|はるこ Haruko|f|old,50|自然|春天
jp|春美|はるみ Harumi|f|60,70|自然,美麗優雅|春天與美麗
jp|春乃|はるの Haruno|f|10|自然|春天
jp|春日|かすが Kasuga|u|style|自然|春天的日子
jp|夏樹|なつき Natsuki|u|80,90|自然|夏天的樹
jp|夏子|なつこ Natsuko|f|60,70|自然|夏天
jp|夏海|なつみ Natsumi|f|90,00|自然|夏天的海
jp|夏実|なつみ Natsumi|f|80,90|自然|夏天的果實
jp|夏彦|なつひこ Natsuhiko|m|60,70|自然|夏天
jp|夏生|なつき Natsuki|u|80,90|自然|夏天出生
jp|夏月|なつき Natsuki|f|10|自然,清冷神秘|夏夜的月
jp|夏芽|なつめ Natsume|f|10|自然|夏天的新芽
jp|秋子|あきこ Akiko|f|old,50|自然|秋天
jp|秋人|あきと Akito|m|70,80|自然|秋天
jp|秋斗|あきと Akito|m|10|自然|秋天、北斗
jp|秋彦|あきひこ Akihiko|m|60,70|自然|秋天
jp|冬樹|ふゆき Fuyuki|m|70,80|清冷神秘|冬天的樹
jp|冬馬|とうま Tōma|m|00,10|清冷神秘,勇敢堅毅|冬天與馬
jp|冬真|とうま Tōma|m|10|清冷神秘|冬天
jp|冬子|ふゆこ Fuyuko|f|old,50|清冷神秘|冬天
jp|雪人|ゆきと Yukito|m|10|清冷神秘|雪
jp|雪斗|ゆきと Yukito|m|10|清冷神秘|雪、北斗
jp|雪菜|ゆきな Yukina|f|00,10|清冷神秘|雪菜
jp|雪花|ゆか Yuka|f|10|清冷神秘|雪花
jp|雪絵|ゆきえ Yukie|f|60,70|清冷神秘|雪與繪畫
jp|雪恵|ゆきえ Yukie|f|60,70|清冷神秘|雪與恩惠
jp|雪枝|ゆきえ Yukie|f|old|清冷神秘|雪與樹枝
jp|雪江|ゆきえ Yukie|f|old|清冷神秘|雪與江
jp|雪見|ゆきみ Yukimi|f|style|清冷神秘|賞雪
jp|雪景|ゆきかげ Yukikage|m|style|清冷神秘|雪景
jp|月子|つきこ Tsukiko|f|old|清冷神秘|月亮
jp|月乃|つきの Tsukino|f|10|清冷神秘|月亮
jp|月華|つきか Tsukika|f|style|清冷神秘,古風詩意|月華
jp|月見|つきみ Tsukimi|f|style|清冷神秘|賞月
jp|月夜|つくよ Tsukuyo|f|style|清冷神秘,古風詩意|月夜
jp|月菜|つきな Tsukina|f|10|清冷神秘|月亮
jp|月姫|つきひめ Tsukihime|f|style|清冷神秘|月之姬
jp|星奈|せな Sena|f|10|光明希望|星星
jp|星空|ほしぞら Hoshizora|u|style|清冷神秘|星空
jp|星花|せいか Seika|f|10|光明希望,花草|星與花
jp|星羅|せいら Seira|f|10|光明希望|星羅棋布
jp|星乃|ほしの Hoshino|f|10|光明希望|星星
jp|星来|せいら Seira|f|10|光明希望|星星到來
jp|星那|せな Sena|f|10|光明希望|星星
jp|星七|せな Sena|f|10|光明希望|星星
jp|星羽|せいは Seiha|f|10|光明希望|星與羽
jp|星矢|せいや Seiya|m|80,90|光明希望,勇敢堅毅|星與箭
jp|星哉|せいや Seiya|m|10|光明希望|星星
jp|星太|せいた Seita|m|10|光明希望|星星
jp|流星|りゅうせい Ryūsei|m|style|光明希望|流星
jp|昴|すばる Subaru|u|style|光明希望|昴星團
jp|彗|すい Sui|u|10,style|光明希望|彗星
jp|宙|そら Sora|u|10,style|自然|宇宙
jp|宙斗|そらと Sorato|m|10|自然|宇宙
jp|宇宙|うちゅう Uchū|u|style|自然|宇宙
jp|天馬|てんま Tenma|m|style|氣勢霸氣|天馬
jp|天翔|てんしょう Tenshō|m|style|勇敢堅毅|天空飛翔
jp|天音|てんね Tenne|u|10|古風詩意|天上的聲音
jp|天真|てんま Tenma|u|style|快樂|天真
jp|天太|てんた Tenta|m|10|氣勢霸氣|天
jp|天陽|てんよう Ten'yō|m|10|光明希望|天與太陽
jp|海音|かいと Kaito|m|10|自然,古風詩意|海的聲音
jp|海音|うみね Umine|f|10|自然,古風詩意|海的聲音
jp|海里|かいり Kairi|u|10|自然|海與鄉里
jp|海星|かいせい Kaisei|m|10|自然|海星
jp|海空|みく Miku|f|10|自然|海與天空
jp|海羽|みう Miu|f|10|自然|海與羽毛
jp|海奈|うみな Umina|f|10|自然|海
jp|海香|うみか Umika|f|10|自然|海的香氣
jp|海花|みか Mika|f|10|自然,花草|海與花
jp|海咲|みさき Misaki|f|10|自然|海與綻放
jp|海璃|かいり Kairi|u|10|自然|海
jp|湖|みずうみ Mizuumi|u|style|自然|湖泊
jp|湖々|ここ Koko|f|10|自然|湖泊
jp|泉|いずみ Izumi|u|style|自然|泉水
jp|泉美|いずみ Izumi|f|60,70|自然|泉水與美麗
jp|泉水|いずみ Izumi|f|style|自然|泉水
jp|水|みず Mizu|u|style|自然|水
jp|水月|みづき Mizuki|f|10|自然,清冷神秘|水中月
jp|水希|みずき Mizuki|u|10|自然|水與希望
jp|水奈|みずな Mizuna|f|10|自然|水
jp|水無|みなせ Minase|f|style|自然|水無
jp|川|かわ Kawa|u|style|自然|河川
jp|流|ながれ Nagare|m|style|自然|水流
jp|波|なみ Nami|f|style|自然|波浪
jp|波留|はる Haru|u|10|自然|波浪
jp|波瑠|はる Haru|f|10|自然|波浪與琉璃
jp|奈美|なみ Nami|f|70,80|美麗優雅|奈與美
jp|奈緒|なお Nao|f|80,90|美麗優雅|奈與線緒
jp|奈々子|ななこ Nanako|f|80,90|美麗優雅|美好
jp|奈津美|なつみ Natsumi|f|70,80|美麗優雅|奈津美
jp|奈保|なほ Naho|f|80,90|美麗優雅|奈與保
jp|奈央|なお Nao|f|80,90|美麗優雅|奈與中央
jp|奈月|なつき Natsuki|f|00,10|美麗優雅,清冷神秘|奈與月
jp|奈緒美|なおみ Naomi|f|70,80|美麗優雅|奈與美麗
jp|七瀬|ななせ Nanase|f|00,10|自然|七道水流
jp|七菜|ななな Nana|f|10|美麗優雅|七
jp|七葉|ななは Nanaha|f|10|自然|七片葉子
jp|七星|ななせ Nanase|f|10|光明希望|七星
jp|七緒|ななお Nanao|f|10|美麗優雅|七與線緒
jp|七|なな Nana|f|10|美麗優雅|七
jp|凛々子|りりこ Ririko|f|10|品德|凜然
jp|凛花|りんか Rinka|f|10|品德,花草|凜然的花
jp|凛音|りね Rine|f|10|品德,古風詩意|凜然的聲音
jp|凛子|りんこ Rinko|f|00,10|品德|凜然
jp|凛太郎|りんたろう Rintarō|m|10|品德|凜然
jp|凛久|りく Riku|m|10|品德|凜然
jp|凛翔|りんと Rinto|m|10|品德,勇敢堅毅|凜然飛翔
jp|凛人|りんと Rinto|m|10|品德|凜然
jp|倫子|りんこ Rinko|f|60,70|品德|倫理
jp|倫太郎|りんたろう Rintarō|m|10|品德|倫理
jp|倫|りん Rin|u|style|品德|倫理
jp|鈴香|すずか Suzuka|f|80,90|古風詩意|鈴與香氣
jp|鈴奈|すずな Suzuna|f|00,10|古風詩意|鈴
jp|鈴花|すずか Suzuka|f|10|古風詩意,花草|鈴與花
jp|鈴菜|すずな Suzuna|f|00,10|古風詩意|鈴
jp|鈴子|すずこ Suzuko|f|old,50|古風詩意|鈴
jp|鈴乃|すずの Suzuno|f|10|古風詩意|鈴
jp|音|おと Oto|u|10,style|古風詩意|聲音
jp|音羽|おとは Otoha|f|10|古風詩意|聲音與羽毛
jp|音葉|おとは Otoha|f|10|古風詩意|聲音與葉
jp|音々|ねね Nene|f|10|古風詩意|聲音
jp|音緒|ねお Neo|f|10|古風詩意|聲音與線緒
jp|音哉|おとや Otoya|m|style|古風詩意|聲音
jp|音弥|おとや Otoya|m|style|古風詩意|聲音
jp|奏音|かのん Kanon|f|10|古風詩意|演奏的聲音
jp|奏美|かなみ Kanami|f|10|古風詩意,美麗優雅|演奏與美麗
jp|奏汰|そうた Sōta|m|10|古風詩意|演奏
jp|奏人|かなと Kanato|m|10|古風詩意|演奏的人
jp|奏介|そうすけ Sōsuke|m|10|古風詩意|演奏
jp|奏多|かなた Kanata|u|10|古風詩意|演奏
jp|奏瑛|そうえい Sōei|m|10|古風詩意|演奏
jp|響也|きょうや Kyōya|m|80,90|古風詩意|回響
jp|響太|きょうた Kyōta|m|10|古風詩意|回響
jp|響香|きょうか Kyōka|f|80,90|古風詩意|回響與香氣
jp|歌|うた Uta|f|10,style|古風詩意|歌
jp|歌音|かのん Kanon|f|10|古風詩意|歌聲
jp|歌子|うたこ Utako|f|old|古風詩意|歌
jp|歌織|かおり Kaori|f|80,90|古風詩意|歌與織
jp|歌穂|かほ Kaho|f|80,90|古風詩意|歌與稻穗
jp|歌乃|うたの Utano|f|10|古風詩意|歌
jp|唄|うた Uta|u|10,style|古風詩意|歌謠
jp|笑|えみ Emi|f|10,style|快樂|微笑
jp|笑美|えみ Emi|f|80,90|快樂,美麗優雅|微笑與美麗
jp|笑里|えり Eri|f|80,90|快樂|微笑
jp|笑顔|えがお Egao|u|style|快樂|笑臉
jp|笑子|えみこ Emiko|f|old,50|快樂|微笑
jp|笑太|しょうた Shōta|m|10|快樂|微笑
jp|楽|がく Gaku|m|10,style|快樂|快樂
jp|楽々|ささ Sasa|f|10|快樂|快樂
jp|楽斗|がくと Gakuto|m|10|快樂|快樂
jp|楽人|がくと Gakuto|m|10|快樂|快樂
jp|喜|よし Yoshi|u|style|快樂|喜悅
jp|喜久子|きくこ Kikuko|f|old|快樂|喜悅與長久
jp|喜美子|きみこ Kimiko|f|50,60|快樂|喜悅與美麗
jp|喜一|きいち Kiichi|m|old|快樂|喜悅
jp|喜多|きた Kita|m|style|快樂|喜悅
jp|喜朗|よしろう Yoshirō|m|50,60|快樂|喜悅明朗
jp|喜代|きよ Kiyo|f|old|快樂|喜悅
jp|幸|さち Sachi|u|style|快樂|幸福
jp|幸太|こうた Kōta|m|80,90|快樂|幸福
jp|幸太郎|こうたろう Kōtarō|m|70,80|快樂|幸福
jp|幸一|こういち Kōichi|m|50,60|快樂|幸福
jp|幸介|こうすけ Kōsuke|m|70,80|快樂|幸福
jp|幸平|こうへい Kōhei|m|70,80|快樂|幸福
jp|幸輝|こうき Kōki|m|80,90|快樂,光明希望|幸福光輝
jp|幸樹|こうき Kōki|m|80,90|快樂,自然|幸福與樹木
jp|幸恵|さちえ Sachie|f|60,70|快樂,珍愛祝福|幸福與恩惠
jp|幸美|ゆきみ Yukimi|f|60,70|快樂,美麗優雅|幸福與美麗
jp|幸絵|さちえ Sachie|f|70,80|快樂|幸福與繪畫
jp|幸奈|さちな Sachina|f|00,10|快樂|幸福
jp|幸花|さちか Sachika|f|10|快樂,花草|幸福與花
jp|幸穂|さちほ Sachiho|f|70,80|快樂|幸福與稻穗
jp|幸代|さちよ Sachiyo|f|old,50|快樂|幸福
jp|幸世|さちよ Sachiyo|f|old,50|快樂|幸福
jp|幸男|さちお Sachio|m|old,50|快樂|幸福
jp|幸夫|ゆきお Yukio|m|old,50|快樂|幸福
jp|幸雄|ゆきお Yukio|m|50,60|快樂|幸福
jp|幸司|こうじ Kōji|m|60,70|快樂|幸福
jp|幸四郎|こうしろう Kōshirō|m|style|快樂|幸福
jp|晃|あきら Akira|m|70,80|光明希望|光亮
jp|晃太|こうた Kōta|m|80,90|光明希望|光亮
jp|晃司|こうじ Kōji|m|70,80|光明希望|光亮
jp|晃平|こうへい Kōhei|m|70,80|光明希望|光亮
jp|晃一|こういち Kōichi|m|60,70|光明希望|光亮
jp|晃子|あきこ Akiko|f|50,60|光明希望|光亮
jp|光太|こうた Kōta|m|80,90|光明希望|光
jp|光太郎|こうたろう Kōtarō|m|70,80|光明希望|光
jp|光一|こういち Kōichi|m|60,70|光明希望|光
jp|光希|みつき Mitsuki|u|10|光明希望|光與希望
jp|光輝|みつき Mitsuki|u|10|光明希望|光輝
jp|光里|ひかり Hikari|f|10|光明希望|光與鄉里
jp|光莉|ひかり Hikari|f|10|光明希望|光與茉莉
jp|光子|みつこ Mitsuko|f|old,50|光明希望|光
jp|光代|みつよ Mitsuyo|f|old,50|光明希望|光
jp|光彦|みつひこ Mitsuhiko|m|60,70|光明希望|光
jp|光司|こうじ Kōji|m|60,70|光明希望|光
jp|光平|こうへい Kōhei|m|70,80|光明希望|光
jp|光輔|こうすけ Kōsuke|m|80,90|光明希望|光與輔佐
jp|光樹|みつき Mitsuki|m|80,90|光明希望,自然|光與樹木
jp|明輝|あきてる Akiteru|m|60,70|光明希望|明亮光輝
jp|明彦|あきひこ Akihiko|m|60,70|光明希望|明亮
jp|明人|あきと Akito|m|70,80|光明希望|明亮的人
jp|明宏|あきひろ Akihiro|m|60,70|光明希望|明亮與寬廣
jp|明広|あきひろ Akihiro|m|60,70|光明希望|明亮與寬廣
jp|明男|あきお Akio|m|old,50|光明希望|明亮
jp|明夫|あきお Akio|m|old,50|光明希望|明亮
jp|明雄|あきお Akio|m|50,60|光明希望|明亮
jp|明久|あきひさ Akihisa|m|60,70|光明希望|明亮長久
jp|明典|あきのり Akinori|m|70,80|光明希望|明亮
jp|明憲|あきのり Akinori|m|70,80|光明希望|明亮
jp|明徳|あきのり Akinori|m|70,80|光明希望,品德|明亮與德行
jp|明宙|あきひろ Akihiro|m|10|光明希望|明亮與宇宙
jp|満|みつる Mitsuru|m|old,50|成就|圓滿
jp|満子|みつこ Mitsuko|f|old,50|成就|圓滿
jp|満里奈|まりな Marina|f|80,90|成就|圓滿
jp|満|まん Man|u|style|成就|圓滿
jp|豊子|とよこ Toyoko|f|old|成就|豐富
jp|豊彦|とよひこ Toyohiko|m|old,50|成就|豐富
jp|豊久|とよひさ Toyohisa|m|50,60|成就|豐富長久
jp|裕|ゆたか Yutaka|m|60,70|成就|寬裕
jp|裕介|ゆうすけ Yūsuke|m|70,80|成就|寬裕
jp|裕二|ゆうじ Yūji|m|60,70|成就|寬裕
jp|裕樹|ゆうき Yūki|m|80,90|成就,自然|寬裕與樹木
jp|裕也|ゆうや Yūya|m|80,90|成就|寬裕
jp|裕貴|ゆうき Yūki|m|80,90|成就,品德|寬裕與高貴
jp|裕太郎|ゆうたろう Yūtarō|m|80,90|成就|寬裕
jp|裕輔|ゆうすけ Yūsuke|m|80,90|成就|寬裕與輔佐
jp|裕香|ゆか Yuka|f|80,90|成就|寬裕與香氣
jp|裕美子|ひろみこ Hiromiko|f|60,70|成就|寬裕與美麗
jp|裕之|ひろゆき Hiroyuki|m|70,80|成就|寬裕
jp|裕昭|ひろあき Hiroaki|m|60,70|成就,光明希望|寬裕與昭明
jp|裕次郎|ゆうじろう Yūjirō|m|50,60|成就|寬裕
jp|大|だい Dai|m|80,90|成就|偉大
jp|大成|たいせい Taisei|m|10|成就|大成
jp|大雅|たいが Taiga|m|10|成就,美麗優雅|大雅
jp|大河|たいが Taiga|m|10|自然,成就|大河
jp|大吾|だいご Daigo|m|80,90|成就|偉大
jp|大悟|だいご Daigo|m|80,90|智慧|大悟
jp|大志|たいし Taishi|m|80,90|成就|大志
jp|大輔|だいすけ Daisuke|m|80,90|成就|偉大與輔佐
jp|大貴|だいき Daiki|m|80,90|成就,品德|偉大與高貴
jp|大祐|だいすけ Daisuke|m|80,90|成就|偉大與庇佑
jp|大空|おおぞら Ōzora|u|10|自然|大空
jp|大晴|たいせい Taisei|m|10|光明希望|大晴天
jp|大夢|ひろむ Hiromu|m|10|光明希望|大夢想
jp|大典|ひろのり Hironori|m|70,80|成就|偉大
jp|大紀|だいき Daiki|m|80,90|成就|偉大與紀
jp|大亮|だいすけ Daisuke|m|80,90|成就|偉大與明亮
jp|大樹|たいき Taiki|m|10|成就,自然|偉大的樹
jp|大記|だいき Daiki|m|80,90|成就|偉大與記錄
jp|大毅|だいき Daiki|m|80,90|成就|偉大與堅毅
jp|大剛|だいごう Daigō|m|70,80|成就|偉大與剛強
jp|大造|だいぞう Daizō|m|old|成就|偉大
en|Adam|亞當|m|old,70,80|品德|希伯來語「人、大地」；聖經第一個人
en|Aaron|亞倫|m|70,80,90|品德|希伯來名，常解為「崇高的」；摩西的哥哥
en|Abel|亞伯|m|old,style|品德|希伯來語「氣息」；聖經人物
en|Abraham|亞伯拉罕|m|old|成就|希伯來語「眾人之父」
en|Adrianne|艾德麗安|f|70,80|美麗優雅|Adrian 的女性形式，「來自亞德里亞」
en|Agatha|阿嘉莎|f|old|品德|希臘語「善良的」
en|Agnes|艾格妮絲|f|old|品德|希臘語「純潔的」
en|Aidan|艾登|m|90,00|光明希望|愛爾蘭語「小火焰」
en|Alan|艾倫|m|old,50,60|成就|語源可能為凱爾特語「岩石、英俊」
en|Alana|艾拉娜|f|80,90|美麗優雅|可能源自愛爾蘭語「孩子、寶貝」
en|Alastair|亞拉斯泰爾|m|style|勇敢堅毅|Alexander 的蘇格蘭形式，「人類的守護者」
en|Alberta|艾柏塔|f|old|成就|Albert 的女性形式，「高貴而光明」
en|Alden|奧爾登|m|style|智慧|古英語「老朋友、智者」
en|Alexa|亞莉莎|f|00,10|勇敢堅毅|Alexandra 的簡稱，「守護者」
en|Alexandra|亞歷山德拉|f|80,90|勇敢堅毅|希臘語「人類的守護者」
en|Alfie|阿爾菲|m|00,10|智慧|Alfred 的暱稱，「精靈的智慧」
en|Alison|艾莉森|f|70,80|品德|源自 Alice，「高貴」
en|Allegra|艾莉格拉|f|style|快樂|義大利語「快樂、輕快」
en|Alma|阿爾瑪|f|old|珍愛祝福|拉丁語「滋養的」；西班牙語「靈魂」
en|Alyssa|艾莉莎|f|90,00|花草|也是一種小白花（香雪球）的名字
en|Amara|阿瑪拉|f|10|珍愛祝福|語源多種，常解為「恩典、不朽」
en|Andrea|安德莉亞|f|70,80|勇敢堅毅|源自希臘語「男子氣概、勇敢」
en|Angela|安琪拉|f|60,70|珍愛祝福|希臘語「信使、天使」
en|Angelica|安潔莉卡|f|80,90|珍愛祝福|拉丁語「天使般的」
en|Annabel|安娜貝爾|f|style|美麗優雅|可能源自 Amabel「可愛的」
en|Annie|安妮|f|old|珍愛祝福|Anna 的暱稱，希伯來語「恩典」
en|Anthony|安東尼|m|50,60,70,80|成就|羅馬氏族名 Antonius
en|Antonia|安東妮亞|f|style|美麗優雅|Anthony 的女性形式
en|Ariel|艾瑞兒|f|90|自然|希伯來語「神的獅子」
en|Arlo|阿洛|m|10|自然|可能源自古英語「要塞的山丘」
en|Arthuria|亞瑟莉亞|f|style|氣勢霸氣|奇幻創作常見的亞瑟王女性化名字
en|Asher|亞瑟|m|00,10|快樂|希伯來語「幸福、有福的」
en|Aubrey|奧布里|u|90,00|智慧|古法語，源自「精靈之王」
en|Audrey|奧黛麗|f|old,10|成就|古英語「高貴的力量」
en|August|奧古斯特|m|style|成就|拉丁語「崇高、可敬」
en|Austin|奧斯汀|m|90,00|成就|Augustine 的簡化，「可敬的」
en|Axel|艾克索|m|00,10|勇敢堅毅|斯堪地那維亞形式，源自希伯來語「和平之父」
en|Bailey|貝莉|u|90,00|品德|古英語「管家、執事」
en|Beau|博|m|10|美麗優雅|法語「英俊的」
en|Bella|貝拉|f|00,10|美麗優雅|義大利語「美麗的」
en|Bennett|班奈特|m|10|珍愛祝福|源自 Benedict「被祝福的」
en|Bernard|伯納德|m|old|勇敢堅毅|日耳曼語「勇敢如熊」
en|Bethany|貝瑟妮|f|80,90|自然|聖經地名，「無花果之家」
en|Betty|貝蒂|f|old,50|珍愛祝福|Elizabeth 的暱稱
en|Beverly|貝芙莉|f|old,50|自然|古英語「海狸溪」
en|Bianca|碧安卡|f|90|品德|義大利語「白色、純潔」
en|Blake|布萊克|u|90,00|清冷神秘|古英語，可指「黑」或「白」
en|Blair|布萊爾|u|80,90|自然|蘇格蘭語「平原、田野」
en|Bonnie|邦妮|f|old,50|美麗優雅|蘇格蘭語「漂亮的」
en|Bradley|布萊德利|m|80,90|自然|古英語「寬闊的草地」
en|Brenda|布蘭達|f|60,70|勇敢堅毅|可能源自古諾斯語「劍」
en|Brianna|布莉安娜|f|90,00|成就|Brian 的女性形式，「高貴、崇高」
en|Bridget|布莉姬|f|old|勇敢堅毅|愛爾蘭語「力量、崇高」
en|Brittany|布列塔妮|f|80,90|自然|法國地區名
en|Brooklyn|布魯克林|f|00,10|自然|紐約地名，「小溪」
en|Bruce|布魯斯|m|50,60|勇敢堅毅|蘇格蘭姓氏
en|Caitlin|凱特琳|f|80,90|品德|Catherine 的愛爾蘭形式，「純潔」
en|Callum|卡勒姆|m|90,00|平安健康|蘇格蘭語，源自拉丁語「鴿子」
en|Cameron|卡麥隆|u|80,90|勇敢堅毅|蘇格蘭姓氏，「彎曲的鼻子」
en|Camila|卡蜜拉|f|10|品德|拉丁語「祭司助手」
en|Candice|坎蒂絲|f|70,80|品德|古代衣索比亞女王稱號
en|Carl|卡爾|m|old,50|勇敢堅毅|日耳曼語「自由人」
en|Carmen|卡門|f|old|快樂|西班牙語，源自「歌曲、詩」
en|Carol|卡蘿|f|old,50|快樂|「頌歌」；Caroline 的簡稱
en|Caroline|卡洛琳|f|old,80|勇敢堅毅|Charles 的女性形式，「自由人」
en|Carter|卡特|m|00,10|成就|職業姓氏「趕車的人」
en|Catherine|凱瑟琳|f|old,50,60|品德|常解為希臘語「純潔」
en|Chad|查德|m|70,80|勇敢堅毅|古英語名 Ceadda
en|Chelsea|雀兒喜|f|80,90|自然|倫敦地名「白堊港口」
en|Cheryl|雪莉|f|50,60|珍愛祝福|可能源自法語「親愛的」
en|Christian|克里斯欽|m|80,90|品德|拉丁語「基督徒」
en|Christina|克莉絲汀娜|f|70,80|品德|「基督的追隨者」
en|Cindy|辛蒂|f|60,70|美麗優雅|Cynthia 的暱稱，月神
en|Claire|克萊兒|f|old,90|光明希望|法語「明亮、清楚」
en|Claudia|克勞蒂亞|f|old|品德|羅馬氏族名
en|Clementine|克萊曼婷|f|style|品德|拉丁語「仁慈、溫和」
en|Colin|柯林|m|70,80|成就|Nicholas 的簡稱，「人民的勝利」
en|Colton|柯爾頓|m|00,10|自然|古英語「煤炭小鎮」
en|Courtney|寇特妮|f|80,90|品德|諾曼姓氏
en|Craig|克雷格|m|60,70|自然|蘇格蘭語「岩石」
en|Crystal|克莉絲朵|f|70,80|美麗優雅|英語「水晶」
en|Cynthia|辛西亞|f|50,60|清冷神秘|希臘月神阿提米絲的別名
en|Dakota|達科塔|u|90,00|品德|美洲原住民語「朋友、同盟」
en|Dale|戴爾|m|50,60|自然|古英語「山谷」
en|Dana|黛娜|u|60,70|智慧|可能源自希伯來語「審判」
en|Danielle|丹妮爾|f|80,90|品德|Daniel 的女性形式，「神是我的審判者」
en|Darcy|達西|u|style|氣勢霸氣|諾曼姓氏；《傲慢與偏見》男主角
en|Darren|達倫|m|60,70|成就|語源不明，可能來自愛爾蘭語
en|Dawn|唐恩|f|60,70|光明希望|英語「黎明」
en|Dean|迪恩|m|50,60|自然|古英語「山谷」
en|Deborah|黛博拉|f|50,60|成就|希伯來語「蜜蜂」；聖經女先知
en|Delilah|黛莉拉|f|10|美麗優雅|希伯來語「纖細、柔弱」
en|Denise|丹妮絲|f|50,60|快樂|源自酒神 Dionysus
en|Dennis|丹尼斯|m|50,60|快樂|源自酒神 Dionysus
en|Derek|德瑞克|m|60,70|氣勢霸氣|日耳曼語「人民的統治者」
en|Destiny|黛絲緹妮|f|90,00|光明希望|英語「命運」
en|Diane|黛安|f|50,60|清冷神秘|源自月神 Diana
en|Dominic|多明尼克|m|80,90|品德|拉丁語「屬於主的」
en|Donald|唐納|m|old,50|氣勢霸氣|蓋爾語「世界的統治者」
en|Donna|唐娜|f|50,60|品德|義大利語「女士」
en|Douglas|道格拉斯|m|old,50|清冷神秘|蓋爾語「黑色的河」
en|Drew|德魯|u|80,90|勇敢堅毅|Andrew 的簡稱，「勇敢」
en|Easton|伊斯頓|m|10|自然|古英語「東邊的小鎮」
en|Edwin|艾德溫|m|old|珍愛祝福|古英語「富足的朋友」
en|Eileen|艾琳|f|old|光明希望|愛爾蘭名，可能與 Helen「光」有關
en|Elaina|伊蓮娜|f|style|光明希望|Helen 的變體，「光」
en|Eli|伊萊|m|00,10|成就|希伯來語「升高的」
en|Elise|伊莉絲|f|90,00|珍愛祝福|Elizabeth 的法語簡稱
en|Ellie|艾莉|f|00,10|光明希望|Eleanor 等名的暱稱
en|Elsie|艾爾希|f|old,10|珍愛祝福|Elizabeth 的蘇格蘭暱稱
en|Emery|艾莫瑞|u|10|勇敢堅毅|日耳曼語「勤勞、強大」
en|Emilia|艾米莉亞|f|10|勇敢堅毅|羅馬氏族名，「努力的」
en|Enzo|恩佐|m|10|氣勢霸氣|義大利名，可能源自「家的統治者」
en|Erica|艾瑞卡|f|70,80|氣勢霸氣|Eric 的女性形式；也是石楠花的學名
en|Erin|艾琳|f|70,80|自然|愛爾蘭的古稱
en|Ernestine|厄妮絲汀|f|old|品德|「認真、誠懇」
en|Estelle|艾絲黛兒|f|old,style|光明希望|古法語「星星」
en|Eugene|尤金|m|old|成就|希臘語「出身高貴」
en|Eva|伊娃|f|old,10|平安健康|Eve 的變體，「生命」
en|Evan|伊凡|m|90,00|珍愛祝福|John 的威爾斯形式，「神是仁慈的」
en|Everett|艾佛瑞|m|10|勇敢堅毅|日耳曼語「勇敢的野豬」
en|Ezra|以斯拉|m|10|品德|希伯來語「幫助」
en|Faye|菲伊|f|old|清冷神秘|古英語「仙子」
en|Fiona|菲奧娜|f|80,90|美麗優雅|蘇格蘭蓋爾語「白皙、美麗」
en|Flora|芙蘿拉|f|old,style|花草|羅馬花神
en|Frances|法蘭西絲|f|old|自然|「來自法蘭克的；自由的」
en|Gabriella|嘉布里艾拉|f|90,00|勇敢堅毅|Gabriel 的女性形式，「神是我的力量」
en|Gail|蓋兒|f|50,60|快樂|Abigail 的簡稱，「父親的喜悅」
en|Gemma|潔瑪|f|80,90|美麗優雅|義大利語「寶石」
en|Georgia|喬治亞|f|old,10|自然|George 的女性形式，「農夫」
en|Gerald|傑拉德|m|old,50|氣勢霸氣|日耳曼語「長矛之力」
en|Gilbert|吉爾伯特|m|old|光明希望|日耳曼語「光輝的誓言」
en|Gloria|葛洛莉亞|f|old,50|成就|拉丁語「榮耀」
en|Gordon|戈登|m|old,50|自然|蘇格蘭姓氏
en|Graham|格雷姆|m|60,70|自然|古英語地名「礫石之家」
en|Grayson|格雷森|m|00,10|清冷神秘|「灰髮管家之子」
en|Greta|葛麗塔|f|old,10|美麗優雅|Margaret 的簡稱，「珍珠」
en|Gregory|格雷戈里|m|50,60|智慧|希臘語「警醒的」
en|Gwyneth|葛妮絲|f|style|快樂|威爾斯語「幸福、福氣」
en|Harold|哈洛德|m|old|氣勢霸氣|古英語「軍隊的統治者」
en|Harriet|哈莉葉特|f|old|氣勢霸氣|Henry 的女性形式，「家的統治者」
en|Harrison|哈里森|m|00,10|氣勢霸氣|「Harry 之子」
en|Heidi|海蒂|f|70,80|品德|Adelheid 的暱稱，「高貴」
en|Holden|霍爾登|m|style|自然|古英語「深谷」；《麥田捕手》主角
en|Howard|霍華|m|old|品德|英國貴族姓氏
en|Hudson|哈德森|m|10|自然|「Hugh 之子」；紐約的哈德遜河
en|Ian|伊恩|m|70,80|珍愛祝福|John 的蘇格蘭形式，「神是仁慈的」
en|Ingrid|英格麗|f|old|美麗優雅|古諾斯語「美麗的神 Ing」
en|Irene|艾琳|f|old|平安健康|希臘和平女神
en|Ivan|伊凡|m|old|珍愛祝福|John 的斯拉夫形式
en|Jacqueline|賈桂琳|f|50,60|品德|Jacques 的女性形式
en|Janet|珍妮特|f|50,60|珍愛祝福|Jane 的暱稱，「神是仁慈的」
en|Janice|珍妮絲|f|50|珍愛祝福|Jane 的變體
en|Jared|傑瑞德|m|80,90|成就|希伯來語「降臨」
en|Jean|琴|f|old,50|珍愛祝福|Jane 的蘇格蘭形式
en|Jeffrey|傑佛瑞|m|60,70|平安健康|日耳曼語「和平」
en|Jeremy|傑瑞米|m|70,80|成就|希伯來語「神所高舉的」
en|Jillian|吉莉安|f|70,80|快樂|源自 Julian，「年輕的」
en|Joan|瓊|f|old,50|珍愛祝福|John 的女性形式；聖女貞德 Joan of Arc
en|Jocelyn|喬瑟琳|f|90,00|快樂|源自日耳曼部族名
en|Joel|喬爾|m|70,80|品德|希伯來語「耶和華是神」
en|Josiah|約西亞|m|00,10|勇敢堅毅|希伯來語「神支持」
en|Joyce|喬伊絲|f|old,50|快樂|古法語「主」，常聯想到 joy
en|Judith|茱蒂絲|f|50|成就|希伯來語「受讚美的」
en|Julia|茱莉亞|f|old,90|快樂|羅馬氏族名，「年輕的」
en|Juliet|茱麗葉|f|style|珍愛祝福|《羅密歐與茱麗葉》女主角
en|Kai|凱|u|00,10|自然|夏威夷語「海」
en|Kara|卡拉|f|80,90|珍愛祝福|可能源自義大利語「親愛的」
en|Katherine|凱瑟琳|f|old,80|品德|常解為「純潔」
en|Kathleen|凱瑟琳|f|old,50|品德|Catherine 的愛爾蘭形式
en|Kayla|凱拉|f|90,00|美麗優雅|現代名，可能源自 Kayleigh
en|Keira|琦拉|f|00|清冷神秘|愛爾蘭語「黑髮的」
en|Kelly|凱莉|u|70,80|勇敢堅毅|愛爾蘭姓氏，「戰士」
en|Kenneth|肯尼斯|m|old,50|美麗優雅|蓋爾語「英俊的」
en|Kimberly|金柏莉|f|70,80|自然|古英語地名
en|Kyle|凱爾|m|80,90|自然|蘇格蘭語「海峽」
en|Lance|蘭斯|m|60,70|勇敢堅毅|日耳曼語「土地」；騎士 Lancelot
en|Lauren|蘿倫|f|80,90|成就|源自月桂 laurel，「勝利」
en|Leah|莉亞|f|90,00|品德|希伯來名，常解為「疲倦」或「野牛」
en|Leila|蕾拉|f|style|清冷神秘|阿拉伯語「夜晚」
en|Leonard|李奧納德|m|old|勇敢堅毅|日耳曼語「勇敢如獅」
en|Leslie|萊絲莉|u|50,60|自然|蘇格蘭地名「冬青園」
en|Lillian|莉莉安|f|old,10|花草|可能源自 lily「百合」
en|Lincoln|林肯|m|10|自然|英格蘭地名「湖邊的聚落」
en|Lindsay|琳賽|f|80|自然|蘇格蘭姓氏「椴樹島」
en|Lorraine|羅琳|f|old,50|自然|法國地區名
en|Louis|路易|m|old|成就|日耳曼語「著名的戰士」
en|Louisa|露意莎|f|old|成就|Louis 的女性形式
en|Lucille|露西兒|f|old|光明希望|源自拉丁語 lux「光」
en|Mabel|梅柏|f|old|珍愛祝福|拉丁語「可愛的」
en|Mackenzie|麥肯琪|u|90,00|美麗優雅|蘇格蘭姓氏「英俊者之子」
en|Madeline|瑪德琳|f|old,90|品德|源自抹大拉的瑪利亞
en|Madison|麥迪遜|f|90,00|品德|英語姓氏「Maud 之子」
en|Malcolm|麥爾坎|m|old|品德|蓋爾語「聖哥倫巴的門徒」
en|Mallory|瑪洛莉|f|80|清冷神秘|古法語「不幸的」
en|Marcus|馬可斯|m|80,90|勇敢堅毅|源自戰神 Mars
en|Marie|瑪莉|f|old|珍愛祝福|Mary 的法語形式
en|Marilyn|瑪麗蓮|f|old,50|珍愛祝福|Mary 加 Lynn 的組合
en|Marjorie|瑪喬麗|f|old|美麗優雅|Margaret 的變體，「珍珠」
en|Martha|瑪莎|f|old|品德|亞蘭語「女主人」
en|Martin|馬丁|m|old,50|勇敢堅毅|源自戰神 Mars
en|Megan|梅根|f|80,90|美麗優雅|Margaret 的威爾斯暱稱，「珍珠」
en|Melanie|梅蘭妮|f|70,80|清冷神秘|希臘語「黑色」
en|Meredith|梅瑞迪絲|f|70,80|氣勢霸氣|威爾斯語「偉大的統治者」
en|Micah|麥卡|m|00,10|品德|希伯來語「誰像神」
en|Mildred|米爾德瑞|f|old|品德|古英語「溫和的力量」
en|Miranda|米蘭達|f|80,90|美麗優雅|拉丁語「值得欽佩的」；莎士比亞筆下人物
en|Molly|茉莉|f|old,00|珍愛祝福|Mary 的暱稱
en|Monica|莫妮卡|f|60,70|智慧|語源不確定；聖奧古斯丁的母親
en|Muriel|繆麗兒|f|old|光明希望|蓋爾語「明亮的海」
en|Natalie|娜塔莉|f|80,90|珍愛祝福|拉丁語「聖誕節出生」
en|Neil|尼爾|m|50,60|成就|愛爾蘭語「冠軍」
en|Nicholas|尼可拉斯|m|80,90|成就|希臘語「人民的勝利」
en|Noel|諾爾|u|old|快樂|法語「聖誕節」
en|Norman|諾曼|m|old|勇敢堅毅|「北方的人」
en|Olive|奧莉芙|f|old,10|平安健康|英語「橄欖」，和平的象徵
en|Pamela|潘蜜拉|f|50,60|快樂|十六世紀詩人創造，「全是甜蜜」
en|Paige|佩姬|f|90,00|品德|英語「侍從」
en|Paisley|佩斯莉|f|10|自然|蘇格蘭地名；也是一種花紋
en|Paula|寶拉|f|50,60|品德|Paul 的女性形式，「小、謙遜」
en|Paul|保羅|m|old,50,60|品德|拉丁語「小、謙遜」
en|Peggy|佩姬|f|old|美麗優雅|Margaret 的暱稱，「珍珠」
en|Peter|彼得|m|old,50|勇敢堅毅|希臘語「岩石」
en|Philip|菲利普|m|old,50|自然|希臘語「愛馬的人」
en|Piper|派珀|f|00,10|快樂|英語「吹笛手」
en|Priscilla|普莉希拉|f|old|品德|拉丁語「古老、可敬」
en|Rachel|瑞秋|f|70,80|平安健康|希伯來語「母羊」，溫柔
en|Ralph|拉爾夫|m|old|勇敢堅毅|古諾斯語「狼的忠告」
en|Rebecca|蕾貝卡|f|70,80|品德|希伯來名，可能是「結合、束縛」
en|Regina|蕾吉娜|f|old|氣勢霸氣|拉丁語「女王」
en|Rhys|里斯|m|90|勇敢堅毅|威爾斯語「熱情、勇猛」
en|Rita|麗塔|f|old|美麗優雅|Margarita 的簡稱，「珍珠」
en|Roger|羅傑|m|old,50|成就|日耳曼語「著名的長矛」
en|Roman|羅曼|m|10|氣勢霸氣|拉丁語「羅馬人」
en|Rosemary|羅絲瑪莉|f|old|花草|英語「迷迭香」，回憶
en|Ross|羅斯|m|60,70|自然|蘇格蘭語「海角」
en|Roxanne|蘿珊|f|70|光明希望|波斯語「明亮、黎明」
en|Russell|羅素|m|old,50|勇敢堅毅|古法語「紅髮的」
en|Sabrina|莎賓娜|f|80,90|清冷神秘|英國塞文河的女神名
en|Sadie|莎蒂|f|old,10|氣勢霸氣|Sarah 的暱稱，「公主」
en|Sandra|珊卓|f|50,60|勇敢堅毅|Alexandra 的簡稱
en|Savannah|莎凡娜|f|90,00|自然|「熱帶草原」
en|Scott|史考特|m|60,70|自然|「蘇格蘭人」
en|Sean|尚恩|m|70,80|珍愛祝福|John 的愛爾蘭形式
en|Shannon|香農|f|70,80|智慧|愛爾蘭河名，「古老智者」
en|Sharon|雪倫|f|50,60|花草|聖經中的平原，「沙崙的玫瑰」
en|Sheila|希拉|f|50,60|品德|Cecilia 的愛爾蘭形式
en|Shirley|雪莉|f|old,50|自然|古英語「明亮的草地」
en|Sienna|希耶娜|f|00,10|美麗優雅|義大利城市，也是一種紅褐色
en|Sophie|蘇菲|f|90,00|智慧|Sophia 的法語形式，「智慧」
en|Spencer|史賓賽|m|80,90|品德|英語「管家」
en|Stanley|史丹利|m|old|自然|古英語「石頭草地」
en|Stuart|史都華|m|60,70|品德|「管家」；蘇格蘭王室姓氏
en|Sydney|雪梨|u|90,00|自然|英語地名，「寬闊的島」
en|Tabitha|塔比莎|f|style|美麗優雅|亞蘭語「羚羊」
en|Tamara|塔瑪拉|f|70|自然|希伯來語「棗椰樹」
en|Tara|塔拉|f|70,80|自然|愛爾蘭古王的山丘
en|Teresa|泰瑞莎|f|50,60|自然|語源不確定，可能是「收穫」
en|Terry|泰瑞|u|50,60|成就|Terence 或 Theresa 的暱稱
en|Timothy|提摩西|m|60,70|品德|希臘語「敬畏神」
en|Tiffany|蒂芬妮|f|80|珍愛祝福|源自希臘語「神顯現」
en|Todd|陶德|m|60,70|自然|古英語「狐狸」
en|Tracy|崔西|f|60,70|勇敢堅毅|諾曼地名
en|Travis|崔維斯|m|70,80|自然|古法語「收過路費的人」
en|Trinity|崔妮蒂|f|90,00|品德|英語「三位一體」
en|Troy|特洛伊|m|70,80|勇敢堅毅|古希臘城市
en|Valerie|瓦萊莉|f|50,60|勇敢堅毅|拉丁語「強壯、健康」
en|Vanessa|凡妮莎|f|80,90|自然|作家斯威夫特創造的名字；也是一種蝴蝶
en|Veronica|維若妮卡|f|60,70|成就|拉丁語「真實的形象」
en|Virginia|維吉妮亞|f|old|品德|羅馬氏族名，常連結「少女、純潔」
en|Wade|韋德|m|70|自然|古英語「渡口」
en|Wanda|萬達|f|old|自然|語源不確定，可能是斯拉夫部族名
en|Warren|華倫|m|old|自然|古法語「獵場」
en|Wayne|韋恩|m|50,60|品德|古英語「趕車的人」
en|Wendy|溫蒂|f|60,70|珍愛祝福|《小飛俠》作者創造，取自「朋友」
en|Whitney|惠特妮|f|80|自然|古英語「白色的島」
en|Wyatt|懷亞特|m|10|勇敢堅毅|古英語「戰鬥的勇氣」
en|Xavier|賽維爾|m|90,00|光明希望|巴斯克語「新房子」
en|Yvonne|伊鳳|f|old,50|自然|法語，源自「紫杉木」
en|Zara|莎拉|f|00,10|光明希望|阿拉伯語「花開、明亮」
en|Zion|錫安|m|10|品德|耶路撒冷的山
en|Zoey|柔伊|f|00,10|平安健康|希臘語「生命」
en|Aria|艾莉亞|f|10|快樂|義大利語「詠嘆調、空氣」
en|Aspen|雅斯本|u|style|自然|英語「白楊樹」
en|Bramble|布朗布|u|style|自然|英語「荊棘、黑莓叢」
en|Cove|柯夫|u|style|自然|英語「小海灣」
en|Dusk|達斯克|u|style|清冷神秘|英語「黃昏」
en|Elm|艾姆|u|style|自然|英語「榆樹」
en|Ether|伊瑟|u|style|清冷神秘|「蒼穹、上層的空氣」
en|Galaxy|蓋拉希|u|style|清冷神秘|英語「銀河」
en|Gale|蓋爾|u|style|勇敢堅毅|英語「強風」
en|Halcyon|海爾希恩|u|style|平安健康|「太平、寧靜的日子」
en|Isle|艾爾|u|style|自然|英語「小島」
en|Jubilee|朱比莉|f|style|快樂|英語「歡慶」
en|Kestrel|凱斯楚|u|style|自然|英語「紅隼」
en|Lumen|盧門|u|style|光明希望|拉丁語「光」
en|Meadow|梅朵|f|style|自然|英語「草地」
en|Nocturne|諾克頓|u|style|清冷神秘|英語「夜曲」
en|Oak|奧克|m|style|勇敢堅毅|英語「橡樹」
en|Pax|帕克斯|u|style|平安健康|拉丁語「和平」
en|Quill|奎爾|u|style|智慧|英語「羽毛筆」
en|Rune|盧恩|u|style|清冷神秘|古北歐文字「祕密」
en|Sterling|史特林|m|style|成就|英語「純銀、優秀的」
en|Tempest|坦佩斯特|u|style|氣勢霸氣|英語「暴風雨」
en|Umber|安柏|u|style|自然|一種棕色顏料
en|Velvet|薇薇特|f|style|美麗優雅|英語「天鵝絨」
en|Wilder|懷爾德|m|style|自然|英語「更狂野的」
en|Zinnia|辛妮亞|f|style|花草|英語「百日草」
en|Azure|艾茱兒|u|style|清冷神秘|英語「天藍色」
en|Blythe|布萊絲|f|style|快樂|古英語「快樂的」
en|Caelum|凱倫|m|style|清冷神秘|拉丁語「天空」；也是一個星座
en|Fable|費博|u|style|智慧|英語「寓言」
en|Lorelei|蘿蕾萊|f|style|清冷神秘|德國傳說中在萊茵河岩石上唱歌的女妖
en|Marlowe|馬洛|u|style|自然|古英語「湖邊的丘陵」
en|Sorrel|索瑞爾|u|style|自然|英語「酢漿草」，也指紅褐色
en|Thorne|索恩|m|style|勇敢堅毅|英語「荊棘」
en|Vale|維爾|u|style|自然|英語「山谷」
en|Wynter|溫特|f|style|清冷神秘|Winter 的變體拼法
jp|碧斗|あおと Aoto|m|10|自然|碧綠的天空與北斗
jp|碧人|あおと Aoto|m|10|自然|碧綠清澈的人
jp|碧生|あおい Aoi|m|10|自然|碧綠中生長
jp|蒼空|そら Sora|m|10|自然|蒼藍的天空
jp|蒼斗|あおと Aoto|m|10|自然|蒼天與北斗
jp|蒼生|あおい Aoi|m|10|自然|蒼翠生長
jp|蒼汰|そうた Sōta|m|00,10|自然|蒼藍、寬大
jp|蒼介|そうすけ Sōsuke|m|00,10|自然|蒼藍、幫助他人
jp|湊斗|みなと Minato|m|10|自然|港口與北斗
jp|湊太|そうた Sōta|m|10|自然|聚集人群的港口
jp|陽輝|はるき Haruki|m|10|光明希望|陽光閃耀
jp|陽大|はると Haruto|m|10|光明希望|陽光、遠大
jp|陽仁|はると Haruto|m|10|品德|溫暖仁慈
jp|陽生|はるき Haruki|m|10|光明希望|在陽光下生長
jp|陽介|ようすけ Yōsuke|m|80,90|光明希望|陽光、幫助
jp|陽一|よういち Yōichi|m|60,70|光明希望|第一道陽光
jp|陽平|ようへい Yōhei|m|70,80|平安健康|陽光、平安
jp|陽愛|ひより Hiyori|f|10|珍愛祝福|陽光與愛
jp|陽依|ひより Hiyori|f|10|光明希望|依靠陽光
jp|陽毬|ひまり Himari|f|10|快樂|陽光下的小球，活潑可愛
jp|日葵|ひまり Himari|f|10|花草|向日葵
jp|日和|ひより Hiyori|f|10|平安健康|好天氣、平和的日子
jp|日菜|ひな Hina|f|00,10|花草|陽光與菜花
jp|日菜子|ひなこ Hinako|f|90,00|花草|陽光與菜花
jp|芽生|めい Mei|f|00,10|自然|新芽萌生
jp|芽衣|めい Mei|f|00,10|自然|新芽與衣
jp|芽唯|めい Mei|f|10|自然|唯一的新芽
jp|凪紗|なぎさ Nagisa|f|10|平安健康|風平浪靜的薄紗
jp|凪咲|なぎさ Nagisa|f|10|平安健康|平靜中綻放
jp|凪斗|なぎと Nagito|m|10|平安健康|平靜與北斗
jp|凪人|なぎと Nagito|m|10|平安健康|平靜的人
jp|紬希|つむぎ Tsumugi|f|10|珍愛祝福|紡織希望
jp|紬葵|つむぎ Tsumugi|f|10|花草|紡織與葵花
jp|紬生|つむぎ Tsumugi|f|10|珍愛祝福|紡織生命
jp|澪奈|みおな Miona|f|10|自然|水路、清澈
jp|澪央|みお Mio|f|10|自然|水路中央
jp|美澪|みれい Mirei|f|10|美麗優雅|美麗的水路
jp|杏奈|あんな Anna|f|80,90|花草|杏花
jp|杏子|きょうこ Kyōko|f|old,60|花草|杏花
jp|杏樹|あんじゅ Anju|f|90,00|花草|杏樹
jp|杏珠|あんじゅ Anju|f|00,10|美麗優雅|杏花與珍珠
jp|杏莉|あんり Anri|f|00,10|花草|杏花與茉莉
jp|莉愛|りあ Ria|f|10|珍愛祝福|茉莉與愛
jp|莉音|りおん Rion|f|00,10|美麗優雅|茉莉與聲音
jp|莉帆|りほ Riho|f|00|自然|茉莉與船帆
jp|莉菜|りな Rina|f|90,00|花草|茉莉與菜花
jp|紗月|さつき Satsuki|f|90,00|清冷神秘|薄紗與月
jp|紗彩|さあや Saaya|f|00,10|美麗優雅|薄紗與色彩
jp|彩葉|いろは Iroha|f|10|美麗優雅|色彩與葉
jp|彩芽|あやめ Ayame|f|00,10|花草|色彩與新芽；音同菖蒲
jp|彩奈|あやな Ayana|f|90,00|美麗優雅|色彩豐富
jp|彩音|あやね Ayane|f|90,00|美麗優雅|色彩與聲音
jp|彩夏|あやか Ayaka|f|90,00|快樂|多彩的夏天
jp|綾音|あやね Ayane|f|90,00|美麗優雅|綾羅與聲音
jp|綾瀬|あやせ Ayase|f|style|美麗優雅|綾羅與淺灘
jp|心葉|このは Konoha|f|10|自然|心與葉
jp|此葉|このは Konoha|f|style|自然|這片葉子
jp|木葉|このは Konoha|u|style|自然|樹葉
jp|言葉|ことは Kotoha|f|style|智慧|言語
jp|乃愛|のあ Noa|f|10|珍愛祝福|愛
jp|希空|のあ Noa|f|10|光明希望|希望的天空
jp|希実|のぞみ Nozomi|f|80,90|光明希望|希望結果
jp|望美|のぞみ Nozomi|f|80,90|光明希望|希望美好
jp|希美|のぞみ Nozomi|f|80,90|光明希望|希望美好
jp|未来|みらい Mirai|u|90,00|光明希望|未來
jp|美来|みく Miku|f|00|光明希望|美好的未來
jp|未來|みく Miku|f|00|光明希望|未來
jp|美空|みそら Misora|f|90,00|自然|美麗的天空
jp|心晴|こはる Koharu|f|10|快樂|心情晴朗
jp|小晴|こはる Koharu|f|10|快樂|小小的晴天
jp|心菜|ここな Kokona|f|00,10|花草|心與菜花
jp|心那|ここな Kokona|f|10|珍愛祝福|心
jp|心寧|ここね Kokone|f|10|平安健康|安寧的心
jp|心々|ここ Koko|f|10|珍愛祝福|心
jp|和奏|わかな Wakana|f|10|快樂|和諧的樂音
jp|和花|のどか Nodoka|f|00,10|平安健康|平和的花
jp|和香|わか Waka|f|00|平安健康|平和的香氣
jp|和葉|かずは Kazuha|f|00,10|平安健康|平和的葉
jp|和佳奈|わかな Wakana|f|90|美麗優雅|和美、佳
jp|若菜|わかな Wakana|f|80,90|自然|春天的嫩菜
jp|若葉|わかば Wakaba|f|old,10|自然|嫩葉
jp|葉奈|はな Hana|f|00|自然|葉
jp|葉菜|はな Hana|f|00|自然|葉與菜花
jp|花菜|はな Hana|f|90,00|花草|花與菜花
jp|華|はな Hana|f|90,00|美麗優雅|華麗
jp|華子|はなこ Hanako|f|old|美麗優雅|華麗
jp|華菜|かな Kana|f|90|美麗優雅|華麗與菜花
jp|華帆|かほ Kaho|f|00|美麗優雅|華麗的船帆
jp|果歩|かほ Kaho|f|90,00|成就|結果與腳步
jp|果穂|かほ Kaho|f|90|成就|果實與稻穗
jp|花帆|かほ Kaho|f|00|花草|花與船帆
jp|花凛|かりん Karin|f|00,10|美麗優雅|花與凜然
jp|花梨|かりん Karin|f|90,00|花草|花梨木
jp|夏鈴|かりん Karin|f|00|快樂|夏天的鈴聲
jp|花恋|かれん Karen|f|00,10|珍愛祝福|如花的戀
jp|花蓮|かれん Karen|f|00|花草|花與蓮
jp|花奈|はな Hana|f|00|花草|花
jp|花鈴|かりん Karin|f|10|花草|花與鈴
jp|花穂|かほ Kaho|f|90|花草|花穗
jp|一華|いちか Ichika|f|10|美麗優雅|一朵花
jp|一颯|いぶき Ibuki|m|10|勇敢堅毅|一陣清風
jp|一翔|いっと Itto|m|10|成就|一飛沖天
jp|一輝|かずき Kazuki|m|80,90|光明希望|一道光輝
jp|一真|かずま Kazuma|m|90,00|品德|真誠
jp|一成|かずなり Kazunari|m|80|成就|一事有成
jp|一平|いっぺい Ippei|m|70,80|平安健康|平穩
jp|一馬|かずま Kazuma|m|80,90|勇敢堅毅|駿馬
jp|颯斗|はやと Hayato|m|00,10|勇敢堅毅|颯爽與北斗
jp|颯人|はやと Hayato|m|00,10|勇敢堅毅|颯爽的人
jp|颯汰|そうた Sōta|m|10|勇敢堅毅|颯爽、寬大
jp|颯介|そうすけ Sōsuke|m|00,10|勇敢堅毅|颯爽、助人
jp|颯馬|そうま Sōma|m|10|勇敢堅毅|颯爽的駿馬
jp|颯希|さつき Satsuki|f|10|勇敢堅毅|颯爽的希望
jp|悠翔|はると Haruto|m|10|成就|悠遠飛翔
jp|悠生|ゆうせい Yūsei|m|10|平安健康|悠然生活
jp|悠太|ゆうた Yūta|m|80,90|平安健康|悠然、寬大
jp|悠介|ゆうすけ Yūsuke|m|80,90|品德|悠然、助人
jp|悠馬|ゆうま Yūma|m|00,10|自然|悠然的馬
jp|悠衣|ゆい Yui|f|00|平安健康|悠然的衣
jp|悠愛|ゆあ Yua|f|10|珍愛祝福|悠長的愛
jp|優翔|ゆうと Yūto|m|10|品德|溫柔地飛翔
jp|優真|ゆうま Yūma|m|00,10|品德|溫柔真誠
jp|優心|ゆうしん Yūshin|m|10|品德|溫柔的心
jp|優人|ゆうと Yūto|m|00|品德|溫柔的人
jp|優作|ゆうさく Yūsaku|m|70,80|品德|優秀的作品
jp|優里|ゆり Yuri|f|90|品德|溫柔的故鄉
jp|優菜|ゆうな Yūna|f|00|品德|溫柔與菜花
jp|結人|ゆいと Yuito|m|10|珍愛祝福|與人結緣
jp|結斗|ゆいと Yuito|m|10|珍愛祝福|結緣與北斗
jp|結大|ゆいと Yuito|m|10|珍愛祝福|廣結善緣
jp|結真|ゆうま Yūma|m|10|珍愛祝福|真誠結緣
jp|結心|ゆいな Yuina|f|10|珍愛祝福|心心相連
jp|結花|ゆいか Yuika|f|00,10|花草|結出花朵
jp|結那|ゆいな Yuina|f|10|珍愛祝福|結緣
jp|結乃|ゆの Yuno|f|10|珍愛祝福|結緣
jp|結羽|ゆう Yū|f|10|珍愛祝福|結緣與羽翼
jp|唯人|ゆいと Yuito|m|10|品德|獨一無二的人
jp|唯花|ゆいか Yuika|f|00,10|花草|唯一的花
jp|唯奈|ゆいな Yuina|f|00|美麗優雅|唯一
jp|唯愛|ゆあ Yua|f|10|珍愛祝福|唯一的愛
jp|柚希|ゆずき Yuzuki|f|00,10|自然|柚子與希望
jp|柚月|ゆづき Yuzuki|f|00|自然|柚子與月
jp|柚葉|ゆずは Yuzuha|f|10|自然|柚子葉
jp|柚花|ゆずか Yuzuka|f|10|花草|柚子花
jp|柚香|ゆずか Yuzuka|f|00|自然|柚子香
jp|柚奈|ゆずな Yuzuna|f|10|自然|柚子
jp|柚稀|ゆずき Yuzuki|f|10|自然|柚子
jp|柚人|ゆずと Yuzuto|m|10|自然|柚子
jp|樹奈|じゅな Juna|f|10|自然|樹木
jp|樹生|いつき Itsuki|m|10|自然|樹木生長
jp|樹人|いつき Itsuki|m|10|自然|如樹的人
jp|伊之助|いのすけ Inosuke|m|style|勇敢堅毅|古風男名
jp|朔也|さくや Sakuya|m|00|清冷神秘|新月
jp|咲夜|さくや Sakuya|f|style|清冷神秘|夜晚綻放
jp|咲耶|さくや Sakuya|f|style|花草|源自木花咲耶姬
jp|咲来|さくら Sakura|f|10|花草|綻放到來
jp|咲衣|さえ Sae|f|10|花草|綻放
jp|冴子|さえこ Saeko|f|70|智慧|清晰、冴澈
jp|紗英|さえ Sae|f|90|美麗優雅|薄紗與英華
jp|早苗|さなえ Sanae|f|old,70|自然|早春的秧苗
jp|早紀|さき Saki|f|80,90|成就|早早記下
jp|早希|さき Saki|f|90|光明希望|早日實現希望
jp|早織|さおり Saori|f|80|美麗優雅|早早織成
jp|小夜子|さよこ Sayoko|f|old|清冷神秘|小小的夜
jp|小梅|こうめ Koume|f|old|花草|小梅花
jp|小菊|こぎく Kogiku|f|old|花草|小菊花
jp|小鈴|こすず Kosuzu|f|style|快樂|小鈴鐺
jp|乙葉|おとは Otoha|f|10|美麗優雅|乙與葉
jp|音和|おとわ Otowa|f|10|平安健康|和諧的聲音
jp|乙女|おとめ Otome|f|old|美麗優雅|少女
jp|桃音|もね Mone|f|10|花草|桃花與聲音
jp|百音|もね Mone|f|10|美麗優雅|百種聲音
jp|萌音|もね Mone|f|00,10|自然|萌芽的聲音
jp|萌香|もか Moka|f|00|自然|萌芽的香氣
jp|萌花|もえか Moeka|f|00|花草|萌芽的花
jp|萌子|もえこ Moeko|f|80|自然|萌芽
jp|百華|ももか Momoka|f|00|美麗優雅|百花
jp|桃華|ももか Momoka|f|00|花草|桃花
jp|桃奈|ももな Momona|f|10|花草|桃花
jp|桃寧|ももね Momone|f|10|花草|桃花與安寧
jp|穂花|ほのか Honoka|f|00,10|花草|稻穗與花
jp|帆花|ほのか Honoka|f|10|花草|船帆與花
jp|仄香|ほのか Honoka|f|style|清冷神秘|淡淡的香氣
jp|帆夏|ほのか Honoka|f|10|自然|夏天的船帆
jp|帆奈|はんな Hanna|f|10|自然|船帆
jp|七実|ななみ Nanami|f|90|成就|七個果實
jp|奈那|なな Nana|f|90|美麗優雅|奈與那
jp|菜々|なな Nana|f|80,90|花草|菜花
jp|菜摘|なつみ Natsumi|f|90|自然|摘菜
jp|菜月|なつき Natsuki|f|90,00|自然|菜花與月
jp|夏織|かおり Kaori|f|90|美麗優雅|夏天織成
jp|香凛|かりん Karin|f|00|美麗優雅|香氣凜然
jp|香穂|かほ Kaho|f|90|自然|稻穗香
jp|香乃|かの Kano|f|00|美麗優雅|香氣
jp|佳乃|よしの Yoshino|f|90|美麗優雅|美好
jp|吉乃|よしの Yoshino|f|old|珍愛祝福|吉祥
jp|芳乃|よしの Yoshino|f|style|美麗優雅|芳香
jp|佳穂|かほ Kaho|f|90|美麗優雅|美好的稻穗
jp|実桜|みお Mio|f|10|花草|結實的櫻花
jp|美織|みおり Miori|f|00|美麗優雅|美麗地織成
jp|美里|みさと Misato|f|70,80|自然|美麗的鄉里
jp|美幸|みゆき Miyuki|f|60,70|珍愛祝福|美好幸福
jp|美由紀|みゆき Miyuki|f|60,70|美麗優雅|美麗的由來
jp|深雪|みゆき Miyuki|f|old,60|清冷神秘|深深的雪
jp|美冬|みふゆ Mifuyu|f|90|清冷神秘|美麗的冬天
jp|美晴|みはる Miharu|f|80|快樂|美麗的晴天
jp|美春|みはる Miharu|f|80|自然|美麗的春天
jp|美夏|みか Mika|f|80|自然|美麗的夏天
jp|美加|みか Mika|f|80|美麗優雅|美麗增加
jp|美佳|みか Mika|f|80|美麗優雅|美好
jp|未央|みお Mio|f|90|清冷神秘|未盡
jp|実央|みお Mio|f|00|成就|果實
jp|美玲|みれい Mirei|f|00|美麗優雅|玉聲清脆
jp|美怜|みれい Mirei|f|00|美麗優雅|美麗憐愛
jp|美麗|みれい Mirei|f|00|美麗優雅|美麗
jp|麗奈|れいな Reina|f|90,00|美麗優雅|美麗
jp|麗華|れいか Reika|f|80,90|美麗優雅|美麗華貴
jp|玲香|れいか Reika|f|90|美麗優雅|玉聲與香氣
jp|玲子|れいこ Reiko|f|old,60|美麗優雅|玉聲清脆
jp|怜奈|れいな Reina|f|00|美麗優雅|聰慧憐愛
jp|伶奈|れいな Reina|f|00|美麗優雅|伶俐
jp|零奈|れいな Reina|f|style|清冷神秘|零
jp|麗|れい Rei|f|style|美麗優雅|美麗
jp|蓮音|れおん Reon|m|10|花草|蓮花與聲音
jp|怜央|れお Reo|m|10|智慧|聰慧的中心
jp|礼央|れお Reo|m|10|品德|禮儀的中心
jp|玲音|れおん Reon|m|10|美麗優雅|玉聲
jp|蓮翔|れんと Rento|m|10|花草|蓮花飛翔
jp|蓮人|れんと Rento|m|10|花草|蓮花般的人
jp|恋|れん Ren|f|10|珍愛祝福|戀
jp|錬|れん Ren|m|style|勇敢堅毅|鍛鍊
jp|煉|れん Ren|m|style|勇敢堅毅|鍛煉
jp|瑛|えい Ei|m|10|美麗優雅|玉的光彩
jp|瑛二|えいじ Eiji|m|80|美麗優雅|玉的光彩
jp|栄一|えいいち Eiichi|m|old|成就|繁榮第一
jp|英太|えいた Eita|m|00|成就|英明
jp|十和|とわ Towa|u|10|平安健康|十分和諧
jp|永久|とわ Towa|u|10|珍愛祝福|永久
jp|斗和|とわ Towa|m|10|平安健康|北斗與和
jp|叶翔|かなと Kanato|m|10|光明希望|實現夢想而飛翔
jp|叶多|かなた Kanata|m|10|光明希望|實現許多
jp|叶大|かなた Kanata|m|10|光明希望|實現遠大
jp|叶夢|かなめ Kaname|u|10|光明希望|實現夢想
jp|要|かなめ Kaname|m|90,00|品德|關鍵
jp|奏花|そよか Soyoka|f|10|快樂|演奏與花
jp|そよ風|そよかぜ Soyokaze|u|style|自然|微風
jp|風音|かざね Kazane|f|00|自然|風聲
jp|風雅|ふうが Fūga|m|10|美麗優雅|風雅
jp|風太|ふうた Fūta|m|00,10|自然|風
jp|風真|ふうま Fūma|m|10|自然|風
jp|楓花|ふうか Fūka|f|00|自然|楓與花
jp|風夏|ふうか Fūka|f|00|自然|風與夏
jp|楓香|ふうか Fūka|f|00|自然|楓香
jp|楓斗|ふうと Fūto|m|10|自然|楓與北斗
jp|楓雅|ふうが Fūga|m|10|美麗優雅|楓
jp|椛|もみじ Momiji|f|style|自然|紅葉
jp|朱里|あかり Akari|f|90,00|美麗優雅|朱紅的鄉里
jp|朱音|あかね Akane|f|90,00|美麗優雅|朱紅的聲音
jp|茜音|あかね Akane|f|00|自然|茜草紅
jp|明莉|あかり Akari|f|00,10|光明希望|明亮的茉莉
jp|光貴|こうき Kōki|m|90,00|光明希望|光彩高貴
jp|昂|こう Kō|m|10|成就|昂揚
jp|虹心|こころ Kokoro|f|10|自然|彩虹般的心
jp|虹華|にじか Nijika|f|style|美麗優雅|彩虹與花
jp|天花|てんか Tenka|f|style|美麗優雅|天上的花；也指雪
jp|天満|てんま Tenma|m|style|成就|充滿天
jp|空良|そら Sora|u|10|自然|美好的天空
jp|天空|そら Sora|u|10|自然|天空
jp|星凪|せな Sena|f|10|清冷神秘|星光與平靜
jp|瀬奈|せな Sena|f|00|自然|淺灘
jp|聖斗|せいと Seito|m|10|品德|神聖與北斗
jp|誠也|せいや Seiya|m|80,90|品德|誠實
jp|晴也|せいや Seiya|m|90|快樂|晴朗
jp|星也|せいや Seiya|m|90|清冷神秘|星
jp|静也|しずや Shizuya|m|style|平安健康|安靜
jp|志津|しづ Shizu|f|old|品德|志向
jp|滴|しずく Shizuku|f|style|自然|水滴
jp|露|つゆ Tsuyu|f|style|清冷神秘|露水
jp|梅雨|つゆ Tsuyu|f|style|自然|梅雨
jp|霧|きり Kiri|u|style|清冷神秘|霧
jp|霧香|きりか Kirika|f|style|清冷神秘|霧中香
jp|霧子|きりこ Kiriko|f|style|清冷神秘|霧
jp|佳純|かすみ Kasumi|f|90|品德|美好純潔
jp|純|じゅん Jun|u|70,80|品德|純潔
jp|純平|じゅんぺい Junpei|m|70,80|品德|純潔平穩
jp|純一|じゅんいち Jun'ichi|m|60,70|品德|純粹
jp|純子|じゅんこ Junko|f|60,70|品德|純潔
jp|淳子|じゅんこ Junko|f|60|品德|淳厚
jp|順子|じゅんこ Junko|f|old,60|品德|和順
jp|恭子|きょうこ Kyōko|f|60,70|品德|恭敬
jp|恭平|きょうへい Kyōhei|m|80,90|品德|恭敬平和
jp|恭介|きょうすけ Kyōsuke|m|80,90|品德|恭敬
jp|京香|きょうか Kyōka|f|90|美麗優雅|京城的香氣
jp|鏡花|きょうか Kyōka|f|style|清冷神秘|鏡中花；作家泉鏡花
jp|今日子|きょうこ Kyōko|f|60|光明希望|今天
jp|響希|ひびき Hibiki|u|10|快樂|迴響的希望
jp|響介|きょうすけ Kyōsuke|m|90|快樂|迴響
jp|鈴蘭|すずらん Suzuran|f|style|花草|鈴蘭
jp|涼音|すずね Suzune|f|10|清冷神秘|清涼的聲音
jp|涼花|すずか Suzuka|f|00|清冷神秘|清涼的花
jp|涼香|すずか Suzuka|f|00|清冷神秘|清涼的香氣
jp|涼子|りょうこ Ryōko|f|70,80|清冷神秘|清涼
jp|涼平|りょうへい Ryōhei|m|80,90|平安健康|清涼平和
jp|涼真|りょうま Ryōma|m|00|品德|清涼真誠
jp|龍馬|りょうま Ryōma|m|style|勇敢堅毅|龍與馬；幕末志士坂本龍馬
jp|竜馬|りょうま Ryōma|m|style|勇敢堅毅|龍與馬
jp|遼|りょう Ryō|m|80|自然|遼闊
jp|遼太郎|りょうたろう Ryōtarō|m|style|自然|遼闊
jp|亮介|りょうすけ Ryōsuke|m|80,90|光明希望|明亮
jp|亮太|りょうた Ryōta|m|80,90|光明希望|明亮
jp|良太|りょうた Ryōta|m|80,90|品德|善良
jp|諒|りょう Ryō|m|90|品德|體諒
jp|陸人|りくと Rikuto|m|10|自然|大地之人
jp|陸翔|りくと Rikuto|m|10|自然|大地與飛翔
jp|理人|りひと Rihito|m|10|智慧|有道理的人
jp|理玖|りく Riku|m|10|智慧|道理與玉
jp|璃久|りく Riku|m|10|美麗優雅|琉璃
jp|璃子|りこ Riko|f|10|美麗優雅|琉璃
jp|璃音|りおん Rion|f|10|美麗優雅|琉璃之聲
jp|琉生|るい Rui|m|10|美麗優雅|琉璃
jp|琉花|るか Ruka|f|10|美麗優雅|琉璃花
jp|瑠花|るか Ruka|f|00|美麗優雅|琉璃花
jp|流華|るか Ruka|f|style|美麗優雅|流動的華彩
jp|瑠美|るみ Rumi|f|80|美麗優雅|琉璃之美
jp|留美|るみ Rumi|f|70|美麗優雅|留下美麗
jp|累|るい Rui|u|style|清冷神秘|累積
jp|塁|るい Rui|m|00|勇敢堅毅|堡壘
jp|類|るい Rui|m|style|智慧|類
jp|泰我|たいが Taiga|m|10|平安健康|泰然
jp|泰成|たいせい Taisei|m|90|成就|安泰成就
jp|泰介|たいすけ Taisuke|m|80|平安健康|安泰
jp|太一|たいち Taichi|m|80,90|成就|第一
jp|拓斗|たくと Takuto|m|00,10|成就|開拓
jp|匠|たくみ Takumi|m|00|成就|工匠
jp|巧|たくみ Takumi|m|90|智慧|靈巧
jp|拓実|たくみ Takumi|m|90,00|成就|開拓結果
jp|尊|たける Takeru|m|90,00|氣勢霸氣|尊貴
jp|武|たけし Takeshi|m|old,60|勇敢堅毅|勇武
jp|猛|たける Takeru|m|old|勇敢堅毅|勇猛
jp|丈|じょう Jō|m|90|勇敢堅毅|堅強
jp|丈瑠|たける Takeru|m|00|勇敢堅毅|堅強
jp|翔琉|かける Kakeru|m|00,10|成就|飛翔
jp|駆|かける Kakeru|m|00|勇敢堅毅|奔馳
jp|翔真|しょうま Shōma|m|00,10|成就|飛翔與真誠
jp|翔吾|しょうご Shōgo|m|90|成就|飛翔的我
jp|翔平|しょうへい Shōhei|m|90|成就|飛翔與平和
jp|翔一|しょういち Shōichi|m|80|成就|飛翔第一
jp|将|しょう Shō|m|90|氣勢霸氣|將
jp|将太|しょうた Shōta|m|80,90|氣勢霸氣|將領
jp|将大|しょうた Shōta|m|90|氣勢霸氣|大將
jp|章|あきら Akira|m|60|智慧|文章
jp|彰|あきら Akira|m|60|成就|彰顯
jp|昭|あきら Akira|m|old|光明希望|昭明
jp|秋良|あきら Akira|m|style|自然|秋天美好
jp|暁斗|あきと Akito|m|10|光明希望|拂曉
jp|暁人|あきと Akito|m|10|光明希望|拂曉的人
jp|明斗|あきと Akito|m|10|光明希望|明亮
jp|彰人|あきと Akito|m|00|成就|彰顯
jp|朝日|あさひ Asahi|u|10|光明希望|朝陽
jp|旭陽|あさひ Asahi|m|10|光明希望|旭日
jp|朝飛|あさひ Asahi|m|10|成就|清晨飛翔
jp|朝香|あさか Asaka|f|90|美麗優雅|晨香
jp|麻友|まゆ Mayu|f|90|品德|朋友
jp|真由|まゆ Mayu|f|80,90|品德|真
jp|繭|まゆ Mayu|f|style|清冷神秘|繭
jp|眉|まゆ Mayu|f|style|美麗優雅|眉
jp|真綾|まあや Maaya|f|90|美麗優雅|真與綾
jp|麻耶|まや Maya|f|90|美麗優雅|麻與耶
jp|摩耶|まや Maya|f|style|清冷神秘|摩耶，佛母之名
jp|茉耶|まや Maya|f|00|花草|茉莉
jp|茉央|まお Mao|f|10|花草|茉莉中央
jp|真生|まお Mao|u|00|平安健康|真實的生命
jp|舞桜|まお Mao|f|10|花草|舞動的櫻花
jp|万桜|まお Mao|f|10|花草|萬株櫻花
jp|麻央|まお Mao|f|90|美麗優雅|麻與央
jp|真緒|まお Mao|f|90,00|品德|真與緒
jp|舞花|まいか Maika|f|00|花草|舞動的花
jp|舞子|まいこ Maiko|f|80|快樂|舞
jp|舞香|まいか Maika|f|90|美麗優雅|舞動的香氣
jp|真白|ましろ Mashiro|f|10|品德|純白
jp|真雪|まゆき Mayuki|f|style|清冷神秘|真雪
jp|真冬|まふゆ Mafuyu|u|style|清冷神秘|嚴冬
jp|真夏|まなつ Manatsu|f|style|快樂|盛夏
jp|愛奈|あいな Aina|f|00|珍愛祝福|愛
jp|愛衣|あい Ai|f|00|珍愛祝福|愛與衣
jp|藍|あい Ai|f|90,00|自然|藍色
jp|藍子|あいこ Aiko|f|style|自然|藍
jp|藍斗|あいと Aito|m|10|自然|藍與北斗
jp|愛翔|あいと Aito|m|10|珍愛祝福|愛與飛翔
jp|藍人|あいと Aito|m|10|自然|藍色的人
jp|葵生|あおい Aoi|u|10|花草|葵
jp|葵衣|あおい Aoi|f|10|花草|葵
jp|蒼衣|あおい Aoi|f|10|自然|蒼藍的衣
jp|碧衣|あおい Aoi|f|10|自然|碧綠的衣
jp|藍生|あおい Aoi|m|10|自然|藍
jp|青葉|あおば Aoba|u|style|自然|綠葉
jp|青空|あおぞら Aozora|u|style|自然|藍天
jp|青|あお Ao|u|style|自然|青
jp|白雪|しらゆき Shirayuki|f|style|清冷神秘|白雪
jp|白羽|しらは Shiraha|f|style|清冷神秘|白色羽翼
jp|白菊|しらぎく Shiragiku|f|style|花草|白菊
jp|白蓮|びゃくれん Byakuren|f|style|花草|白蓮
jp|白露|はくろ Hakuro|u|style|清冷神秘|二十四節氣之一
jp|銀河|ぎんが Ginga|m|style|清冷神秘|銀河
jp|銀次|ぎんじ Ginji|m|style|勇敢堅毅|古風男名
jp|金太郎|きんたろう Kintarō|m|style|勇敢堅毅|民間故事中的力士童子
jp|桃太郎|ももたろう Momotarō|m|style|勇敢堅毅|民間故事英雄
jp|織姫|おりひめ Orihime|f|style|珍愛祝福|七夕織女
jp|彦星|ひこぼし Hikoboshi|m|style|珍愛祝福|七夕牛郎
jp|月読|つくよみ Tsukuyomi|u|style|清冷神秘|日本神話的月神
jp|八雲|やくも Yakumo|m|style|清冷神秘|重重雲彩
jp|出雲|いずも Izumo|u|style|清冷神秘|日本古國名
jp|千早|ちはや Chihaya|f|style|勇敢堅毅|迅猛；也是神樂服飾
jp|千陽|ちはる Chiharu|f|10|光明希望|千道陽光
jp|千遥|ちはる Chiharu|f|00|自然|千里之遙
jp|千波|ちなみ Chinami|f|80|自然|千重波
jp|千奈|ちな China|f|00|美麗優雅|千
jp|千瑛|ちあき Chiaki|f|00|美麗優雅|千道玉光
jp|千明|ちあき Chiaki|u|80|光明希望|千般明亮
jp|知里|ちさと Chisato|f|80|智慧|知鄉里
jp|千影|ちかげ Chikage|f|style|清冷神秘|千道影子
jp|千夜|ちよ Chiyo|f|style|清冷神秘|千夜
jp|知世|ともよ Tomoyo|f|style|智慧|知世事
jp|朋美|ともみ Tomomi|f|80|快樂|朋友
jp|智花|ともか Tomoka|f|00|智慧|智慧之花
jp|友花|ともか Tomoka|f|00|快樂|友誼之花
jp|朋|とも Tomo|u|style|快樂|朋友
jp|灯真|とうま Tōma|m|10|光明希望|燈火與真誠
jp|透真|とうま Tōma|m|10|品德|透明真誠
jp|徹|とおる Tōru|m|60,70|勇敢堅毅|貫徹
jp|亨|とおる Tōru|m|60|成就|亨通
`;
